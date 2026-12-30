import { sessao } from '@/lib/supabase';
import { reais } from '@/lib/texto';

export default async function Participantes() {
  const { db, admin } = await sessao();
  if (!admin) return null;
  const [p, i, c, h] = await Promise.all([
    db.from('perfis').select('id, nome, telefone, autoriza_imagem').order('nome'),
    db.from('inscricoes').select('user_id, presenca').eq('status', 'aprovada'),
    db.from('creditos').select('user_id, saldo, validade'), db.rpc('hoje'),
  ]);
  return (
    <>
      <h1>Participantes</h1>
      <div className="card"><p className="note">A lista nasce dos cadastros feitos no site.</p>
        <div style={{ overflowX: 'auto' }}><table>
          <thead><tr><th scope="col">Nome</th><th scope="col">WhatsApp</th><th scope="col">Já participou</th><th scope="col">Presenças</th><th scope="col">Créditos</th><th scope="col">Uso de imagem</th></tr></thead>
          <tbody>{p.data?.map((x) => {
            const dela = i.data?.filter((y) => y.user_id === x.id) ?? [];
            return (
              <tr key={x.id}><td><strong>{x.nome}</strong></td><td>{x.telefone}</td><td>{dela.length ? 'Sim' : 'Não'}</td><td>{dela.filter((y) => y.presenca).length}</td>
                <td>{reais(c.data?.filter((y) => y.user_id === x.id && y.validade >= h.data).reduce((s, y) => s + y.saldo, 0) ?? 0)}</td><td>{x.autoriza_imagem ? 'Autoriza' : 'Não autoriza'}</td></tr>
            );
          })}</tbody>
        </table></div>
      </div>
    </>
  );
}
