import { sessao } from '@/lib/supabase';
import { reais } from '@/lib/texto';
import { criarCupom, excluirCupom, ligarCupom } from '../acoes';

export default async function Cupons({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { msg } = await searchParams;
  const { db, admin } = await sessao();
  if (!admin) return null;
  const { data } = await db.from('cupons').select('*, cupom_convidadas(contato)').order('codigo');
  return (
    <>
      <h2>Cupons</h2>
      {msg && <p className="aviso">{msg}</p>}
      <form className="card campos estreito" action={criarCupom}>
        <label>Código<input name="codigo" required maxLength={30} /></label>
        <label>Tipo<select name="tipo"><option value="percentual">Percentual (%)</option><option value="valor">Valor em reais</option></select></label>
        <label>Desconto<input name="valor" type="number" min="0.01" step="0.01" required /></label>
        <label>Limite de usos (0 = sem limite)<input name="limite_usos" type="number" min="0" defaultValue={0} /></label>
        <label>Vale a partir de<input name="inicio" type="date" /></label>
        <label>Vale até<input name="fim" type="date" /></label>
        <label>Só para estas pessoas (e-mail ou WhatsApp com DDD, um por linha)<textarea name="convidadas" rows={5} style={{ font: 'inherit', borderRadius: 12, padding: 10 }} /></label>
        <label className="caixa"><input type="checkbox" name="reserva_previa" /> São reservas feitas antes do site (a vaga já está contada)</label>
        <button className="btn">Criar cupom</button>
      </form>
      <div className="rolar" style={{ marginTop: 24 }}><table><tbody>
        {data?.map((c: any) => (
          <tr key={c.id}>
            <td><strong>{c.codigo}</strong>{!c.ativo && ' (desativado)'}<br />{c.tipo === 'percentual' ? `${c.valor}%` : reais(c.valor)}{c.restrito && ` · ${c.cupom_convidadas.length} na lista`}</td>
            <td><div className="linha">
              <form action={ligarCupom}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="ativo" value={c.ativo ? 'nao' : 'sim'} /><button className="btn alt">{c.ativo ? 'Desativar' : 'Ativar'}</button></form>
              <details><summary>Excluir</summary><form action={excluirCupom}><input type="hidden" name="id" value={c.id} /><button className="btn">Excluir de vez</button></form></details>
            </div></td>
          </tr>
        ))}
      </tbody></table></div>
    </>
  );
}
