import { entrar, cadastrar } from './acoes';

export default async function Entrar({ searchParams }: { searchParams: Promise<{ msg?: string; depois?: string }> }) {
  const { msg, depois = '' } = await searchParams;
  return (
    <div className="wrap">
      {msg && <p className="aviso" role="status">{msg}</p>}
      <div className="grade" style={{ alignItems: 'start' }}>
        <form className="card campos" action={entrar}>
          <h2>Já tenho <em>conta</em></h2>
          <input type="hidden" name="depois" value={depois} />
          <label>E-mail<input name="email" type="email" autoComplete="email" required /></label>
          <label>Senha<input name="senha" type="password" autoComplete="current-password" required /></label>
          <button className="btn">Entrar</button>
        </form>
        <form className="card campos" action={cadastrar}>
          <h2>Criar <em>conta</em></h2>
          <input type="hidden" name="depois" value={depois} />
          <label>Nome<input name="nome" autoComplete="name" required /></label>
          <label>WhatsApp com DDD<input name="telefone" inputMode="tel" autoComplete="tel" required /></label>
          <label>Data de nascimento<input name="nascimento" type="date" required /></label>
          <label>E-mail<input name="email" type="email" autoComplete="email" required /></label>
          <label>Senha (8 caracteres ou mais)<input name="senha" type="password" autoComplete="new-password" minLength={8} required /></label>
          <label className="caixa"><input type="checkbox" required /> Concordo que meus dados sejam usados para gerenciar minhas inscrições.</label>
          <button className="btn">Criar conta</button>
        </form>
      </div>
    </div>
  );
}
