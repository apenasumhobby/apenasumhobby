import { Fragment } from 'react';
import { st } from '../st';
import type { V } from '../tipos';
import MeusDados from '../MeusDados';
import type { Dados } from '../dados';

export default function Perfil({ v, u }: { v: V; u: NonNullable<Dados['usuaria']> }) {
  return (
    <>
      <div className="capa" />
      <div className="wrap perf">
        <div className="fichaid">
          <div className="avatar">
            {v.temFotoPerfil ? (<>
              <img style={st(v.fotoSt)} src={v.fotoPerfil} alt="Foto de perfil" />
            </>) : null}
            {v.semFotoPerfil ? (<>
              {v.inicial}
            </>) : null}
          </div>
          <div style={st("flex:1 1 260px;display:flex;flex-direction:column;gap:6px")}>
            <h2 style={st("font-size:32px")}>
              {v.nomeCompleto}
            </h2>
            <p className="note">
              {v.desde}
            </p>
            <div className="row">
              <label className="troca">
                {"Trocar foto"}
                <input type="file" accept="image/*" onChange={v.trocarFoto} />
              </label>
              <button className="btn sm alt" onClick={v.editarDados}>
                {"Editar dados"}
              </button>
            </div>
          </div>
          <div className="adesivos">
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
        </div>
        {v.aviso ? <p className="note" role="status"><strong>{v.aviso}</strong></p> : null}
        <nav className="abas" aria-label="Seções do perfil">
          {(v.abas ?? []).map((a: any, i0: number) => (<Fragment key={i0}>
            <button className={a.on} onClick={a.go}>
              {a.label}
              {a.tem ? (<>
                <i>
                  {a.n}
                </i>
              </>) : null}
            </button>
          </Fragment>))}
        </nav>
        <div className="pduas">
          <div className="pcont">
            {v.abaInsc ? (<>
              <h3>
                {"Próxima "}
                <em>
                  {"oficina"}
                </em>
              </h3>
              <div className="bilhete">
                <div className="data">
                  <b>
                    {v.diaNum}
                  </b>
                  <span>
                    {v.diaMes}
                  </span>
                </div>
                <div className="corpo">
                  <div className="row between">
                    <h3>
                      {v.tituloVb}
                    </h3>
                    <span className="tag blu">
                      {v.selTxt}
                    </span>
                  </div>
                  <p>
                    {v.quandoVb}{" · "}{v.horario}
                    <br />
                    {"Luzeiros Cultura e Arte, 6º andar"}
                  </p>
                  {v.temInscricao ? (<>
                    <div className="etapas">
                      {(v.etapas ?? []).map((t: any, i0: number) => (<Fragment key={i0}>
                        <div className={t.cls}>
                          {t.nome}
                        </div>
                      </Fragment>))}
                    </div>
                  </>) : null}
                  <div className="row">
                    {v.semInscricao ? (<>
                      <button className="btn" onClick={v.goOficina}>
                        {"Garantir minha vaga"}
                      </button>
                    </>) : null}
                    {v.ativa ? (<>
                      <a className="atalho" href={v.agenda} target="_blank" rel="noopener">
                        {"Adicionar à agenda"}
                      </a>
                    </>) : null}
                    <a className="atalho" href="https://www.google.com/maps/search/?api=1&query=Luzeiros+Cultura+e+Arte+Av+Eduardo+Ribeiro+654+Manaus" target="_blank" rel="noopener">
                      {"Como chegar"}
                    </a>
                    {v.podeCancelar ? (<>
                      <button className="btn sm alt" onClick={v.pedirCancel}>
                        {"Cancelar inscrição"}
                      </button>
                    </>) : null}
                  </div>
                  {v.confirmandoCancel ? (<>
                    <div className="line row between">
                      <p>
{v.avisoCancel}
</p>
                      <div className="row">
                        <button className="btn sm" onClick={v.cancelar}>
                          {"Confirmar"}
                        </button>
                        <button className="btn sm alt" onClick={v.manter}>
                          {"Manter"}
                        </button>
                      </div>
                    </div>
                  </>) : null}
                </div>
              </div>
              <h3 style={st("margin-top:12px")}>
                {"Já "}
                <em>
                  {"vivi"}
                </em>
              </h3>
              {(v.historico ?? []).map((e: any, i0: number) => (<Fragment key={i0}>
                <div className="hist">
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
                  <div style={st("flex:1 1 160px")}>
                    <strong>
                      {e.titulo}
                    </strong>
                    <div className="note">
                      {e.data}{" · presença confirmada"}
                    </div>
                  </div>
                  <button className="btn sm alt" onClick={e.fotos}>
                    {"Ver fotos"}
                  </button>
                </div>
              </Fragment>))}
              {v.novata ? (<>
                <div className="card flat">
                  <p>
                    {"Suas oficinas aparecem aqui depois da primeira presença."}
                  </p>
                </div>
              </>) : null}
            </>) : null}
            {v.abaSelos ? (<>
              <h3>
                {"Meus "}
                <em>
                  {"emblemas"}
                </em>
              </h3>
              <p>
                {"Cada oficina tem o seu. Ele aparece quando a sua presença é confirmada."}
              </p>
              <div className="grid" style={st("grid-template-columns:repeat(auto-fill,minmax(min(190px,100%),1fr))")}>
                {(v.emblemas ?? []).map((e: any, i0: number) => (<Fragment key={i0}>
                  <div className="item">
                    <div className="selo gr" title={e.titulo}>
                      <span className={`hex ${e.cor}`}>
                        <img src={e.img} alt={e.titulo} />
                      </span>
                      {e.repetiu ? (<>
                        <span className="vezes">
                          {e.vezes}
                        </span>
                      </>) : null}
                    </div>
                    <strong>
                      {e.titulo}
                    </strong>
                    <span className="note">
                      {e.datas}
                    </span>
                  </div>
                </Fragment>))}
                {v.ativa ? (<>
                  <div className="item" style={st("background:transparent;box-shadow:none;border:2px dashed #8A7262")}>
                    <div className="selo gr falta">
                      {"?"}
                    </div>
                    <strong>
                      {v.tituloVb}
                    </strong>
                    <span className="note">
                      {"Liberado após a presença em "}{v.diaCurto}
                    </span>
                  </div>
                </>) : null}
              </div>
              {v.semEmblema ? (<>
                <div className="card blu">
                  <p>
                    {"Seu primeiro emblema vem na primeira presença."}
                  </p>
                </div>
              </>) : null}
            </>) : null}
            {v.abaFotos ? (<>
              {v.veterana ? (<>
                <h3>
                  {"Fotos em que estou ("}{v.qtdMinhas}{")"}
                </h3>
                {v.semMinhas ? (<>
                  <div className="card flat pis">
                    <p>
                      {"Abra uma foto e toque em "}
                      <strong>
                        {"Sou eu"}
                      </strong>
                      {". Ela passa a morar aqui."}
                    </p>
                  </div>
                </>) : null}
                <div className="mosaic">
                  {(v.minhas ?? []).map((f: any, i0: number) => (<Fragment key={i0}>
                    <button className={`tile ${f.cor}`} onClick={f.abrir} aria-label={`Ampliar foto: ${f.leg}`}>
                      <img src={f.src} alt="" />
                      <span>
                        {f.leg}{" "}{f.marca}
                      </span>
                    </button>
                  </Fragment>))}
                </div>
                <h3>
                  {"Álbum: oficina anterior (exemplo)"}
                </h3>
                <div className="mosaic">
                  {(v.album ?? []).map((f: any, i0: number) => (<Fragment key={i0}>
                    <button className={`tile ${f.cor}`} onClick={f.abrir} aria-label={`Ampliar foto: ${f.leg}`}>
                      <img src={f.src} alt="" />
                      <span>
                        {f.leg}{" "}{f.marca}
                      </span>
                    </button>
                  </Fragment>))}
                </div>
              </>) : null}
              <div className="card flat">
                <h3>
                  {v.tituloVb}
                </h3>
                <p>
                  {"As fotos são liberadas depois da oficina, só para inscritas."}
                </p>
              </div>
            </>) : null}
            {v.abaCred ? (<>
              <div className="grid">
                <div className="card blu">
                  <h3>
                    {"Créditos"}
                  </h3>
                  <h2>
                    {v.credito}
                  </h2>
                  <p className="note">
                    {v.creditoNota}
                  </p>
                </div>
                <div className="card">
                  <h3>
                    {"Meus cupons"}
                  </h3>
                  <p>
                    {v.meusCupons}
                  </p>
                </div>
              </div>
            </>) : null}
            {v.abaDepo ? (<>
              {v.semPresenca ? (<>
                <div className="card blu">
                  <h3>
                    {"Depoimentos abrem depois da sua primeira oficina"}
                  </h3>
                  <p>
                    {"Só quem teve presença confirmada pode escrever."}
                  </p>
                </div>
              </>) : null}
              {v.depEditando ? (<>
                <div className="card" style={st("max-width:720px")}>
                  <h2>
                    {"Conte "}
                    <em>
                      {"como foi"}
                    </em>
                  </h2>
                  <div role="radiogroup" aria-label="Sobre qual oficina?" style={st("display:flex;flex-direction:column;gap:8px")}>
                    <strong>
                      {"Sobre qual oficina?"}
                    </strong>
                    <div className="depofis">
                      {(v.depOficinas ?? []).map((o: any, i0: number) => (<Fragment key={i0}>
                        <button className={`depofi ${o.cls}`} role="radio" aria-checked={o.marcada} onClick={o.escolher}>
                          <b>
                            {o.titulo}
                          </b>
                          <span>
                            {o.data}
                          </span>
                        </button>
                      </Fragment>))}
                    </div>
                    <span className="note">
                      {"Aparecem só as oficinas em que você se inscreveu, não desmarcou e teve presença confirmada na chamada pela equipe."}
                    </span>
                  </div>
                  <label>
                    {"Seu depoimento"}
                    <textarea maxLength={280} value={v.depTexto} onChange={v.digitaDep} placeholder="O que você levou desse encontro?" />
                  </label>
                  <span className="note">
                    {v.depConta}
                  </span>
                  <div className="row">
                    <button className="btn sm alt" onClick={v.fotoDep}>
                      {v.fotoDepTxt}
                    </button>
                  </div>
                  <label className="check">
                    <input type="checkbox" checked={v.depOk} onChange={v.autorizaDep} />
                    {"Autorizo publicar este texto, meu primeiro nome e a foto no site."}
                  </label>
                  <div className="row">
                    <button className="btn" onClick={v.enviarDep}>
                      {"Enviar para aprovação"}
                    </button>
                  </div>
                  <p>
                    <strong>
                      {v.depErro}
                    </strong>
                  </p>
                </div>
              </>) : null}
              {v.depEnviado ? (<>
                <div className="quote lil" style={st("max-width:720px")}>
                  <span className="tag">
                    {v.depSituacao}
                  </span>
                  <p className="note">
                    <strong>
                      {v.depSobre}
                    </strong>
                  </p>
                  <p className="q">
                    {v.depTexto}
                  </p>
                  <p>
                    {v.depExplica}
                  </p>
                  <div className="row">
                    <button className="btn sm alt" onClick={v.editarDep}>
                      {"Editar"}
                    </button>
                    <button className="btn sm alt" onClick={v.excluirDep}>
                      {"Excluir"}
                    </button>
                  </div>
                </div>
              </>) : null}
              {v.depNoAr ? (<>
                <div className="row">
                  <button className="btn" onClick={v.goDepo}>
                    {"Ver no site"}
                  </button>
                </div>
              </>) : null}
            </>) : null}
            {v.abaDados ? <MeusDados u={u} /> : null}
          </div>
          <aside style={st("display:flex;flex-direction:column;gap:16px")}>
            <div className="vao bro">
              <span style={st("font-weight:700;color:#E5A1E5")}>
                {"Contagem regressiva"}
              </span>
              <div style={st("font:700 62px/1 'Instrument Sans',sans-serif")}>
                {v.diasFaltam}
              </div>
              <p>
                {v.diasTxt}
              </p>
              <button className="btn lil" onClick={v.goOficina}>
                {"Ver a oficina"}
              </button>
            </div>
            <div className="vao" style={st("gap:0")}>
              <h3 style={st("font-size:19px;padding-bottom:8px")}>
                {"Meu "}
                <em>
                  {"resumo"}
                </em>
              </h3>
              <button className="resumo" onClick={v.irInsc}>
                {"Participações"}
                <b>
                  {v.nPart}
                </b>
              </button>
              <button className="resumo" onClick={v.irFotos}>
                {"Fotos em que estou"}
                <b>
                  {v.nFotos}
                </b>
              </button>
              <button className="resumo" onClick={v.irCred}>
                {"Créditos"}
                <b>
                  {v.credito}
                </b>
              </button>
            </div>
            <button className="btn sm alt" onClick={v.sair}>
              {"Sair da conta"}
            </button>
          </aside>
        </div>
      </div>
    </>
  );
}
