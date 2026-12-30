'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { supabase } from '@/lib/supabase';

// As permissões são conferidas no banco; aqui só se repassa o pedido.
const avisa = (rota: string, msg: string) => redirect(`${rota}?msg=${encodeURIComponent(msg)}`);

export async function analisar(f: FormData) {
  const aprovar = f.get('acao') === 'aprovar';
  const { error } = await (await supabase()).rpc('analisar', { p_inscricao: String(f.get('id')), p_aprovar: aprovar });
  revalidatePath('/admin', 'layout');
  avisa('/admin/inscricoes', error ? 'Não foi possível salvar. Recarregue a página.' : aprovar ? 'Inscrição aprovada.' : 'Inscrição recusada.');
}

export async function presenca(f: FormData) {
  const { error } = await (await supabase()).rpc('marcar_presenca', { p_inscricao: String(f.get('id')), p_presente: f.get('acao') === 'presente' });
  revalidatePath('/admin/chamada');
  if (error) avisa('/admin/chamada', 'Não foi possível salvar a presença.');
}

const Cupom = z.object({
  codigo: z.string().trim().toUpperCase().regex(/^[A-Z0-9_-]{3,30}$/, 'Código: 3 a 30 letras ou números, sem espaço.'),
  tipo: z.enum(['percentual', 'valor']),
  valor: z.coerce.number().positive('Informe o desconto.'),
  limite_usos: z.coerce.number().int().min(0),
  inicio: z.string(), fim: z.string(), convidadas: z.string(),
});

export async function criarCupom(f: FormData) {
  const r = Cupom.safeParse(Object.fromEntries(f));
  if (!r.success) return avisa('/admin/cupons', r.error.issues[0].message);
  const c = r.data;
  if (c.tipo === 'percentual' && c.valor > 100) return avisa('/admin/cupons', 'O percentual vai até 100.');
  // Uma linha por pessoa: e-mail ou WhatsApp.
  const lista = [...new Set(c.convidadas.split(/[\n,;]+/).map((v) => v.trim().toLowerCase()).filter(Boolean).map((v) => (v.includes('@') ? v : v.replace(/\D/g, ''))))].filter(Boolean);
  const reserva = f.get('reserva_previa') === 'on';
  if (reserva && !lista.length) return avisa('/admin/cupons', 'Para reservas anteriores, informe a lista de participantes.');
  const db = await supabase();
  const { data, error } = await db.from('cupons').insert({
    codigo: c.codigo, tipo: c.tipo, valor: Math.round(c.tipo === 'valor' ? c.valor * 100 : c.valor),
    limite_usos: c.limite_usos || null, inicio: c.inicio || null, fim: c.fim || null,
    restrito: lista.length > 0, reserva_previa: reserva, um_por_pessoa: true,
  }).select('id').single();
  if (error) return avisa('/admin/cupons', error.code === '23505' ? 'Já existe um cupom com esse código.' : 'Não foi possível criar o cupom.');
  if (lista.length) {
    const g = await db.from('cupom_convidadas').insert(lista.map((contato) => ({ cupom_id: data.id, contato })));
    if (g.error) { await db.from('cupons').delete().eq('id', data.id); return avisa('/admin/cupons', 'A lista de participantes não foi salva. Tente de novo.'); }
  }
  revalidatePath('/admin/cupons');
  avisa('/admin/cupons', 'Cupom criado.');
}

export async function ligarCupom(f: FormData) {
  await (await supabase()).from('cupons').update({ ativo: f.get('ativo') === 'sim' }).eq('id', String(f.get('id')));
  revalidatePath('/admin/cupons');
}

export async function excluirCupom(f: FormData) {
  const { error } = await (await supabase()).from('cupons').delete().eq('id', String(f.get('id')));
  revalidatePath('/admin/cupons');
  avisa('/admin/cupons', error ? 'Cupom já usado não pode ser excluído. Desative-o.' : 'Cupom excluído.');
}

export async function moderar(f: FormData) {
  const { error } = await (await supabase()).from('depoimentos').update({ status: f.get('acao') === 'publicar' ? 'publicado' : 'recusado' }).eq('user_id', String(f.get('id')));
  revalidatePath('/admin', 'layout');
  if (error) avisa('/admin/depoimentos', 'Não foi possível salvar.');
}

export async function apagarProposta(f: FormData) {
  await (await supabase()).from('propostas').delete().eq('id', String(f.get('id')));
  revalidatePath('/admin/parceiros');
}

export async function editarCupom(f: FormData) {
  const id = String(f.get('id'));
  const r = Cupom.safeParse({ convidadas: '', ...Object.fromEntries(f) });
  const volta = `/admin/cupons?editar=${encodeURIComponent(id)}&msg=`;
  if (!r.success) return redirect(volta + encodeURIComponent(r.error.issues[0].message));
  const c = r.data;
  if (c.tipo === 'percentual' && c.valor > 100) return redirect(volta + encodeURIComponent('O percentual vai até 100.'));
  const db = await supabase();
  const { error } = await db.from('cupons').update({
    codigo: c.codigo, tipo: c.tipo, valor: Math.round(c.tipo === 'valor' ? c.valor * 100 : c.valor),
    limite_usos: c.limite_usos || null, inicio: c.inicio || null, fim: c.fim || null,
  }).eq('id', id);
  if (error) return redirect(volta + encodeURIComponent(error.code === '23505' ? 'Já existe um cupom com esse código.' : 'Não foi possível salvar.'));
  const lista = String(f.get('convidadas') ?? '').split(/[\n,;]+/).map((v) => v.trim().toLowerCase()).map((v) => (v.includes('@') ? v : v.replace(/\D/g, ''))).filter(Boolean);
  const l = await db.rpc('salvar_convidadas', { p_cupom: id, p_contatos: lista, p_reserva: f.get('reserva_previa') === 'on' });
  if (l.error) return redirect(volta + encodeURIComponent(
    l.error.message.includes('lista_vazia') ? 'Os dados foram salvos, mas a lista não: um cupom de lista não pode ficar vazio. Para abrir a todos, crie outro cupom.'
      : l.error.message.includes('reserva_travada') ? 'Os dados foram salvos, mas a opção de reserva não muda depois que o cupom foi usado.'
        : 'Os dados foram salvos, mas a lista de participantes não.'));
  revalidatePath('/admin/cupons');
  avisa('/admin/cupons', 'Cupom atualizado.');
}

const ERROS_OFICINA: Record<string, string> = {
  dados_invalidos: 'Preencha nome, data, local e pelo menos um turno.',
  data_passada: 'A data não pode ser no passado.',
  encerrada_travada: 'Essa oficina já aconteceu: a data e os horários não podem mudar.',
  tem_inscritas: 'Há inscrições nesta oficina, então ela precisa continuar publicada.',
  vagas_menor: 'Há um turno com menos vagas do que as já ocupadas.',
  turno_com_inscricao: 'Não dá para remover um turno que já tem inscrições ou reservas.',
  link_invalido: 'O link do cartão precisa começar com https://',
  turnos_check: 'Confira os turnos: o fim vem depois do início e há pelo menos 1 vaga.',
};

export async function salvarOficina(_: { msg: string }, f: FormData): Promise<{ msg: string }> {
  const t = (k: string) => String(f.get(k) ?? '').trim();
  const centavos = (k: string) => Math.round(Number(t(k)) * 100);
  const turnos = [];
  for (let i = 0; i < 3; i++) {
    if (!t(`inicio_${i}`) && !t(`fim_${i}`) && !t(`vagas_${i}`)) continue;
    if (!t(`inicio_${i}`) || !t(`fim_${i}`) || !t(`vagas_${i}`)) return { msg: `Turno ${i + 1}: preencha início, fim e vagas.` };
    turnos.push({ id: t(`turno_${i}`), inicio: t(`inicio_${i}`), fim: t(`fim_${i}`), vagas: Number(t(`vagas_${i}`)), vagas_fora: Number(t(`fora_${i}`) || 0) });
  }
  const db = await supabase();
  const novo = t('banner');
  const { data: id, error } = await db.rpc('salvar_oficina', {
    p: {
      id: t('id'), titulo: t('titulo'), descricao: t('descricao'), data: t('data') || null, local: t('local'),
      inclui: t('inclui').split(/\r?\n/), preco_novo: centavos('preco_novo'), preco_volta: centavos('preco_volta'),
      link_novo: t('link_novo'), link_volta: t('link_volta'), publicada: f.get('publicada') === 'on', turnos,
    },
  });
  if (error) {
    if (novo) await db.storage.from('banners').remove([novo]);
    return { msg: Object.entries(ERROS_OFICINA).find(([k]) => error.message.includes(k))?.[1] ?? 'Não foi possível salvar. Confira os campos.' };
  }
  let aviso = t('id') ? 'Oficina atualizada.' : 'Oficina criada.';
  if (novo || f.get('remover_banner') === 'on') {
    const antes = (await db.from('oficinas').select('banner').eq('id', id).single()).data?.banner;
    const r = await db.from('oficinas').update({ banner: novo || null }).eq('id', id);
    if (r.error) aviso += ' Mas o banner não foi salvo: edite a oficina e tente de novo.';
    if (r.error && novo) await db.storage.from('banners').remove([novo]);
    if (!r.error && antes) await db.storage.from('banners').remove([antes]);
  }
  revalidatePath('/', 'layout');
  return redirect(`/admin/oficinas?msg=${encodeURIComponent(aviso)}`);
}

export async function salvarFoto(f: FormData) {
  const { error } = await (await supabase()).from('fotos_galeria').update({
    legenda: String(f.get('legenda') ?? '').trim(), oficina: String(f.get('oficina') ?? '').trim(),
    data: String(f.get('data') ?? '') || null, publicada: f.get('publicada') === 'sim',
  }).eq('id', String(f.get('id')));
  revalidatePath('/', 'layout');
  avisa('/admin/galeria', error ? 'Não foi possível salvar.' : 'Foto salva.');
}

export async function apagarFoto(f: FormData) {
  const db = await supabase();
  const { data, error } = await db.from('fotos_galeria').delete().eq('id', String(f.get('id'))).select('caminho').single();
  if (data) await db.storage.from('galeria').remove([data.caminho]);
  revalidatePath('/', 'layout');
  avisa('/admin/galeria', error ? 'Não foi possível excluir.' : 'Foto excluída.');
}
