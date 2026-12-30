import { Fragment } from 'react';
import { st } from '../st';
import type { V } from '../tipos';

export default function Galeria({ v }: { v: V }) {
  return (
    <>
      <div className="wrap" style={st("padding-bottom:28px;gap:20px")}>
        <h1>
          {"Se procura "}
          <em>
            {"aqui"}
          </em>
        </h1>
        <p style={st("font-size:19px")}>
          {"Filtre pela oficina ou pelo período e toque numa foto para ampliar."}
        </p>
        <div className="filtros">
          <label>Oficina
            <select value={v.fOfi} onChange={v.mudaOfi}>
              <option value="todas">Todas</option>
              {v.opcoesOficina.map((o: any) => <option key={o.id} value={o.id}>{o.label}</option>)}
            </select>
          </label>
          <label>De
            <input type="date" value={v.fDe} max={v.fAte || undefined} onChange={v.mudaDe} />
          </label>
          <label>Até
            <input type="date" value={v.fAte} min={v.fDe || undefined} onChange={v.mudaAte} />
          </label>
        </div>
        <div className="row between">
          <span aria-live="polite">
            {v.resultado}
          </span>
          {v.filtrando ? (<>
            <button className="btn sm alt" onClick={v.limpar}>
              {"Limpar filtros"}
            </button>
          </>) : null}
        </div>
      </div>
      <div className="bro" style={st("padding:28px 22px 44px;border-top:2px solid #3D2010")}>
        <div style={st("max-width:1160px;margin:0 auto")}>
          {v.vazio ? (<>
            <p style={st("text-align:center;padding:60px 0;font:italic 30px 'Instrument Serif',serif")}>
              {"Nada nessa combinação. Troque a oficina ou o período."}
            </p>
          </>) : null}
          <div className="painel">
            <div className="peca r1" style={st("cursor:default;padding:26px 20px;text-align:center")}>
              <strong style={st("display:block;font-size:34px;line-height:.95;text-transform:uppercase;letter-spacing:-.03em")}>
                {"Galeria"}
                <br />
                {"do clube"}
              </strong>
              <img src="/img/2d0332d3bcfa2a282bea14213c3c24c1.png" alt="" style={st("width:96px;height:96px;border-radius:50%;margin:16px auto;display:block")} />
              <em style={st("font-size:24px")}>
                {v.tituloPainel}
              </em>
            </div>
            {(v.fotos ?? []).map((f: any, i0: number) => (<Fragment key={i0}>
              <button className={`peca ${f.mold} ${f.giro}`} onClick={f.abrir} aria-label={`Ampliar foto: ${f.leg}, ${f.oficina}, ${f.data}`}>
                <span className={`area ${f.cor} ${f.asp}`}>
                  <img src={f.src} alt="" loading="lazy" />
                </span>
                <span className="lbl">
                  <b>
                    {f.leg}{" "}{f.marca}
                  </b>
                  <i>
                    {f.oficina}{" · "}{f.data}
                  </i>
                </span>
              </button>
            </Fragment>))}
            <div className="peca r2" style={st("cursor:default;background:#E5A1E5;padding:24px 18px")}>
              <em style={st("font-size:28px;line-height:1.1;display:block")}>
                {"meu tempo, meu hobby."}
              </em>
            </div>
          </div>
          {v.temFotos ? null : (
            <p style={st("color:#E9D9C9;font-size:13px;text-align:center")}>
              {"Os desenhos são exemplos até as fotos serem publicadas."}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
