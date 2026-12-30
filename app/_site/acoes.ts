'use server';
import { revalidatePath } from 'next/cache';
import { supabase } from '@/lib/supabase';
import { erro, reais } from '@/lib/texto';

const fim = (error: { message: string } | null, ok: string) => { revalidatePath('/', 'layout'); return error ? erro(error.message) : ok; };

export async function cancelar(id: string) {
  const { data, error } = await (await supabase()).rpc('cancelar', { p_inscricao: id });
  return fim(error, data ? `Inscrição cancelada. Você recebeu ${reais(data)} em crédito.` : 'Inscrição cancelada. Pelo prazo, não há crédito.');
}

export async function enviarDepoimento(inscricao: string, texto: string, comFoto: boolean) {
  const { error } = await (await supabase()).rpc('enviar_depoimento', { p_inscricao: inscricao, p_texto: texto, p_com_foto: comFoto });
  return fim(error, '');
}

export async function excluirDepoimento() {
  const db = await supabase();
  const { data: { user } } = await db.auth.getUser();
  const { error } = await db.from('depoimentos').delete().eq('user_id', user?.id ?? '');
  return fim(error, '');
}

export async function salvarPerfil(p: { nome: string; telefone: string; autoriza_imagem: boolean; avisar: boolean; aparecer: boolean; foto?: string }) {
  const db = await supabase();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return erro();
  const telefone = p.telefone.replace(/\D/g, '');
  if (p.nome.trim().length < 2 || !/^\d{10,13}$/.test(telefone)) return 'Confira o nome e o WhatsApp com DDD.';
  const { error } = await db.from('perfis').update({ ...p, nome: p.nome.trim(), telefone }).eq('id', user.id);
  return fim(error, 'Dados salvos.');
}

export async function enviarProposta(empresa: string, contato: string) {
  const { error } = await (await supabase()).from('propostas').insert({ empresa, contato });
  return !error;
}
