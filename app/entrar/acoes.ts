'use server';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { supabase } from '@/lib/supabase';
import { erro } from '@/lib/texto';

// Só caminhos internos, para o link de entrada não levar a outro site.
const destino = (v: FormDataEntryValue | null) => (typeof v === 'string' && /^\/(?![\/\\])[\w\-\/]*$/.test(v) ? v : '/perfil');
export type Estado = { msg: string; confirmar?: string };

export async function entrar(_: Estado, f: FormData): Promise<Estado> {
  const db = await supabase();
  const { error } = await db.auth.signInWithPassword({ email: String(f.get('email')), password: String(f.get('senha')) });
  if (error) return { msg: erro(error.message) };
  // Admin entra direto no painel.
  const { data: admin } = await db.rpc('e_admin');
  const depois = destino(f.get('depois'));
  redirect(admin === true && !depois.startsWith('/admin') ? '/admin' : depois);
}

const Cadastro = z.object({
  nome: z.string().trim().min(2, 'Informe seu nome.').max(80),
  telefone: z.string().transform((v) => v.replace(/\D/g, '')).pipe(z.string().regex(/^\d{10,13}$/, 'Informe o WhatsApp com DDD.')),
  nascimento: z.iso.date('Informe sua data de nascimento.'),
  email: z.email('E-mail inválido.'),
  senha: z.string().min(8, 'A senha precisa de pelo menos 8 caracteres.').max(72),
  confirmar: z.string(),
}).refine((d) => d.senha === d.confirmar, 'As senhas não são iguais.');

export async function cadastrar(_: Estado, f: FormData): Promise<Estado> {
  const depois = destino(f.get('depois'));
  const r = Cadastro.safeParse(Object.fromEntries(f));
  if (!r.success) return { msg: r.error.issues[0].message };
  const { nome, telefone, nascimento, email, senha } = r.data;
  const limite = new Date(); limite.setFullYear(limite.getFullYear() - 18);
  if (new Date(nascimento) > limite) return { msg: erro('idade_minima') };
  const origem = (await headers()).get('origin');
  const db = await supabase();
  const { data, error } = await db.auth.signUp({ email, password: senha, options: { data: { nome, telefone, nascimento, autoriza_imagem: f.get('autoriza') === 'on' }, emailRedirectTo: `${origem}/auth/confirm?depois=${depois}` } });
  if (error) return { msg: erro(error.message) };
  if (data.session) redirect(depois);
  // Falta confirmar o e-mail: a tela abre o aviso.
  return { msg: '', confirmar: email };
}

export async function sair() {
  await (await supabase()).auth.signOut();
  redirect('/');
}
