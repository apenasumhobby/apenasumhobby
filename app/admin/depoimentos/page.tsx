import { sessao, URL_ } from '@/lib/supabase';
import { moderar } from '../acoes';

export default async function Depoimentos({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { msg } = await searchParams;
  const { db, admin } = await sessao();
  if (!admin) return null;
  const { data } = await db.from('depoimentos').select('user_id, texto, com_foto, status, perfis(nome, foto)').order('criado_em', { ascending: false });
  const lista = (data ?? []) as any[];
  return (
    <>
      <h1>Depoimentos</h1>
      {msg && <p role="status"><strong>{msg}</strong></p>}
      <p className="note">Nada aparece no site sem aprovação. Aprovado também pode ser tirado do ar.</p>
      {!lista.length && <div className="card"><p>Nenhum depoimento enviado ainda.</p></div>}
      <div className="wide">{lista.map((d) => (
        <div className="card" key={d.user_id}>
          <div className="row between"><strong>{d.perfis.nome}</strong><span className={'tag ' + (d.status === 'publicado' ? 'blu' : d.status === 'analise' ? 'pis' : 'lil')}>{d.status === 'publicado' ? 'No site' : d.status === 'analise' ? 'Aguardando' : 'Fora do site'}</span></div>
          {d.com_foto && d.perfis.foto && <img className="fotinha" src={`${URL_}/storage/v1/object/public/fotos/${d.perfis.foto}`} alt="" />}
          <p><em style={{ fontSize: 22 }}>{d.texto}</em></p>
          <p className="note">Presença confirmada · {d.com_foto ? 'com foto' : 'sem foto'}</p>
          <div className="row"><form action={moderar}><input type="hidden" name="id" value={d.user_id} />
            {d.status !== 'publicado' && <button className="btn" name="acao" value="publicar">Aprovar</button>}
            {d.status !== 'recusado' && <button className="btn alt" name="acao" value="recusar">{d.status === 'publicado' ? 'Tirar do site' : 'Recusar'}</button>}
          </form></div>
        </div>
      ))}</div>
    </>
  );
}
