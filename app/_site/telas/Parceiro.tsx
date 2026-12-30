import { Fragment } from 'react';
import { st } from '../st';
import type { V } from '../tipos';

export default function Parceiro({ v }: { v: V }) {
  return (
    <>
      <div className="palcoout">
        <div className="wrap" style={st("gap:26px;padding-top:44px")}>
          <div className="row between" style={st("align-items:flex-end")}>
            <div style={st("display:flex;flex-direction:column;gap:12px")}>
              <span className="tag pis" style={st("align-self:flex-start")}>
                {"✳ Parceiros do clube"}
              </span>
              <h1>
                {"Seja "}
                <em>
                  {"parceiro"}
                </em>
              </h1>
              <p style={st("font-size:19px;max-width:560px")}>
                {"Este é o outdoor do Apenas um Hobby: o espaço onde quem caminha com a gente aparece grande."}
              </p>
            </div>
            <button className="btn lil" onClick={v.irForm}>
              {"Quero minha marca aqui"}
            </button>
          </div>
          <div className="outdoor" onMouseEnter={v.pausar} onMouseLeave={v.seguir}>
            <div className="lampadas" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <div className={`cartaz ${v.cartaz.cor}`}>
              <div className="cz-foto">
                <img className={v.cartaz.fit} src={v.cartaz.imagem} alt="" />
              </div>
              <div className="cz-logo">
                {v.cartaz.temLogo ? (<>
                  <img src={v.cartaz.logo} alt={`Logo de ${v.cartaz.nome}`} />
                </>) : null}
                {v.cartaz.semLogo ? (<>
                  {v.cartaz.nome}
                </>) : null}
              </div>
              <div className="cz-painel">
                <span className="selinho">
                  {v.cartaz.tipo}
                </span>
                <p className="cz-frase">
                  {v.cartaz.frase}
                </p>
                {v.cartaz.temLink ? (<>
                  <a className="conhecer" href={v.cartaz.link} target="_blank" rel="noopener">
                    {"Conhecer"}
                  </a>
                </>) : null}
                {v.cartaz.semLink ? (<>
                  <button className="conhecer apagado" onClick={v.cartaz.acao}>
                    {v.cartaz.botao}
                  </button>
                </>) : null}
              </div>
              {v.cartaz.temDestaque ? (<>
                <div className="cz-dest">
                  {"✳ "}{v.cartaz.destaque}
                </div>
              </>) : null}
            </div>
            <div className="row" style={st("justify-content:center")}>
              <button className="depseta" aria-label="Parceiro anterior" onClick={v.cartazAntes}>
                {"←"}
              </button>
              {(v.pontos ?? []).map((d: any, i0: number) => (<Fragment key={i0}>
                <button className={d.cls} aria-label={d.rotulo} onClick={d.go} />
              </Fragment>))}
              <button className="depseta" aria-label="Próximo parceiro" onClick={v.cartazDepois}>
                {"→"}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="rotfaixa">
        {"Quem caminha com a gente"}
      </div>
      <div className="faixa">
        <div className="trilho">
          <div className="metade">
            {(v.fita ?? []).map((p: any, i0: number) => (<Fragment key={i0}>
              <div className="marcaitem">
                {p.temLogo ? (<>
                  <img src={p.logo} alt={p.nome} />
                </>) : null}
                {p.semLogo ? (<>
                  {p.nome}
                </>) : null}
              </div>
              <span className="astro" aria-hidden="true">
                {"✳"}
              </span>
            </Fragment>))}
          </div>
          <div className="metade" aria-hidden="true">
            {(v.fita ?? []).map((p: any, i0: number) => (<Fragment key={i0}>
              <div className="marcaitem">
                {p.temLogo ? (<>
                  <img src={p.logo} alt={p.nome} />
                </>) : null}
                {p.semLogo ? (<>
                  {p.nome}
                </>) : null}
              </div>
              <span className="astro" aria-hidden="true">
                {"✳"}
              </span>
            </Fragment>))}
          </div>
        </div>
      </div>
      <div className="wrap" style={st("display:flex;flex-direction:column;gap:22px")}>
        <h2 id="vitrine">
          {"Vitrine "}
          <em>
            {"do clube"}
          </em>
        </h2>
        <p style={st("font-size:19px;max-width:640px")}>
          {"Cada parceiro ganha um cartão próprio, com o que faz e um mimo para quem é do clube."}
        </p>
        <div className="benef">
          {(v.vitrine ?? []).map((v: any, i0: number) => (<Fragment key={i0}>
            <article style={st("background:#fff")}>
              <div className={`vlogo ${v.cor}`}>
                {v.temLogo ? (<>
                  <img src={v.logo} alt={v.nome} style={st("max-width:90%;max-height:104px;object-fit:contain;background:#fff;border-radius:10px;padding:4px")} />
                </>) : null}
                {v.semLogo ? (<>
                  {v.nome}
                </>) : null}
              </div>
              <strong>
                {v.tipo}
              </strong>
              <p>
                {v.frase}
              </p>
              {v.temMimo ? (<>
                <div className="mimo">
                  {"Mimo para o clube"}
                  <b>
                    {v.mimo}
                  </b>
                </div>
              </>) : null}
              <button className="btn sm alt" onClick={v.acao}>
                {"Ver no outdoor"}
              </button>
            </article>
          </Fragment>))}
        </div>
        <p className="note">
          {"Parceiros, frases e mimos são exemplos. O mimo é opcional e combinado com cada empresa."}
        </p>
      </div>
      <div className="bro">
        <div className="wrap" style={st("gap:22px")}>
          <h2 style={st("color:#FBF6EC")}>
            {"O que é "}
            <em>
              {"ser parceiro"}
            </em>
          </h2>
          <p style={st("font-size:19px;max-width:700px")}>
            {"É apoiar um encontro criativo entre mulheres e fazer parte dele. A empresa entra com o que sabe fazer e aparece de um jeito natural, dentro da experiência."}
          </p>
          <div className="tipos">
            <span>
              {"Materiais"}
            </span>
            <span>
              {"Espaço"}
            </span>
            <span>
              {"Café"}
            </span>
            <span>
              {"Brindes"}
            </span>
            <span>
              {"Oficina para equipes"}
            </span>
          </div>
        </div>
      </div>
      <div className="wrap" style={st("display:flex;flex-direction:column;gap:22px")}>
        <h2>
          {"Por que "}
          <em>
            {"fazer parte"}
          </em>
        </h2>
        <div className="benef">
          <article className="lil">
            <b>
              {"1"}
            </b>
            <h3>
              {"Sua logo no site"}
            </h3>
            <p>
              {"A marca aparece nesta página, para quem visita e para quem é do clube."}
            </p>
          </article>
          <article className="blu">
            <b>
              {"2"}
            </b>
            <h3>
              {"Divulgação nas redes"}
            </h3>
            <p>
              {"A parceria é apresentada no Instagram do Apenas um Hobby."}
            </p>
          </article>
          <article className="pis">
            <b>
              {"3"}
            </b>
            <h3>
              {"Marca na mesa"}
            </h3>
            <p>
              {"Seus produtos, materiais ou brindes usados de verdade durante a oficina."}
            </p>
          </article>
          <article className="blu">
            <b>
              {"4"}
            </b>
            <h3>
              {"Público que combina"}
            </h3>
            <p>
              {"Contato próximo com mulheres de Manaus que valorizam tempo e criatividade."}
            </p>
          </article>
          <article className="pis">
            <b>
              {"5"}
            </b>
            <h3>
              {"Fotos da ação"}
            </h3>
            <p>
              {"Registros da oficina para a sua marca usar, respeitando quem autorizou a imagem."}
            </p>
          </article>
          <article className="lil">
            <b>
              {"6"}
            </b>
            <h3>
              {"Oficina para a equipe"}
            </h3>
            <p>
              {"Um encontro criativo pensado para o seu time."}
            </p>
          </article>
        </div>
        <p className="note">
          {"Benefícios sugeridos, para a equipe confirmar. Podem variar conforme o tipo de parceria."}
        </p>
      </div>
      <div className="pis" style={st("border-top:1.5px solid #3D2010")}>
        <div className="wrap">
          <div className="pform" id="form-parceiro">
            <div style={st("display:flex;flex-direction:column;gap:18px")}>
              <h2>
                {"Vamos "}
                <em>
                  {"conversar?"}
                </em>
              </h2>
              <p style={st("font-size:19px")}>
                {"Conte sobre a sua empresa. A equipe do Apenas um Hobby responde pelo contato que você deixar."}
              </p>
              <p>
                <strong>
                  {"1."}
                </strong>
                {" Você envia a proposta"}
                <br />
                <strong>
                  {"2."}
                </strong>
                {" A equipe entra em contato"}
                <br />
                <strong>
                  {"3."}
                </strong>
                {" Combinamos o formato e a data"}
              </p>
            </div>
            <div style={st("display:flex;flex-direction:column;gap:14px;color:#3D2010")}>
              {v.pEditando ? (<>
                <div className="card">
                  <label>
                    {"Nome da empresa"}
                    <input type="text" value={v.pEmpresa} onChange={v.digEmpresa} />
                  </label>
                  <label>
                    {"Seu nome"}
                    <input type="text" />
                  </label>
                  <label>
                    {"WhatsApp ou e-mail"}
                    <input type="text" value={v.pContato} onChange={v.digContato} />
                  </label>
                  <label>
                    {"Como quer participar"}
                    <select>
                      <option>
                        {"Apoio com materiais"}
                      </option>
                      <option>
                        {"Espaço para oficinas"}
                      </option>
                      <option>
                        {"Café ou alimentação"}
                      </option>
                      <option>
                        {"Brindes"}
                      </option>
                      <option>
                        {"Oficina para minha equipe"}
                      </option>
                      <option>
                        {"Outra ideia"}
                      </option>
                    </select>
                  </label>
                  <label>
                    {"Mensagem"}
                    <textarea rows={4} />
                  </label>
                  <div className="row">
                    <button className="btn" onClick={v.enviarProposta}>
                      {"Enviar proposta"}
                    </button>
                    <a href="https://wa.me/message/BALGJ4ROVDUTO1" target="_blank" rel="noopener" style={st("min-height:44px;display:inline-flex;align-items:center")}>
                      {"Prefiro falar no WhatsApp"}
                    </a>
                  </div>
                  {v.pErro ? (<>
                    <p role="alert">
                      <strong>
                        {"Preencha o nome da empresa e um contato."}
                      </strong>
                    </p>
                  </>) : null}
                </div>
              </>) : null}
              {v.pEnviado ? (<>
                <div className="card blu">
                  <h2>
                    {"Proposta "}
                    <em>
                      {"enviada"}
                    </em>
                  </h2>
                  <p>
                    {"Obrigada, "}{v.pEmpresa}{". A equipe entra em contato. (Envio simulado no protótipo.)"}
                  </p>
                </div>
              </>) : null}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
