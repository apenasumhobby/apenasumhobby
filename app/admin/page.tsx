import Link from 'next/link';
import { sessao } from '@/lib/supabase';
import { hora, reais } from '@/lib/texto';

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

export default async function Visao() {
  const { db, admin } = await sessao();
  if (!admin) return null;
  const [o, t, i, d, p, c, h] = await Promise.all([
    db.from('oficinas').select('id, titulo, data').order('data'), db.rpc('vagas_turnos'),
    db.from('inscricoes').select('status, valor'),
    db.from('depoimentos').select('user_id', { count: 'exact', head: true }).eq('status', 'analise'),
    db.from('propostas').select('id', { count: 'exact', head: true }),
    db.from('cupons').select('id', { count: 'exact', head: true }),
    db.rpc('hoje'),
  ]);
  const proximas = (o.data ?? []).filter((x) => x.data >= h.data);
  const turnos = (t.data ?? []) as { oficina_id: string; inicio: string; fim: string; vagas: number; ocupadas: number }[];
  const daProx = turnos.filter((x) => x.oficina_id === proximas[0]?.id);
  const vagas = daProx.reduce((s, x) => s + x.vagas, 0), ocupadas = daProx.reduce((s, x) => s + x.ocupadas, 0);
  const pendentes = (i.data ?? []).filter((x) => x.status === 'em_analise').length;
  const receita = (i.data ?? []).filter((x) => x.status === 'aprovada').reduce((s, x) => s + x.valor, 0);
  return (
    <>
      <h1>Visão geral</h1>
      <div className="row"><Link className="btn" href="/admin/inscricoes">Conferir inscrições</Link><Link className="btn alt" href="/admin/cupons">Criar cupom</Link><Link className="btn alt" href="/admin/chamada">Abrir chamada</Link></div>
      <div className="grid">
        <div className="card pis"><p className="note">Vagas ocupadas</p><span className="kpi">{ocupadas}/{vagas}</span><p className="note">{proximas[0]?.titulo ?? 'Sem próxima oficina'} · {vagas - ocupadas} livres</p></div>
        <div className="card lil"><p className="note">Comprovantes a conferir</p><span className="kpi">{pendentes}</span><Link className="btn alt" href="/admin/inscricoes">Conferir</Link></div>
        <div className="card blu"><p className="note">Aprovado pelo site</p><span className="kpi">{reais(receita)}</span><p className="note">não inclui vendas anteriores</p></div>
      </div>
      <div className="minis">
        <Link className="mini" href="/admin/depoimentos"><b>{d.count ?? 0}</b><span>depoimentos a moderar</span></Link>
        <Link className="mini" href="/admin/parceiros"><b>{p.count ?? 0}</b><span>propostas de parceria</span></Link>
        <Link className="mini" href="/admin/cupons"><b>{c.count ?? 0}</b><span>cupons criados</span></Link>
      </div>
      <div className="card"><h2>Próximos eventos</h2>
        {proximas.map((x, n) => (
          <div className={'evento' + (n ? ' line' : '')} key={x.id}>
            <div className="dia lil"><b>{x.data.slice(8)}</b>{MESES[+x.data.slice(5, 7) - 1]}</div>
            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <strong>{x.titulo}</strong>
              {turnos.filter((y) => y.oficina_id === x.id).map((y, k) => (
                <div key={k} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div className="row between"><span className="note">{hora(y.inicio)} às {hora(y.fim)}</span><span className="note">{y.ocupadas} de {y.vagas}</span></div>
                  <div className="bar"><div style={{ height: '100%', background: k % 2 ? '#E5A1E5' : '#B8AA37', width: `${Math.round((y.ocupadas / y.vagas) * 100)}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
