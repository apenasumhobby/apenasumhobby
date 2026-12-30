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
  const { error } = await (await supabase()).from('cupons').update({
    codigo: c.codigo, tipo: c.tipo, valor: Math.round(c.tipo === 'valor' ? c.valor * 100 : c.valor),
    limite_usos: c.limite_usos || null, inicio: c.inicio || null, fim: c.fim || null,
  }).eq('id', id);
  if (error) return redirect(volta + encodeURIComponent(error.code === '23505' ? 'Já existe um cupom com esse código.' : 'Não foi possível salvar.'));
  revalidatePath('/admin/cupons');
  avisa('/admin/cupons', 'Cupom atualizado.');
}
