'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { salvarPerfil } from './acoes';
import type { Dados } from './dados';

export default function MeusDados({ u }: { u: NonNullable<Dados['usuaria']> }) {
  const router = useRouter();
  const [p, setP] = useState({ nome: u.nome, telefone: u.telefone, autoriza_imagem: u.autoriza_imagem, avisar: u.avisar, aparecer: u.aparecer });
  const [msg, setMsg] = useState('');
  const marca = (k: 'autoriza_imagem' | 'avisar' | 'aparecer') => ({ checked: p[k], onChange: (e: React.ChangeEvent<HTMLInputElement>) => setP({ ...p, [k]: e.target.checked }) });
  return (
    <form className="card" style={{ maxWidth: 640 }} onSubmit={async (e) => { e.preventDefault(); setMsg(await salvarPerfil(p)); router.refresh(); }}>
      <h3>Meus dados</h3>
      <label>Nome<input type="text" value={p.nome} onChange={(e) => setP({ ...p, nome: e.target.value })} required /></label>
      <label>E-mail<input type="email" value={u.email} readOnly /></label>
      <label>WhatsApp<input type="tel" value={p.telefone} onChange={(e) => setP({ ...p, telefone: e.target.value })} required /></label>
      <label>Data de nascimento<input type="date" value={u.nascimento} readOnly /></label>
      <label className="check"><input type="checkbox" {...marca('autoriza_imagem')} />Autorizo o uso da minha imagem nas fotos das oficinas.</label>
      <label className="check"><input type="checkbox" {...marca('avisar')} />Quero ser avisada sobre novas oficinas.</label>
      <label className="check"><input type="checkbox" {...marca('aparecer')} />{'Quero aparecer em "Quem já vai" das oficinas em que me inscrever.'}</label>
      <div className="row"><button className="btn">Salvar</button></div>
      {msg && <p role="status"><strong>{msg}</strong></p>}
    </form>
  );
}
