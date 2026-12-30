import { Fragment } from 'react';
import { st } from '../st';
import type { V } from '../tipos';

export default function Oficina({ v }: { v: V }) {
  return (
    <>
      <div className="blu" style={st("border-bottom:2px solid #3D2010")}>
        <div className="wrap" style={st("padding-top:44px;padding-bottom:44px")}>
          <div className="two">
            <div style={st("display:flex;flex-direction:column;gap:18px")}>
              <span className="tag">
                {"Sábado, 09/01/2027"}
              </span>
              <h1>
                {"Vision "}
                <em>
                  {"Board"}
                </em>
              </h1>
              <p style={st("font-size:19px")}>
                {"Recorte, cole e dê forma ao que você quer para 2027. [Descrição da oficina]"}
              </p>
            </div>
            <img className="ill" style={st("max-width:360px")} src="/img/b4023b6435b3975e9a4d1f28fd7bb5a8.png" alt="" />
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="two" style={st("align-items:start")}>
          <div style={st("display:flex;flex-direction:column;gap:22px")}>
            <div className="card flat">
              <h3>
                {"O que está incluso"}
              </h3>
              <p>
                {"✳ Todos os materiais"}
                <br />
                {"✳ Momento com psicóloga"}
                <br />
                {"✳ Voucher de R$ 30 para alimentação"}
              </p>
            </div>
            <div className="card flat lil">
              <h3>
                {"Quem conduz"}
              </h3>
              <p>
                <strong>
                  {"[Nome da profissional]"}
                </strong>
                <br />
                {"Psicóloga"}
              </p>
            </div>
            <div className="card flat">
              <h3>
                {"Onde"}
              </h3>
              <p>
                {"Luzeiros Cultura e Arte"}
                <br />
                {"Av. Eduardo Ribeiro, 654, 6º andar, Manaus"}
              </p>
            </div>
            <div className="card flat">
              <h3>
                {"Cancelamento"}
              </h3>
              <p>
                {"100% em crédito até 7 dias antes; 50% entre 7 dias e 72 horas."}
              </p>
            </div>
          </div>
          <div className="card">
            <h3>
              {"Escolha seu turno"}
            </h3>
            <div className="row">
              {(v.turnos ?? []).map((t: any, i0: number) => (<Fragment key={i0}>
                <button className={`pick ${t.cls}`} onClick={t.go}>
                  <strong>
                    {t.nome}
                  </strong>
                  <br />
                  {t.hora}
                  <br />
                  {t.vagas}
                </button>
              </Fragment>))}
            </div>
            <div className="row between line">
              <strong style={st("font-size:34px")}>
                {v.preco}
              </strong>
              <span className="note">
                {v.explicaValor}
              </span>
            </div>
            <button className="btn" onClick={v.comecar}>
              {"Quero me inscrever"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
