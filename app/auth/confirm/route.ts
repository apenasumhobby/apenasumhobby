import { NextResponse, type NextRequest } from 'next/server';

// Destino do link de confirmação. Quando ela chega aqui o e-mail já foi confirmado
// pelo Supabase; não abrimos a sessão: ela entra pela tela de login, em qualquer aparelho.
export function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const url = new URL('/entrar', req.url);
  url.searchParams.set('confirmado', q.get('code') && !q.get('error') ? 'sim' : 'nao');
  const depois = q.get('depois');
  if (depois && /^\/(?![\/\\])[\w\-\/]*$/.test(depois)) url.searchParams.set('depois', depois);
  return NextResponse.redirect(url);
}
