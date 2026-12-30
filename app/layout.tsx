import type { Metadata } from 'next';
import Link from 'next/link';
import '@fontsource-variable/instrument-sans';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import './globals.css';
import { sessao } from '@/lib/supabase';
import { sair } from './entrar/acoes';
import { INSTAGRAM, WHATSAPP } from '@/lib/texto';

export const metadata: Metadata = { title: 'Apenas um Hobby · Oficinas criativas em Manaus', description: 'Um tempo só seu: oficinas criativas para mulheres em Manaus.' };

export default async function Layout({ children }: { children: React.ReactNode }) {
  const { user, admin } = await sessao();
  return (
    <html lang="pt-BR">
      <body>
        <header className="topo"><div className="wrap linha">
          <Link href="/" className="marca">apenas um <em>hobby</em></Link>
          <nav className="linha">
            <Link href="/">Início</Link>
            {admin && <Link href="/admin">Painel</Link>}
            {user ? (<><Link href="/perfil">Minha área</Link><form action={sair}><button className="btn alt">Sair</button></form></>) : <Link href="/entrar" className="btn">Entrar</Link>}
          </nav>
        </div></header>
        <main>{children}</main>
        <footer><div className="wrap linha entre">
          <span className="marca">apenas um <em>hobby</em></span>
          <span className="linha"><a href={INSTAGRAM} target="_blank" rel="noopener">Instagram</a><a href={WHATSAPP} target="_blank" rel="noopener">WhatsApp</a></span>
        </div></footer>
        <a className="zap" href={WHATSAPP} target="_blank" rel="noopener" aria-label="Falar no WhatsApp">WhatsApp</a>
      </body>
    </html>
  );
}
