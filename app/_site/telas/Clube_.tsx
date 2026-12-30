import { Fragment } from 'react';
import { st } from '../st';
import type { V } from '../tipos';

export default function Clube_({ v }: { v: V }) {
  return (
    <>
      <div className="pis bolin" style={st("border-bottom:2px solid #3D2010")}>
        <div className="wrap" style={st("padding-top:28px;padding-bottom:32px;gap:18px")}>
          <div className="row between">
            <div>
              <h2>
                {"Oi, "}
                <em>
                  {v.nome}{"!"}
                </em>
              </h2>
              <p>
                {v.saudacao}
              </p>
            </div>
          </div>
          <div className="tres">
            <div className="pcard">
              <div className="pfoto">
                {v.temFotoPerfil ? (<>
                  <img src={v.fotoPerfil} style={st(v.fotoSt)} alt="Foto de perfil" />
                </>) : null}
                {v.semFotoPerfil ? (<>
                  {v.inicial}
                </>) : null}
              </div>
              <h3 style={st("font-size:21px")}>
                {v.nomeCompleto}
              </h3>
              <div style={st("color:#6B5445")}>
                {"Participante"}
              </div>
              <div className="embl-t">
                {"Emblemas"}
              </div>
              <div className="embl">
                {(v.emblemas ?? []).map((e: any, i0: number) => (<Fragment key={i0}>
                  <div className="selo" title={e.titulo}>
                    <span className={`hex ${e.cor}`}>
                      <img src={e.img} alt={e.titulo} />
                    </span>
                    {e.repetiu ? (<>
                      <span className="vezes">
                        {e.vezes}
                      </span>
                    </>) : null}
                  </div>
                </Fragment>))}
              </div>
              {v.semEmblema ? (<>
                <p className="note">
                  {"Seu primeiro emblema vem na primeira presença."}
                </p>
              </>) : null}
              <button className="btn sm alt" style={st("margin-top:auto")} onClick={v.goPerfil}>
                {"Ver perfil"}
              </button>
            </div>
            <div className="banner" onMouseEnter={v.pausar} onMouseLeave={v.soltar} onFocus={v.pausar} onBlur={v.soltar} role="region" aria-label="Próximos eventos">
              {(v.slideAtual ?? []).map((b: any, i0: number) => (<Fragment key={i0}>
                <div className={`slide ${b.cor}`}>
                  <div className="txt">
                    <span className="tag" style={st("background:#fff;color:#3D2010")}>
                      {b.selo}
                    </span>
                    <h2>
                      {b.titulo}
                    </h2>
                    <p>
                      <strong>
                        {b.quando}
                      </strong>
                      <br />
                      {b.info}
                    </p>
                    <button className="btn lil" onClick={b.acao}>
                      {b.botao}
                    </button>
                  </div>
                  <img className={b.cls ?? 'cre'} src={b.img} alt="" />
                </div>
              </Fragment>))}
              <button className="seta2" style={st("left:10px")} onClick={v.slideAntes} aria-label="Evento anterior">
                {"‹"}
              </button>
              <button className="seta2" style={st("right:10px")} onClick={v.slideDepois} aria-label="Próximo evento">
                {"›"}
              </button>
              <div className="bolas">
                {(v.bolas ?? []).map((d: any, i0: number) => (<Fragment key={i0}>
                  <button className={`bola ${d.cls}`} onClick={d.ir} aria-label={d.rotulo} />
                </Fragment>))}
              </div>
            </div>
            <div className="vao">
              <h3 style={st("font-size:20px")}>
                {"Quem já "}
                <em>
                  {"vai"}
                </em>
              </h3>
              <p className="note">
                {v.vaoSobre}
              </p>
              {(v.vao ?? []).map((v: any, i0: number) => (<Fragment key={i0}>
                <div className="gente">
                  <span className={`bolinha ${v.cor}`}>
                    {v.temFoto ? (<>
                      <img src={v.foto} alt="" />
                    </>) : null}
                    {v.semFoto ? (<>
                      {v.inicial}
                    </>) : null}
                  </span>
                  <strong>
                    {v.nome}
                  </strong>
                </div>
              </Fragment>))}
              {v.temMais ? (<>
                <p>
                  <strong>
                    {v.maisTxt}
                  </strong>
                </p>
              </>) : null}
              {v.vaoVazio ? (<>
                <p>
                  {"Inscrições ainda não abertas. Você pode ser a primeira."}
                </p>
              </>) : null}
              <button className="btn sm" style={st("margin-top:auto")} onClick={v.vaoAcao}>
                {v.vaoBotao}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="grid">
          <div className="card blu">
            <span className="tag">
              {"Contagem regressiva"}
            </span>
            <span style={st("font:700 80px/1 'Instrument Sans',sans-serif")}>
              {v.diasFaltam}
            </span>
            <p>
              <strong>
                {v.diasTxt}
              </strong>
              <br />
              {v.quandoVb}
            </p>
            <p className="note">
              {v.minhaSituacao}
            </p>
          </div>
          <div className="card lil" style={st("padding:0;overflow:hidden;justify-content:space-between")}>
            {v.fechado ? (<>
              <button onClick={v.abrirEnvelope} style={st("flex:1;min-height:300px;border:0;background:#E5A1E5;color:#3D2010;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:18px;padding:0 0 24px;font:700 15px 'Instrument Sans',sans-serif")}>
                <span aria-hidden="true" style={st("width:100%;height:130px;background:#F3C9F3;clip-path:polygon(0 0,100% 0,50% 100%)")} />
                <img src="/img/2d0332d3bcfa2a282bea14213c3c24c1.png" alt="" style={st("width:92px;height:92px;border-radius:50%;margin-top:-64px;position:relative")} />
                <span style={st("font:italic 30px/1.15 'Instrument Serif',serif;padding:0 24px")}>
                  {"um convite especial para você"}
                </span>
                <span>
                  {"Toque para abrir"}
                </span>
              </button>
            </>) : null}
            {v.aberto ? (<>
              <div style={st("margin:18px;background:#FBF6EC;border:1.5px dashed #3D2010;border-radius:18px;padding:22px;display:flex;flex-direction:column;gap:14px;text-align:center")}>
                <h3>
                  <em style={st("font-size:34px")}>
                    {"Você primeiro"}
                  </em>
                </h3>
                <p>
                  {"Quem é do clube se inscreve na próxima oficina antes da abertura ao público."}
                </p>
                <button className="btn alt" onClick={v.abrirConvite}>
                  {v.conviteTxt}
                </button>
              </div>
            </>) : null}
          </div>
        </div>
        <div className="card" style={st("flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:space-between")}>
          <div style={st("display:flex;flex-direction:column;gap:6px")}>
            <h3>
              {"Como foi a sua "}
              <em>
                {"última oficina?"}
              </em>
            </h3>
            <p>
              {v.depChamada}
            </p>
          </div>
          <button className="btn" onClick={v.escrever}>
            {v.depBotao}
          </button>
        </div>
        <div className="row between">
          <h2>
            {"Só para "}
            <em>
              {"quem é do clube"}
            </em>
          </h2>
          <span className="tag">
            {"Ideias para aprovar"}
          </span>
        </div>
        <div className="grid">
          <div className="card flat">
            <img className="ill" style={st("height:150px;object-fit:contain")} src="/img/209c0c0a93a939b29bec85c5604f2b4b.png" alt="" />
            <h3>
              {"Hobby em casa"}
            </h3>
            <p>
              {"Tutoriais curtos para continuar durante o mês."}
            </p>
            <button className="btn sm alt" type="button">
              {"Abrir"}
            </button>
          </div>
          <div className="card flat">
            <img className="ill" style={st("height:150px;object-fit:contain")} src="/img/6dc64826e5f0ebef47450678637d20d8.png" alt="" />
            <h3>
              {"Moldes para imprimir"}
            </h3>
            <p>
              {"Vision board, etiquetas e páginas de diário."}
            </p>
            <button className="btn sm alt" type="button">
              {"Baixar"}
            </button>
          </div>
          <div className="card flat">
            <img className="ill" style={st("height:150px;object-fit:contain")} src="/img/36f5071cc89ec18c7b75539d967b2cfd.png" alt="" />
            <h3>
              {"Perguntas para o diário"}
            </h3>
            <p>
              {"Um roteiro para pensar o ano antes da oficina."}
            </p>
            <button className="btn sm alt" type="button">
              {"Ler"}
            </button>
          </div>
          <div className="card flat">
            <img className="ill" style={st("height:150px;object-fit:contain")} src="/img/cdbc39c96278367da9296436c547077d.png" alt="" />
            <h3>
              {"Álbuns das oficinas"}
            </h3>
            <p>
              {"Fotos liberadas para quem participou."}
            </p>
            <button className="btn sm alt" onClick={v.verFotos}>
              {"Ver fotos"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
