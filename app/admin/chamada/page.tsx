import Link from 'next/link';
import { sessao } from '@/lib/supabase';
import { dia, hora } from '@/lib/texto';
import { presenca } from '../acoes';

export default async function Chamada({ searchParams }: { searchParams: Promise<{ oficina?: string; turno?: string; busca?: string; msg?: string }> }) {
  const { oficina, turno = '', busca = '', msg } = await searchParams;
  const { db, admin } = await sessao();
  if (!admin) return null;
  const [{ data: oficinas }, { data: insc }] = await Promise.all([
    db.from('oficinas').select('id, titulo, data').order('data', { ascending: false }),
    db.from('inscricoes').select('id, oficina_id, status, presenca, perfis(nome), turnos(inicio)').in('status', ['aprovada', 'em_analise']),
  ]);
  const todas = (insc ?? []) as any[];
  const atual = oficinas?.find((o) => o.id === oficina) ?? oficinas?.[0];
  const daOficina = todas.filter((i) => i.oficina_id === atual?.id && i.status === 'aprovada');
  const turnos = [...new Set(daOficina.map((i) => i.turnos.inicio as string))].sort();
  const doTurno = daOficina.filter((i) => !turno || i.turnos.inicio === turno);
  const lista = doTurno.filter((i) => i.perfis.nome.toLowerCase().includes(busca.trim().toLowerCase())).sort((a, b) => a.turnos.inicio.localeCompare(b.turnos.inicio) || a.perfis.nome.localeCompare(b.perfis.nome, 'pt-BR'));
  const pend = todas.filter((i) => i.oficina_id === atual?.id && i.status === 'em_analise').length;
  return (
    <>
      <h1>Chamada</h1>
      {msg && <p role="status"><strong>{msg}</strong></p>}
      <div className="card"><h2>De qual oficina é a chamada?</h2><div className="grid">
        {oficinas?.map((o) => <Link key={o.id} className={'chofi' + (o.id === atual?.id ? ' on' : '')} href={`/admin/chamada?oficina=${o.id}`}><strong>{o.titulo}</strong><span>{dia(o.data)} · {todas.filter((i) => i.oficina_id === o.id && i.status === 'aprovada').length} na lista</span></Link>)}
      </div></div>
      {atual && (
        <div className="card">
          <div className="row between"><h2>{atual.titulo}</h2><div className="row"><span className="tag blu">Presentes: {doTurno.filter((i) => i.presenca === true).length}</span><span className="tag lil">Faltas: {doTurno.filter((i) => i.presenca === false).length}</span><span className="tag">Sem marcar: {doTurno.filter((i) => i.presenca === null).length}</span></div></div>
          <p className="note">A lista vem das inscrições aprovadas desta oficina. Presença confirmada libera o emblema e o depoimento no perfil da participante.</p>
          {turnos.length > 1 && <div className="row">{['', ...turnos].map((t) => <Link key={t} className={'btn' + (turno === t ? '' : ' alt')} href={`/admin/chamada?oficina=${atual.id}&turno=${t}`}>{t ? hora(t) : 'Todos'}</Link>)}</div>}
          <form action="/admin/chamada" className="campos"><input type="hidden" name="oficina" value={atual.id} /><input type="hidden" name="turno" value={turno} /><label>Buscar pelo nome<input type="text" name="busca" defaultValue={busca} /></label></form>
          {lista.map((i) => (
            <div className="row between line" key={i.id}>
              <div><strong>{i.perfis.nome}</strong><p className="note">{hora(i.turnos.inicio)}</p></div>
              <div className="row"><form action={presenca}><input type="hidden" name="id" value={i.id} /><button className={'btn' + (i.presenca === true ? '' : ' alt')} aria-pressed={i.presenca === true} name="acao" value="presente">Presente</button><button className={'btn' + (i.presenca === false ? '' : ' alt')} aria-pressed={i.presenca === false} name="acao" value="faltou">Faltou</button></form></div>
            </div>
          ))}
          {!lista.length && <p className="line">Nenhuma inscrição aprovada com esse filtro.</p>}
          {pend > 0 && <div className="row between line"><span className="note">{pend === 1 ? '1 inscrição aguarda aprovação e ainda não está na lista.' : `${pend} inscrições aguardam aprovação e ainda não estão na lista.`}</span><Link className="btn alt" href="/admin/inscricoes?status=em_analise">Conferir inscrições</Link></div>}
        </div>
      )}
    </>
  );
}
