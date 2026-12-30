import { sessao } from '@/lib/supabase';
import { dia, hora } from '@/lib/texto';
import { presenca } from '../acoes';

export default async function Chamada({ searchParams }: { searchParams: Promise<{ oficina?: string; msg?: string }> }) {
  const { oficina, msg } = await searchParams;
  const { db, admin } = await sessao();
  if (!admin) return null;
  const { data: oficinas } = await db.from('oficinas').select('id, titulo, data').order('data');
  const atual = oficinas?.find((o) => o.id === oficina) ?? oficinas?.[0];
  const { data } = atual
    ? await db.from('inscricoes').select('id, presenca, perfis(nome), turnos(inicio)').eq('oficina_id', atual.id).eq('status', 'aprovada')
    : { data: [] };
  const lista = ((data ?? []) as any[]).sort((a, b) => a.turnos.inicio.localeCompare(b.turnos.inicio) || a.perfis.nome.localeCompare(b.perfis.nome, 'pt-BR'));
  return (
    <>
      <h2>Chamada</h2>
      {msg && <p className="aviso">{msg}</p>}
      <form className="linha" style={{ marginBottom: 18 }}>
        <select name="oficina" defaultValue={atual?.id} style={{ maxWidth: 420 }}>{oficinas?.map((o) => <option key={o.id} value={o.id}>{o.titulo} · {dia(o.data)}</option>)}</select>
        <button className="btn alt">Abrir</button>
      </form>
      {!lista.length && <p>Nenhuma inscrição aprovada ainda.</p>}
      {lista.map((i) => (
        <div className="linha entre" key={i.id} style={{ borderBottom: '1px solid #d8cfc4', padding: '10px 0' }}>
          <span><strong>{i.perfis.nome}</strong> · {hora(i.turnos.inicio)}{i.presenca !== null && <> · <span className="tag">{i.presenca ? 'Presente' : 'Faltou'}</span></>}</span>
          <form action={presenca} className="linha"><input type="hidden" name="id" value={i.id} /><button className="btn" name="acao" value="presente">Presente</button><button className="btn alt" name="acao" value="faltou">Faltou</button></form>
        </div>
      ))}
    </>
  );
}
