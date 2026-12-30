import '@fontsource-variable/instrument-sans';
import { notFound, redirect } from 'next/navigation';
import { sessao } from '@/lib/supabase';
import { dia } from '@/lib/texto';
import { sair } from '../entrar/acoes';
import Menu from './Menu';
import './admin.css';

export const metadata = { title: 'Painel · Apenas um Hobby' };

export default async function Admin({ children }: { children: React.ReactNode }) {
  const { db, user, admin } = await sessao();
  if (!user) redirect('/entrar?depois=/admin');
  if (!admin) notFound();
  const conta = (tabela: string, coluna: string, status: string) => db.from(tabela).select(coluna, { count: 'exact', head: true }).eq('status', status);
  const [insc, depo, hoje, oficinas] = await Promise.all([
    conta('inscricoes', 'id', 'em_analise'), conta('depoimentos', 'user_id', 'analise'),
    db.rpc('hoje'), db.from('oficinas').select('titulo, data').order('data'),
  ]);
  const prox = oficinas.data?.find((o) => o.data >= hoje.data);
  const faltam = prox ? Math.round((Date.parse(prox.data) - Date.parse(hoje.data)) / 86400000) : 0;
  return (
    <div className="app">
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'stretch', minHeight: '100vh' }}>
        <aside style={{ flex: '1 1 230px', background: '#3D2010', padding: '20px 14px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <a href="/"><img src="/img/861dd2847251bd08a94fb17537995a48.png" alt="apenas um hobby: ver o site" style={{ width: 200 }} /></a>
          <Menu insc={insc.count ?? 0} depo={depo.count ?? 0} />
          <form action={sair}><button className="side">Sair</button></form>
        </aside>
        <main style={{ flex: '999 1 620px', minWidth: 0, padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}>
          {prox && <div className="row" style={{ justifyContent: 'flex-end' }}><span className="tag blu">{prox.titulo} · {dia(prox.data)} · {faltam === 0 ? 'é hoje' : faltam === 1 ? 'falta 1 dia' : `faltam ${faltam} dias`}</span></div>}
          {children}
        </main>
      </div>
    </div>
  );
}
