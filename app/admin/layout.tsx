import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { sessao } from '@/lib/supabase';
import '../globals.css';

export default async function Admin({ children }: { children: React.ReactNode }) {
  const { user, admin } = await sessao();
  if (!user) redirect('/entrar?depois=/admin');
  if (!admin) notFound();
  return (
    <div className="wrap">
      <p><a href="/">← Voltar ao site</a></p>
      <nav className="linha" style={{ marginBottom: 24 }}><Link className="btn alt" href="/admin">Inscrições</Link><Link className="btn alt" href="/admin/chamada">Chamada</Link><Link className="btn alt" href="/admin/cupons">Cupons</Link></nav>
      {children}
    </div>
  );
}
