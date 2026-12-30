import { sessao } from '@/lib/supabase';
import { apagarFoto, salvarFoto } from '../acoes';
import Enviar from './Enviar';
import EscolhaOficina, { type Of } from './EscolhaOficina';

export default async function Galeria({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { msg } = await searchParams;
  const { db, admin } = await sessao();
  if (!admin) return null;
  const [{ data: fotos }, { data: ofis }] = await Promise.all([
    db.from('fotos_galeria').select('*').order('criada_em', { ascending: false }),
    db.from('oficinas').select('titulo, data').order('data', { ascending: false }),
  ]);
  // As cadastradas e, depois, as que já foram digitadas em outras fotos.
  const lista: Of[] = [...(ofis ?? []).map((o) => ({ nome: o.titulo, data: o.data })), ...(fotos ?? []).map((f) => ({ nome: f.oficina, data: f.data ?? '' }))];
  const oficinas = lista.filter((o, i) => o.nome && lista.findIndex((x) => x.nome === o.nome && x.data === o.data) === i);
  return (
    <>
      <h1>Galeria</h1>
      {msg && <p role="status"><strong>{msg}</strong></p>}
      <div className="card"><h2>Enviar fotos</h2><Enviar oficinas={oficinas} /></div>
      <p className="note">{fotos?.length ?? 0} {fotos?.length === 1 ? 'foto' : 'fotos'} · {fotos?.filter((f) => f.publicada).length ?? 0} no site</p>
      <div className="grid">
        {fotos?.map((f) => (
          <div className="card" key={f.id}>
            <img src={db.storage.from('galeria').getPublicUrl(f.caminho).data.publicUrl} alt={f.legenda || 'Foto da galeria'} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', borderRadius: 12 }} />
            <span className={'tag ' + (f.publicada ? 'blu' : 'lil')}>{f.publicada ? 'No site' : 'Oculta'}</span>
            <form className="campos" action={salvarFoto}>
              <input type="hidden" name="id" value={f.id} />
              <label>Descrição<input type="text" name="legenda" maxLength={80} defaultValue={f.legenda} required /></label>
              <EscolhaOficina key={`${f.oficina}|${f.data}`} oficinas={oficinas} oficina={f.oficina} data={f.data ?? ''} />
              <button className="btn" name="publicada" value={f.publicada ? 'sim' : 'nao'}>Salvar</button>
              <button className="btn alt" name="publicada" value={f.publicada ? 'nao' : 'sim'}>{f.publicada ? 'Ocultar do site' : 'Publicar no site'}</button>
            </form>
            <details><summary className="note">Excluir</summary><form action={apagarFoto}><input type="hidden" name="id" value={f.id} /><button className="btn" style={{ marginTop: 8 }}>Sim, excluir a foto</button></form></details>
          </div>
        ))}
      </div>
    </>
  );
}
