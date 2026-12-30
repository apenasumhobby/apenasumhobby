'use client';
import { startTransition, useActionState, useState, type FormEvent, type ComponentProps } from 'react';
import { entrar, cadastrar } from './acoes';

type Props = { depois: string; aviso?: string; limite?: string };

// Envia sem o navegador limpar os campos: o que foi digitado continua na tela se der erro.
function useEnvio(acao: typeof entrar, aviso?: string) {
  const [estado, enviar, enviando] = useActionState(acao, { msg: aviso ?? '' });
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    startTransition(() => enviar(dados));
  };
  return { msg: estado.msg, enviando, form: { action: enviar, onSubmit } };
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

export function Login({ depois, aviso }: Props) {
  const { msg, enviando, form } = useEnvio(entrar, aviso);
  return (
    <>
      {msg && <p className="aviso" role="alert">{msg}</p>}
      <form className="card campos" {...form}>
        <h2>Já tenho <em>conta</em></h2>
        <input type="hidden" name="depois" value={depois} />
        <label>E-mail<input name="email" type="email" autoComplete="email" required /></label>
        <Senha rotulo="Senha" name="senha" autoComplete="current-password" />
        <button className="btn" disabled={enviando}>{enviando ? 'Entrando…' : 'Entrar'}</button>
      </form>
    </>
  );
}

export function Cadastro({ depois, aviso, limite }: Props) {
  const { msg, enviando, form } = useEnvio(cadastrar, aviso);
  const [senha, setSenha] = useState('');
  const [confirmar, setConfirmar] = useState('');
  return (
    <>
      {msg && <p className="aviso" role="alert">{msg}</p>}
      <form className="card campos" {...form}>
        <h2>Criar <em>conta</em></h2>
        <input type="hidden" name="depois" value={depois} />
        <label>Nome<input name="nome" autoComplete="name" required /></label>
        <label>WhatsApp com DDD<input name="telefone" type="tel" autoComplete="tel" placeholder="(92) 90000-0000" pattern={String.raw`(\D*\d){10,13}\D*`} title="Digite o DDD e o número, por exemplo (92) 90000-0000" required /></label>
        <label>Data de nascimento<input name="nascimento" type="date" max={limite} required /></label>
        <label>E-mail<input name="email" type="email" autoComplete="email" required /></label>
        <Senha rotulo="Senha (8 caracteres ou mais)" name="senha" autoComplete="new-password" minLength={8} value={senha} onChange={(e) => setSenha(e.target.value)} />
        <Senha rotulo="Confirmar senha" name="confirmar" autoComplete="new-password" value={confirmar} onChange={(e) => setConfirmar(e.target.value)} ref={(el) => el?.setCustomValidity(confirmar === senha ? '' : 'As senhas não são iguais.')} />
        <label className="caixa"><input type="checkbox" required /> Concordo que meus dados sejam usados para gerenciar minhas inscrições.</label>
        <button className="btn" disabled={enviando}>{enviando ? 'Cadastrando…' : 'Cadastrar'}</button>
      </form>
    </>
  );
}
