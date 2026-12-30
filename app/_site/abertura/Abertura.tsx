'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { FAIXAS, RASGADO } from './arte';
import './abertura.css';

declare global { interface Window { auhPronto?: boolean } }

const MINIMO = 1300; // tempo para a trama se montar e a logo aparecer
const LIMITE = 6000; // nunca segura o site além disso
const SAIDA = 900;

/** Vai junto do conteúdo da página: avisa que ela já está montada. */
export function Pronto() {
  useEffect(() => { window.auhPronto = true; }, []);
  return null;
}

export default function Abertura() {
  const caminho = usePathname();
  const [fase, setFase] = useState<'entrando' | 'saindo' | 'fim'>('entrando');

  useEffect(() => {
    const inicio = Date.now();
    let fim: ReturnType<typeof setTimeout>;
    const relogio = setInterval(() => {
      const passou = Date.now() - inicio;
      if (passou < LIMITE && !(passou >= MINIMO && window.auhPronto)) return;
      clearInterval(relogio);
      setFase('saindo');
      fim = setTimeout(() => setFase('fim'), SAIDA);
    }, 80);
    return () => { clearInterval(relogio); clearTimeout(fim); };
  }, []);

  if (fase === 'fim' || caminho.startsWith('/admin')) return null;

  return (
    <div className={'abertura' + (fase === 'saindo' ? ' saindo' : '')} role="status" aria-label="Carregando">
      {FAIXAS.map((faixa, i) =>
        ['esq', 'dir'].map((lado) => (
          <div key={i + lado} className={`ab-metade ab-${lado}`} style={{ '--i': i } as React.CSSProperties} aria-hidden="true">
            <div className={`ab-faixa ${i < 2 ? 'ab-de-cima' : 'ab-de-baixo'}`} style={{ backgroundImage: `url("${faixa}")` }} />
          </div>
        )),
      )}
      <div className="ab-centro">
        <div className="ab-cartao">
          <svg viewBox="0 0 336 192" aria-hidden="true"><polygon points={RASGADO} fill="#F9F6F0" /></svg>
          <div className="ab-logo">
            <img src="/img/abertura-logo.png" alt="apenas um hobby" width={1105} height={525} fetchPriority="high" />
            <img src="/img/abertura-estrela.png" alt="" width={1105} height={525} fetchPriority="high" className="ab-estrela" />
          </div>
        </div>
      </div>
      <p className="ab-legenda">arrumando a mesa…</p>
    </div>
  );
}
