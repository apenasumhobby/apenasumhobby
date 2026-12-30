'use client';
import { useEffect, useRef } from 'react';

/** Janela que aparece depois do cadastro, pedindo para confirmar o e-mail. */
export default function AvisoEmail({ email, fechar }: { email: string; fechar: () => void }) {
  const janela = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (!janela.current?.open) janela.current?.showModal(); }, []);
  return (
    <dialog ref={janela} className="card aviso-email" aria-labelledby="aviso-email-titulo" onClose={fechar}>
      <h2 id="aviso-email-titulo">Confira seu <em>e-mail</em></h2>
      <p>Enviamos um link de confirmação para <strong>{email}</strong>.</p>
      <ol>
        <li>Abra o e-mail da Apenas um Hobby.</li>
        <li>Clique no link de confirmação.</li>
        <li>Você volta para o site e entra com seu e-mail e senha.</li>
      </ol>
      <p><small>Não chegou? Espere alguns minutos e olhe a caixa de spam (lixo eletrônico).</small></p>
      {email.endsWith('@gmail.com') && <a className="btn" href="https://mail.google.com" target="_blank" rel="noreferrer">Abrir o Gmail</a>}
      <button type="button" className="btn alt" onClick={() => janela.current?.close()}>Entendi</button>
    </dialog>
  );
}
