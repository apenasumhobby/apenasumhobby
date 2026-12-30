import { useEffect, useRef } from 'react';
import type { V } from '../tipos';

export default function Visor({ v }: { v: V }) {
  const caixa = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const antes = document.activeElement as HTMLElement | null;
    const rolagem = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    caixa.current?.focus();
    return () => { document.body.style.overflow = rolagem; antes?.focus(); };
  }, []);
  const f = v.foto;
  return (
    <div className="modal" onKeyDown={v.tecla}>
      <button className="fundo" onClick={v.fechar} aria-label="Fechar foto" tabIndex={-1} />
      <div className="caixa" role="dialog" aria-modal="true" aria-label="Foto ampliada" tabIndex={0} ref={caixa}>
        <div className="palco" onTouchStart={v.toqueIni} onTouchEnd={v.toqueFim}>
          <div className="quadro">
            <div className={`visor ${f.cor}`} onClick={v.zoom} style={{ cursor: v.zoomOn ? 'zoom-out' : 'zoom-in' }}>
              <img src={f.src} alt={f.leg} style={{ transition: 'transform .25s', transform: `scale(${v.zoomOn ? 1.9 : 1})` }} />
            </div>
            <div className="leg">{f.leg}</div>
          </div>
          <button className="chip" style={{ right: 14, cursor: 'pointer' }} onClick={v.zoom}>{v.zoomTxt}</button>
          <span className="chip" style={{ left: 14, display: 'flex', alignItems: 'center' }}>{v.contador}</span>
          <button className="seta" style={{ left: 12 }} onClick={v.anterior} aria-label="Foto anterior">‹</button>
          <button className="seta" style={{ right: 12 }} onClick={v.proxima} aria-label="Próxima foto">›</button>
        </div>
        <div className="lado">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
            <div>
              <span style={{ display: 'inline-block', background: '#E5A1E5', borderRadius: 99, padding: '4px 14px', fontWeight: 700, fontSize: 13 }}>{f.oficina}</span>
              <div style={{ font: "italic 34px/1.1 'Instrument Serif',serif", marginTop: 10 }}>{f.leg}</div>
              <div style={{ fontSize: 14, color: '#6B5445' }}>{f.data}</div>
            </div>
            <button className="fechar" onClick={v.fechar} aria-label="Fechar">×</button>
          </div>
          <div className="tira">
            {v.miniaturas.map((t: any) => (
              <button key={t.n} className={`mini ${t.cor} ${t.atual}`} onClick={t.abrir} aria-label={`Ver foto: ${t.leg}`}><img src={t.src} alt="" loading="lazy" /></button>
            ))}
          </div>
          <a href="https://wa.me/message/BALGJ4ROVDUTO1" target="_blank" rel="noopener" style={{ marginTop: 'auto', textAlign: 'center', color: '#6B5445', fontSize: 13, minHeight: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Apareço nesta foto e quero tirar do ar</a>
        </div>
      </div>
    </div>
  );
}
