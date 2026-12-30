import Link from 'next/link';
import { entrar, cadastrar } from './acoes';

export default async function Entrar({ searchParams }: { searchParams: Promise<{ msg?: string; depois?: string; modo?: string }> }) {
  const { msg, depois = '', modo } = await searchParams;
  const criar = modo === 'criar';
  // Só maiores de 18 anos.
  const d = new Date(); d.setFullYear(d.getFullYear() - 18);
  const limite = d.toISOString().slice(0, 10);
  const outro = '/entrar?' + new URLSearchParams({ ...(depois && { depois }), ...(!criar && { modo: 'criar' }) });
  return (
    <div className="wrap estreito">
      {msg && <p className="aviso" role="status">{msg}</p>}
      {criar ? (
        <form className="card campos" action={cadastrar}>
          <h2>Criar <em>conta</em></h2>
          <input type="hidden" name="depois" value={depois} />
          <label>Nome<input name="nome" autoComplete="name" required /></label>
          <label>WhatsApp com DDD<input name="telefone" type="tel" autoComplete="tel" placeholder="(92) 90000-0000" pattern={String.raw`(\D*\d){10,13}\D*`} title="Digite o DDD e o número, por exemplo (92) 90000-0000" required /></label>
          <label>Data de nascimento<input name="nascimento" type="date" max={limite} required /></label>
          <label>E-mail<input name="email" type="email" autoComplete="email" required /></label>
          <label>Senha (8 caracteres ou mais)<input name="senha" type="password" autoComplete="new-password" minLength={8} required /></label>
          <label className="caixa"><input type="checkbox" required /> Concordo que meus dados sejam usados para gerenciar minhas inscrições.</label>
          <button className="btn">Cadastrar</button>
        </form>
      ) : (
        <form className="card campos" action={entrar}>
          <h2>Já tenho <em>conta</em></h2>
          <input type="hidden" name="depois" value={depois} />
          <label>E-mail<input name="email" type="email" autoComplete="email" required /></label>
          <label>Senha<input name="senha" type="password" autoComplete="current-password" required /></label>
          <button className="btn">Entrar</button>
        </form>
      )}
      <p style={{ marginTop: 24 }}>{criar ? 'Já tem conta? ' : 'Primeira vez aqui? '}<Link className="btn alt" href={outro}>{criar ? 'Entrar' : 'Criar minha conta'}</Link></p>
    </div>
  );
}
