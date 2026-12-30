'use client';
// Os dois cartões do protótipo, agora com senha.
import { startTransition, useActionState, useState, type ComponentProps, type FormEvent } from 'react';
import AvisoEmail from './AvisoEmail';
import { cadastrar, entrar } from '../entrar/acoes';

// Envia sem o navegador limpar os campos quando dá erro.
function useEnvio(acao: typeof entrar) {
  const [estado, enviar, enviando] = useActionState(acao, { msg: '' });
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    startTransition(() => enviar(dados));
  };
  return { msg: estado.msg, confirmar: estado.confirmar, enviando, form: { action: enviar, onSubmit } };
}

function Senha({ rotulo, ...props }: { rotulo: string } & ComponentProps<'input'>) {
  const [ver, setVer] = useState(false);
  return (
    <label>{rotulo}
      <span className="senha">
        <input {...props} type={ver ? 'text' : 'password'} required />
        <button type="button" onClick={() => setVer(!ver)} aria-label={ver ? 'Esconder senha' : 'Mostrar senha'} aria-pressed={ver}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" />
            {ver && <path d="M4 4l16 16" />}
          </svg>
        </button>
      </span>
    </label>
  );
}

// Recado de quem volta do link enviado por e-mail.
const VOLTA: Record<string, string> = {
  sim: 'E-mail confirmado! Agora é só entrar com seu e-mail e senha.',
  nao: 'Esse link expirou ou já foi usado. Tente entrar; se não der, faça o cadastro de novo.',
};

export default function Entrar({ depois, confirmado }: { depois: string; confirmado?: string }) {
  const login = useEnvio(entrar);
  const volta = VOLTA[confirmado ?? ''];
  const [avisoFechado, setAvisoFechado] = useState('');
  const conta = useEnvio(cadastrar);
  const [senha, setSenha] = useState('');
  const [confirmar, setConfirmar] = useState('');
  // Só maiores de 18 anos.
  const d = new Date(); d.setFullYear(d.getFullYear() - 18);
  return (
    <div className="wrap">
    {volta && <p role="status" className="card flat" style={{ marginBottom: 20 }}><strong>{volta}</strong></p>}
    <div className="two" style={{ alignItems: 'start' }}>
      <form className="card lil" {...login.form}>
        <h2>Já sou <em>do clube</em></h2>
        <input type="hidden" name="depois" value={depois} />
        <label>E-mail<input name="email" type="email" autoComplete="email" required /></label>
        <Senha rotulo="Senha" name="senha" autoComplete="current-password" />
        <button className="btn" disabled={login.enviando}>{login.enviando ? 'Entrando…' : 'Entrar'}</button>
        {login.msg && <p role="alert"><strong>{login.msg}</strong></p>}
      </form>
      <form className="card" {...conta.form}>
        <h2>Quero <em>entrar</em></h2>
        <input type="hidden" name="depois" value={depois} />
        <label>Nome completo<input name="nome" type="text" autoComplete="name" required /></label>
        <label>E-mail<input name="email" type="email" autoComplete="email" required /></label>
        <label>WhatsApp<input name="telefone" type="tel" autoComplete="tel" placeholder="(92) 90000-0000" pattern={String.raw`(\D*\d){10,13}\D*`} title="Digite o DDD e o número" required /></label>
        <label>Data de nascimento (a partir de 18 anos)<input name="nascimento" type="date" max={d.toISOString().slice(0, 10)} required /></label>
        <Senha rotulo="Senha (8 caracteres ou mais)" name="senha" autoComplete="new-password" minLength={8} value={senha} onChange={(e) => setSenha(e.target.value)} />
        <Senha rotulo="Confirmar senha" name="confirmar" autoComplete="new-password" value={confirmar} onChange={(e) => setConfirmar(e.target.value)} ref={(el) => el?.setCustomValidity(confirmar === senha ? '' : 'As senhas não são iguais.')} />
        <label className="check"><input type="checkbox" name="autoriza" />Autorizo o uso da minha imagem nas fotos das oficinas.</label>
        <label className="check"><input type="checkbox" required />Concordo que meus dados sejam usados para gerenciar minhas inscrições.</label>
        <button className="btn" disabled={conta.enviando}>{conta.enviando ? 'Criando…' : 'Criar minha conta'}</button>
        {conta.msg && <p role="alert"><strong>{conta.msg}</strong></p>}
      </form>
    </div>
    {conta.confirmar && avisoFechado !== conta.confirmar && <AvisoEmail email={conta.confirmar} fechar={() => setAvisoFechado(conta.confirmar!)} />}
    </div>
  );
}
