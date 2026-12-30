'use client';
import { useState } from 'react';

export type Of = { nome: string; data: string };
const br = (d: string) => d.split('-').reverse().join('/');

/** "Indique a oficina": a data vem sozinha; "Outra" serve para oficinas de antes do sistema. */
export default function EscolhaOficina({ oficinas, oficina = '', data = '' }: { oficinas: Of[]; oficina?: string; data?: string }) {
  const atual = oficinas.findIndex((o) => o.nome === oficina && o.data === data);
  const [sel, setSel] = useState(atual >= 0 ? String(atual) : oficina ? 'outra' : '');
  const o = sel !== '' && sel !== 'outra' ? oficinas[Number(sel)] : null;
  return (
    <>
      <label>Indique a oficina
        <select value={sel} onChange={(e) => setSel(e.target.value)} required>
          <option value="" disabled>Escolha…</option>
          {oficinas.map((x, i) => <option key={x.nome + x.data} value={i}>{x.nome}{x.data ? ` · ${br(x.data)}` : ''}</option>)}
          <option value="outra">Outra (não está na lista)</option>
        </select>
      </label>
      {o ? (
        <>
          <input type="hidden" name="oficina" value={o.nome} />
          <input type="hidden" name="data" value={o.data} />
          {o.data && <p className="note">Data da oficina: <strong>{br(o.data)}</strong></p>}
        </>
      ) : sel === 'outra' ? (
        <>
          <label>Nome da oficina<input type="text" name="oficina" maxLength={60} defaultValue={oficina} required /></label>
          <label>Data da oficina<input type="date" name="data" defaultValue={data} required /></label>
        </>
      ) : null}
    </>
  );
}
