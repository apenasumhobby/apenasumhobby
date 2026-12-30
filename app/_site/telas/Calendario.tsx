import { Fragment } from 'react';
import { st } from '../st';
import type { V } from '../tipos';

export default function Calendario({ v }: { v: V }) {
  return (
    <>
      <div className="wrap">
        <div className="row between">
          <h1>
            {v.calTitulo}{" "}
            <em>
              {v.ano}
            </em>
          </h1>
          <div className="row">
            <button className={`btn sm ${v.mesCls}`} onClick={v.modoMes}>
              {"Mês"}
            </button>
            <button className={`btn sm ${v.anoCls}`} onClick={v.modoAno}>
              {"Ano"}
            </button>
          </div>
        </div>
        {v.calMes ? (<>
          <div className="two" style={st("align-items:start")}>
            <div className="card" style={st("padding:18px")}>
              <div className="row between">
                <button className="btn sm alt" onClick={v.mesAnterior} aria-label="Mês anterior">
                  {"‹"}
                </button>
                <strong>
                  {v.calTitulo}
                </strong>
                <button className="btn sm alt" onClick={v.mesSeguinte} aria-label="Próximo mês">
                  {"›"}
                </button>
              </div>
              <div style={st("display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;text-align:center;font-size:13px;font-weight:700")}>
                <span>
                  {"Dom"}
                </span>
                <span>
                  {"Seg"}
                </span>
                <span>
                  {"Ter"}
                </span>
                <span>
                  {"Qua"}
                </span>
                <span>
                  {"Qui"}
                </span>
                <span>
                  {"Sex"}
                </span>
                <span>
                  {"Sáb"}
                </span>
              </div>
              <div style={st("display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px")}>
                {(v.dias ?? []).map((d: any, i0: number) => (<Fragment key={i0}>
                  <div style={st(d.st)}>
                    {d.event ? (<>
                      <button onClick={v.goOficina} aria-label="Ver a oficina deste dia" style={st("width:100%;min-height:56px;border:2px solid #3D2010;border-radius:50%;background:#E5A1E5;color:#3D2010;font:700 16px 'Instrument Sans',sans-serif;cursor:pointer")}>
                        {"✳"}
                      </button>
                    </>) : null}
                    <span>
                      {d.n}
                    </span>
                  </div>
                </Fragment>))}
              </div>
            </div>
            {v.temEvento ? (<>
              <div className="card lil">
                <span className="tag">
                  {v.quandoVb}
                </span>
                <h2>
                  {String(v.tituloVb).split(" ")[0]}{" "}<em>{String(v.tituloVb).replace(/\s*\d{4}$/, "").split(" ").slice(1).join(" ")}</em>
                  
                </h2>
                <p>
                  {"Manhã: "}{v.livresManha}{" vagas · Tarde: "}{v.livresTarde}{" vagas"}
                </p>
                <button className="btn" onClick={v.goOficina}>
                  {"Ver a oficina"}
                </button>
              </div>
            </>) : null}
            {v.semEvento ? (<>
              <div className="card blu">
                <h3>
                  {"Nenhuma oficina publicada neste mês"}
                </h3>
                <p>
                  {"Assim que houver data, ela aparece aqui."}
                </p>
              </div>
            </>) : null}
          </div>
        </>) : null}
        {v.calAno ? (<>
          <div className="grid" style={st("grid-template-columns:repeat(auto-fill,minmax(min(230px,100%),1fr))")}>
            {(v.meses ?? []).map((m: any, i0: number) => (<Fragment key={i0}>
              <button className={`pick ${m.cls}`} style={st("min-height:130px")} onClick={m.abrir}>
                <em style={st("font-size:30px")}>
                  {m.nome}
                </em>
                <br />
                {m.info}
              </button>
            </Fragment>))}
          </div>
        </>) : null}
      </div>
    </>
  );
}
