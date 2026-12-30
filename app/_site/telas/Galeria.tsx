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
          {"Filtre pela oficina ou pela data, toque numa foto e, se for você, marque."}
        </p>
        <div className="row">
          <strong style={st("min-width:72px")}>
            {"Oficina"}
          </strong>
          {(v.filtroOficinas ?? []).map((o: any, i0: number) => (<Fragment key={i0}>
            <button className={`btn sm ${o.cls}`} onClick={o.go}>
              {o.label}
            </button>
          </Fragment>))}
        </div>
        <div className="row">
          <strong style={st("min-width:72px")}>
            {"Data"}
          </strong>
          {(v.filtroDatas ?? []).map((d: any, i0: number) => (<Fragment key={i0}>
            <button className={`btn sm ${d.cls}`} onClick={d.go}>
              {d.label}
            </button>
          </Fragment>))}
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
              {"Nada nessa combinação. Troque a oficina ou a data."}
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
                  <img src={f.src} alt="" />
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
                {"é você aí? marque e leve para os stories."}
              </em>
            </div>
          </div>
          <p style={st("color:#E9D9C9;font-size:13px;text-align:center")}>
            {"Protótipo: oficinas, datas e desenhos são exemplos no lugar das fotos reais."}
          </p>
        </div>
      </div>
    </>
  );
}
