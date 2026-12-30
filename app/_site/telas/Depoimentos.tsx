import { Fragment } from 'react';
import { st } from '../st';
import type { V } from '../tipos';

export default function Depoimentos({ v }: { v: V }) {
  return (
    <>
      <div className="wrap">
        <h1>
          {"Quem veio, "}
          <em>
            {"conta"}
          </em>
        </h1>
        <p style={st("font-size:19px")}>
          {"Depoimentos de participantes, publicados depois que a equipe aprova."}
        </p>
        <div className="grid">
          {(v.publicos ?? []).map((q: any, i0: number) => (<Fragment key={i0}>
            <div className={`dcard ${q.cor}`}>
              <div className="dfoto">
                {q.temFoto ? (<>
                  <img src={q.foto} alt="Foto de quem escreveu" />
                </>) : null}
                {q.semFoto ? (<>
                  {q.inicial}
                </>) : null}
              </div>
              <p className="q">
                {"“"}{q.texto}{"”"}
              </p>
              <div>
                <strong style={st("display:block")}>
                  {q.nome}
                </strong>
                <span className="note">
                  {q.info}
                </span>
              </div>
            </div>
          </Fragment>))}
        </div>
        <div className="card blu">
          <h3>
            {"Já participou de uma oficina?"}
          </h3>
          <p>
            {"Entre na sua conta e conte como foi."}
          </p>
          <div className="row">
            <button className="btn" onClick={v.escrever}>
              {"Escrever meu depoimento"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
