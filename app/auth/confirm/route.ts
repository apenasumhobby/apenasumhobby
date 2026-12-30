import { NextResponse, type NextRequest } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get('code');
  const ok = code ? !(await (await supabase()).auth.exchangeCodeForSession(code)).error : false;
  return NextResponse.redirect(new URL(ok ? '/perfil' : '/entrar?msg=' + encodeURIComponent('E-mail confirmado? Entre com sua senha.'), req.url));
}
