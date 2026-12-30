'use server';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { supabase } from '@/lib/supabase';
import { erro } from '@/lib/texto';

// Só caminhos internos, para o link de entrada não levar a outro site.
const destino = (v: FormDataEntryValue | null) => (typeof v === 'string' && /^\/(?![\/\\])[\w\-\/]*$/.test(v) ? v : '/perfil');
const volta = (q: Record<string, string>) => redirect('/entrar?' + new URLSearchParams(q));

export async function entrar(f: FormData) {
  const db = await supabase();
  const depois = destino(f.get('depois'));
  const { error } = await db.auth.signInWithPassword({ email: String(f.get('email')), password: String(f.get('senha')) });
  if (error) volta({ msg: erro(error.message), depois });
  redirect(depois);
}

const Cadastro = z.object({
  nome: z.string().trim().min(2, 'Informe seu nome.').max(80),
  telefone: z.string().transform((v) => v.replace(/\D/g, '')).pipe(z.string().regex(/^\d{10,13}$/, 'Informe o WhatsApp com DDD.')),
  nascimento: z.iso.date('Informe sua data de nascimento.'),
  email: z.email('E-mail inválido.'),
  senha: z.string().min(8, 'A senha precisa de pelo menos 8 caracteres.').max(72),
});

export async function cadastrar(f: FormData) {
  const depois = destino(f.get('depois'));
  const r = Cadastro.safeParse(Object.fromEntries(f));
  if (!r.success) return volta({ modo: 'criar', msg: r.error.issues[0].message, depois });
  const { nome, telefone, nascimento, email, senha } = r.data;
  const limite = new Date(); limite.setFullYear(limite.getFullYear() - 18);
  if (new Date(nascimento) > limite) return volta({ modo: 'criar', msg: erro('idade_minima'), depois });
  const origem = (await headers()).get('origin');
  const db = await supabase();
  const { data, error } = await db.auth.signUp({ email, password: senha, options: { data: { nome, telefone, nascimento }, emailRedirectTo: `${origem}/auth/confirm` } });
  if (error) return volta({ modo: 'criar', msg: erro(error.message), depois });
  if (data.session) redirect(depois);
  volta({ modo: 'criar', msg: 'Enviamos um link de confirmação para o seu e-mail. Abra-o neste mesmo aparelho.', depois });
}

export async function sair() {
  await (await supabase()).auth.signOut();
  redirect('/');
}
