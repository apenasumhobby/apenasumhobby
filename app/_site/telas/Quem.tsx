import { st } from '../st';
import type { V } from '../tipos';

export default function Quem({ v }: { v: V }) {
  return (
    <>
      <div className="qs-hero">
        <div className="wrap qs-duas">
          <div style={st("display:flex;flex-direction:column;gap:18px")}>
            <span className="tag pis" style={st("align-self:flex-start")}>
              {"✳ Manaus · 1 ano de clube"}
            </span>
            <h1>
              {"Quem "}
              <em>
                {"somos"}
              </em>
            </h1>
            <p style={st("font-size:21px;max-width:460px")}>
              {"Um lugar para mulheres pararem um pouco, fazerem algo com as mãos e saírem com companhia nova."}
            </p>
          </div>
          <div className="fotos3">
            <figure style={st("left:0;top:20px;transform:rotate(-7deg)")}>
              <img src="/img/b4023b6435b3975e9a4d1f28fd7bb5a8.png" alt="Mulher fazendo colagem" />
              {"colar"}
            </figure>
            <figure style={st("right:0;top:0;transform:rotate(6deg)")}>
              <img src="/img/6dc64826e5f0ebef47450678637d20d8.png" alt="Mãos bordando" />
              {"bordar"}
            </figure>
            <figure style={st("left:24%;bottom:0;transform:rotate(-1deg)")}>
              <img src="/img/86a988a69376a2f44a61eaa63cc0a615.png" alt="Mulher servindo café" />
              {"conversar"}
            </figure>
          </div>
        </div>
      </div>
      <div className="wrap" style={st("display:flex;flex-direction:column;gap:22px")}>
        <span className="rascunho">
          {"Texto sugerido, para as fundadoras ajustarem"}
        </span>
        <h2>
          {"Nossa "}
          <em>
            {"história"}
          </em>
        </h2>
        <p style={st("font:italic clamp(24px,3.4cqw,34px)/1.35 'Instrument Serif',serif;max-width:860px")}>
          {"Não precisa ser boa. Não precisa virar trabalho nem render nada. Pode ser apenas um hobby."}
        </p>
        <div className="cap">
          <article>
            <small>
              {"[mês e ano]"}
            </small>
            <h3>
              {"A vontade"}
            </h3>
            <p>
              {"[Como surgiu a ideia: quem chamou quem e o que sentiam falta de ter em Manaus.]"}
            </p>
          </article>
          <article>
            <small>
              {"[mês e ano]"}
            </small>
            <h3>
              {"A primeira mesa"}
            </h3>
            <p>
              {"[Qual foi a primeira oficina, quantas vieram e o que marcou aquele dia.]"}
            </p>
          </article>
          <article>
            <small>
              {"Hoje"}
            </small>
            <h3>
              {"Um clube"}
            </h3>
            <p>
              {"Cada oficina tem um tema e quem conduz muda. O que fica é o tempo reservado para você."}
            </p>
          </article>
        </div>
      </div>
      <div className="ano">
        <div className="wrap">
          <div className="ano-top">
            <div className="um" aria-hidden="true">
              {"1"}
            </div>
            <div style={st("display:flex;flex-direction:column;gap:14px;max-width:460px")}>
              <span style={st("color:#E5A1E5;font-weight:700")}>
                {"Aniversário · [data de fundação]"}
              </span>
              <h2 style={st("font-size:clamp(40px,6cqw,64px)")}>
                {"ano de "}
                <em>
                  {"Apenas um Hobby"}
                </em>
              </h2>
              <p style={st("font-size:19px")}>
                {"Um ano de mesas cheias de papel, linha e conversa. Obrigada a cada mulher que puxou uma cadeira."}
              </p>
            </div>
          </div>
          <div className="ano-nums">
            <div>
              <b>
                {"[nº]"}
              </b>
              {"oficinas realizadas"}
            </div>
            <div>
              <b>
                {"[nº]"}
              </b>
              {"mulheres no clube"}
            </div>
            <div>
              <b>
                {"[nº]"}
              </b>
              {"parceiros"}
            </div>
          </div>
        </div>
      </div>
      <div className="wrap" style={st("display:flex;flex-direction:column;gap:26px")}>
        <h2 style={st("text-align:center")}>
          {"As "}
          <em>
            {"fundadoras"}
          </em>
        </h2>
        <div className="fund">
          <article className="lil">
            <div className="foto">
              <img src="/img/36f5071cc89ec18c7b75539d967b2cfd.png" alt="Espaço para a foto da fundadora 1" />
            </div>
            <div className="txt">
              <h3>
                {"[Nome da fundadora 1]"}
              </h3>
              <strong>
                {"[Papel no Apenas um Hobby]"}
              </strong>
              <p style={st("font:italic 21px/1.35 'Instrument Serif',serif")}>
                {"“[Uma frase dela: por que criar um tempo para um hobby?]”"}
              </p>
              <p className="note">
                {"[Duas linhas sobre quem ela é e o que ama fazer]"}
              </p>
            </div>
          </article>
          <article className="blu">
            <div className="foto">
              <img src="/img/209c0c0a93a939b29bec85c5604f2b4b.png" alt="Espaço para a foto da fundadora 2" />
            </div>
            <div className="txt">
              <h3>
                {"[Nome da fundadora 2]"}
              </h3>
              <strong>
                {"[Papel no Apenas um Hobby]"}
              </strong>
              <p style={st("font:italic 21px/1.35 'Instrument Serif',serif")}>
                {"“[Uma frase dela: por que criar um tempo para um hobby?]”"}
              </p>
              <p className="note">
                {"[Duas linhas sobre quem ela é e o que ama fazer]"}
              </p>
            </div>
          </article>
        </div>
      </div>
      <div className="wrap" style={st("display:flex;flex-direction:column;gap:22px")}>
        <h2>
          {"No que a gente "}
          <em>
            {"acredita"}
          </em>
        </h2>
        <div className="cap">
          <article>
            <small>
              {"✳ 1"}
            </small>
            <h3>
              {"Sem cobrança"}
            </h3>
            <p>
              {"Ninguém precisa saber fazer. Errar e recomeçar faz parte."}
            </p>
          </article>
          <article>
            <small>
              {"✳ 2"}
            </small>
            <h3>
              {"Mãos ocupadas"}
            </h3>
            <p>
              {"Um tempo longe da tela, criando algo que você leva para casa."}
            </p>
          </article>
          <article>
            <small>
              {"✳ 3"}
            </small>
            <h3>
              {"Companhia"}
            </h3>
            <p>
              {"Dá para chegar sozinha. A mesa é compartilhada."}
            </p>
          </article>
        </div>
        <div className="card pis row between" style={st("margin-top:14px")}>
          <h3>
            {"O segundo ano começa com você."}
          </h3>
          <div className="row">
            <button className="btn" onClick={v.goOficina}>
              {"Ver a próxima oficina"}
            </button>
            <button className="btn alt" onClick={v.goParceiro}>
              {"Seja parceiro"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
