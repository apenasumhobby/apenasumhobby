import Link from 'next/link';
import { sessao } from '@/lib/supabase';
import { hora, reais } from '@/lib/texto';
import FormOficina from './FormOficina';

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

export default async function Oficinas({ searchParams }: { searchParams: Promise<{ msg?: string; editar?: string; nova?: string }> }) {
  const { msg, editar, nova } = await searchParams;
  const { db, admin } = await sessao();
  if (!admin) return null;
  const [{ data }, { data: hoje }] = await Promise.all([db.from('oficinas').select('*, turnos(id, inicio, fim, vagas, vagas_fora)').order('data'), db.rpc('hoje')]);
  const atual = data?.find((o) => o.id === editar);
  const inscricoes = atual ? (await db.from('inscricoes').select('id', { count: 'exact', head: true }).eq('oficina_id', atual.id).in('status', ['em_analise', 'aprovada'])).count ?? 0 : 0;
  return (
    <>
      <div className="row between"><h1>Oficinas</h1><Link className="btn" href="/admin/oficinas?nova=1">Nova oficina</Link></div>
      {msg && <p role="status"><strong>{msg}</strong></p>}
      {(atual || nova) && <FormOficina key={atual?.id ?? 'nova'} o={atual} encerrada={!!atual && atual.data < hoje} inscricoes={inscricoes} bannerUrl={atual?.banner ? db.storage.from('banners').getPublicUrl(atual.banner).data.publicUrl : ''} />}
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
              <div className="row"><Link className="btn alt" href={`/admin/oficinas?editar=${o.id}`} aria-label={`Editar ${o.titulo}`}>Editar</Link><Link className="btn alt" href="/admin/inscricoes">Inscrições</Link><Link className="btn alt" href={`/admin/chamada?oficina=${o.id}`}>Chamada</Link></div>
            </div>
          );
        })}
      </div>
    </>
  );
}
