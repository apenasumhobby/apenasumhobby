import Link from 'next/link';
import { sessao } from '@/lib/supabase';
import { hora, reais } from '@/lib/texto';
import { analisar } from '../acoes';

const STATUS: Record<string, [string, string]> = { em_analise: ['Aguardando', 'pis'], aprovada: ['Aprovada', 'blu'], recusada: ['Recusada', 'lil'], cancelada: ['Cancelada', 'lil'] };

export default async function Inscricoes({ searchParams }: { searchParams: Promise<{ msg?: string; status?: string; id?: string }> }) {
  const { msg, status = '', id } = await searchParams;
  const { db, admin } = await sessao();
  if (!admin) return null;
  const { data } = await db.from('inscricoes').select('id, status, valor, metodo, comprovante, perfis(nome, telefone), turnos(inicio), oficinas(titulo)').order('criada_em', { ascending: false });
  const todas = (data ?? []) as any[];
  const lista = todas.filter((i) => !status || i.status === status);
  const sel = lista.find((i) => i.id === id) ?? lista[0];
  const url = sel?.comprovante ? (await db.storage.from('comprovantes').createSignedUrl(sel.comprovante, 600)).data?.signedUrl : undefined;
  const valor = (i: any) => (i.valor ? `${reais(i.valor)} por ${i.metodo === 'pix' ? 'Pix' : 'cartão'}` : 'Sem valor a pagar');
  return (
    <>
      <h1>Inscrições</h1>
      {msg && <p role="status"><strong>{msg}</strong></p>}
      <div className="row">{[['', 'Todas'], ['em_analise', 'Aguardando'], ['aprovada', 'Aprovadas'], ['recusada', 'Recusadas'], ['cancelada', 'Canceladas']].map(([s, n]) => <Link key={s} className={'btn' + (status === s ? '' : ' alt')} href={`/admin/inscricoes?status=${s}`}>{n}</Link>)}</div>
      <div className="wide">
        <div className="card">
          {!lista.length && <p>Nenhuma inscrição aqui.</p>}
          {lista.map((i) => (
            <div className="row between line" key={i.id}>
              <div><strong>{i.perfis.nome}</strong><p className="note">{i.oficinas.titulo}, {hora(i.turnos.inicio)} · {valor(i)}</p></div>
              <div className="row"><span className={'tag ' + STATUS[i.status][1]}>{STATUS[i.status][0]}</span><Link className="btn alt" href={`/admin/inscricoes?status=${status}&id=${i.id}`} scroll={false}>Abrir</Link></div>
            </div>
          ))}
        </div>
        {sel && (
          <div className="card">
            <h2>{sel.perfis.nome}</h2>
            <p className="note">{sel.oficinas.titulo}, {hora(sel.turnos.inicio)} · {valor(sel)} · {STATUS[sel.status][0]} · {sel.perfis.telefone}</p>
            {url ? (/\.pdf$/.test(sel.comprovante)
              ? <a className="btn alt" href={url} target="_blank" rel="noopener">Abrir comprovante (PDF)</a>
              : <a href={url} target="_blank" rel="noopener"><img src={url} alt="Comprovante enviado" style={{ width: '100%', borderRadius: 12 }} /></a>)
              : <p className="note">Sem comprovante.</p>}
            <div className="row">
              {sel.status === 'em_analise' && <form action={analisar}><input type="hidden" name="id" value={sel.id} /><button className="btn" name="acao" value="aprovar">Aprovar</button><button className="btn alt" name="acao" value="recusar">Recusar</button></form>}
              <a className="btn alt" href={`https://wa.me/55${sel.perfis.telefone.replace(/^55(?=\d{10,11}$)/, '')}`} target="_blank" rel="noopener">Chamar no WhatsApp</a>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
