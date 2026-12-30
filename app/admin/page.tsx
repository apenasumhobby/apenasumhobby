import { sessao } from '@/lib/supabase';
import { hora, reais } from '@/lib/texto';
import { analisar } from './acoes';

export default async function Inscricoes({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { msg } = await searchParams;
  const { db, admin } = await sessao();
  if (!admin) return null;
  const { data } = await db.from('inscricoes').select('id, status, valor, metodo, comprovante, perfis(nome, telefone), turnos(inicio), oficinas(titulo)').order('criada_em', { ascending: false });
  const lista = (data ?? []) as any[];
  const links = new Map<string, string>();
  const caminhos = lista.filter((i) => i.status === 'em_analise' && i.comprovante).map((i) => i.comprovante);
  if (caminhos.length) (await db.storage.from('comprovantes').createSignedUrls(caminhos, 600)).data?.forEach((s) => s.path && s.signedUrl && links.set(s.path, s.signedUrl));
  const pendentes = lista.filter((i) => i.status === 'em_analise');
  return (
    <>
      <h2>Inscrições</h2>
      {msg && <p className="aviso">{msg}</p>}
      <h3>Aguardando aprovação ({pendentes.length})</h3>
      {pendentes.map((i) => (
        <div className="card linha entre" key={i.id} style={{ marginBottom: 16 }}>
          <div><strong>{i.perfis.nome}</strong> · {i.perfis.telefone}<br />{i.oficinas.titulo}, {hora(i.turnos.inicio)} · {reais(i.valor)} por {i.metodo === 'pix' ? 'Pix' : 'cartão'}<br />
            {links.has(i.comprovante) && <a href={links.get(i.comprovante)} target="_blank" rel="noopener">Ver comprovante</a>}</div>
          <form action={analisar} className="linha"><input type="hidden" name="id" value={i.id} /><button className="btn" name="acao" value="aprovar">Aprovar</button><button className="btn alt" name="acao" value="recusar">Recusar</button></form>
        </div>
      ))}
      <h3 style={{ marginTop: 28 }}>Todas</h3>
      <div className="rolar"><table><thead><tr><th>Nome</th><th>Oficina</th><th>Situação</th></tr></thead><tbody>
        {lista.map((i) => <tr key={i.id}><td>{i.perfis.nome}</td><td>{i.oficinas.titulo}, {hora(i.turnos.inicio)}</td><td>{i.status.replace('_', ' ')}</td></tr>)}
      </tbody></table></div>
    </>
  );
}
