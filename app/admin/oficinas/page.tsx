import Link from 'next/link';
import { sessao } from '@/lib/supabase';
import { hora, reais } from '@/lib/texto';

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

export default async function Oficinas() {
  const { db, admin } = await sessao();
  if (!admin) return null;
  const [{ data }, { data: hoje }] = await Promise.all([db.from('oficinas').select('*, turnos(inicio, fim, vagas)').order('data'), db.rpc('hoje')]);
  return (
    <>
      <h1>Oficinas</h1>
      <p className="note">{data?.length ?? 0} {data?.length === 1 ? 'oficina' : 'oficinas'}</p>
      <div className="card" style={{ gap: 0 }}>
        {((data ?? []) as any[]).map((o) => {
          const passou = o.data < hoje;
          return (
            <div className="ofi" key={o.id}>
              <div className={'dia ' + (passou ? 'blu' : 'lil')}><b>{o.data.slice(8)}</b>{MESES[+o.data.slice(5, 7) - 1]}</div>
              <div style={{ flex: '1 1 220px', minWidth: 0 }}>
                <div className="row"><h3>{o.titulo}</h3><span className={'tag ' + (passou ? 'lil' : 'blu')}>{passou ? 'Encerrada' : o.publicada ? 'Publicada' : 'Rascunho'}</span></div>
                <p className="note">{o.turnos.sort((a: any, b: any) => a.inicio.localeCompare(b.inicio)).map((t: any) => `${hora(t.inicio)} às ${hora(t.fim)} (${t.vagas} vagas)`).join(' e ')} · {reais(o.preco_novo)} / {reais(o.preco_volta)}</p>
              </div>
              <div className="row"><Link className="btn alt" href="/admin/inscricoes">Inscrições</Link><Link className="btn alt" href={`/admin/chamada?oficina=${o.id}`}>Chamada</Link></div>
            </div>
          );
        })}
      </div>
    </>
  );
}
