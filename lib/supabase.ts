import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL!;
export const KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

export async function supabase() {
  const jar = await cookies();
  return createServerClient(URL_, KEY, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (list) => { try { list.forEach((c) => jar.set(c.name, c.value, c.options)); } catch { /* em Server Component quem renova é o proxy */ } },
    },
  });
}

export async function sessao() {
  const db = await supabase();
  const { data: { user } } = await db.auth.getUser();
  const admin = user ? (await db.rpc('e_admin')).data === true : false;
  return { db, user, admin };
}
