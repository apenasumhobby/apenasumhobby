import { sessao } from '@/lib/supabase';
import { apagarProposta } from '../acoes';

export default async function Parceiros() {
  const { db, admin } = await sessao();
  if (!admin) return null;
  const { data } = await db.from('propostas').select('id, empresa, contato, criado_em').order('criado_em', { ascending: false });
  return (
    <>
      <h1>Parceiros</h1>
      <div className="card"><h2>Propostas recebidas</h2>
        {!data?.length && <p>Nenhuma proposta ainda.</p>}
        {data?.map((p) => (
          <div className="row between line" key={p.id}>
            <div><strong>{p.empresa}</strong><p className="note">{p.contato} · {new Date(p.criado_em).toLocaleDateString('pt-BR', { timeZone: 'America/Manaus' })}</p></div>
            <form action={apagarProposta}><input type="hidden" name="id" value={p.id} /><button className="btn alt">Apagar</button></form>
          </div>
        ))}
      </div>
    </>
  );
}
