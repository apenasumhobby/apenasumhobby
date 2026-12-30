import Link from 'next/link';
import { sessao } from '@/lib/supabase';
import { reais } from '@/lib/texto';
import { criarCupom, editarCupom, excluirCupom, ligarCupom } from '../acoes';

const br = (d: string) => d.split('-').reverse().join('/');

export default async function Cupons({ searchParams }: { searchParams: Promise<{ msg?: string; editar?: string }> }) {
  const { msg, editar } = await searchParams;
  const { db, admin } = await sessao();
  if (!admin) return null;
  const { data } = await db.from('cupons').select('*, cupom_convidadas(contato)').order('codigo');
  const c = data?.find((x) => x.id === editar);
  return (
    <>
      <h1>Cupons</h1>
      {msg && <p role="status"><strong>{msg}</strong></p>}
      <div className="wide">
        <div className="card"><h2>Cupons</h2>
          {!data?.length && <p className="line">Nenhum cupom cadastrado.</p>}
          {data?.map((x: any) => (
            <div className="line" key={x.id} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="row between">
                <div><strong>{x.codigo}</strong>{!x.ativo && <span className="tag lil" style={{ marginLeft: 8 }}>Desativado</span>}
                  <p className="note">{[x.tipo === 'percentual' ? `${x.valor}% de desconto` : `${reais(x.valor)} de desconto`, x.restrito && `só para ${x.cupom_convidadas.length} na lista`, x.limite_usos ? `até ${x.limite_usos} usos` : 'sem limite de usos', x.fim && `válido até ${br(x.fim)}`].filter(Boolean).join(' · ')}</p></div>
                <div className="row">
                  <Link className="btn alt" href={`/admin/cupons?editar=${x.id}`} aria-label={`Editar cupom ${x.codigo}`}>Editar</Link>
                  <form action={ligarCupom}><input type="hidden" name="id" value={x.id} /><input type="hidden" name="ativo" value={x.ativo ? 'nao' : 'sim'} /><button className="btn alt">{x.ativo ? 'Desativar' : 'Ativar'}</button></form>
                </div>
              </div>
              <details><summary className="note">Excluir</summary><form action={excluirCupom}><input type="hidden" name="id" value={x.id} /><div className="row between" style={{ marginTop: 8 }}><span>Excluir o cupom <strong>{x.codigo}</strong>?</span><button className="btn">Sim, excluir</button></div></form></details>
            </div>
          ))}
        </div>
        <div className="card">
          <h2>{c ? 'Editar cupom' : 'Novo cupom'}</h2>
          <form className="campos" action={c ? editarCupom : criarCupom} key={c?.id ?? 'novo'}>
            {c && <input type="hidden" name="id" value={c.id} />}
            <label>Código<input type="text" name="codigo" required maxLength={30} defaultValue={c?.codigo} /></label>
            <label>Tipo de desconto<select name="tipo" defaultValue={c?.tipo ?? 'percentual'}><option value="percentual">Porcentagem (%)</option><option value="valor">Valor em reais (R$)</option></select></label>
            <label>Desconto<input name="valor" type="number" min="0.01" step="0.01" required defaultValue={c ? (c.tipo === 'valor' ? c.valor / 100 : c.valor) : undefined} /></label>
            <label>Limite de usos (0 = sem limite)<input name="limite_usos" type="number" min="0" defaultValue={c?.limite_usos ?? 0} /></label>
            <label>Vale a partir de<input name="inicio" type="date" defaultValue={c?.inicio ?? ''} /></label>
            <label>Válido até<input name="fim" type="date" defaultValue={c?.fim ?? ''} /></label>
            <>
              <label>Só para estas pessoas (e-mail ou WhatsApp com DDD, um por linha)<textarea name="convidadas" rows={5} defaultValue={c?.cupom_convidadas.map((g: { contato: string }) => g.contato).join('\n')} /></label>
              <label className="check"><input type="checkbox" name="reserva_previa" defaultChecked={c?.reserva_previa} />São reservas feitas antes do site (a vaga já está contada)</label>
            </>
            <button className="btn">{c ? 'Salvar alterações' : 'Criar cupom'}</button>
            {c && <Link className="btn alt" href="/admin/cupons">Cancelar edição</Link>}
          </form>
        </div>
      </div>
    </>
  );
}
