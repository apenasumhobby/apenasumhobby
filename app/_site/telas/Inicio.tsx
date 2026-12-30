import { Fragment } from 'react';
import { st } from '../st';
import type { V } from '../tipos';

export default function Inicio({ v }: { v: V }) {
  return (
    <>
      <div className="hero">
        <span className="brilho" style={st("left:4%;top:7%;font-size:34px")} aria-hidden="true">
          {"✳"}
        </span>
        <span className="brilho" style={st("left:45%;bottom:9%;font-size:46px;animation-delay:1.3s")} aria-hidden="true">
          {"✳"}
        </span>
        <span className="brilho" style={st("right:3%;top:5%;font-size:28px;animation-delay:2.4s")} aria-hidden="true">
          {"✳"}
        </span>
        <div className="wrap">
          <div className="heroin">
            <div style={st("display:flex;flex-direction:column;gap:26px;align-items:flex-start")}>
              <span className="tag">
                {"✳ Oficinas criativas em Manaus"}
              </span>
              <h1>
                {"Um tempo"}
                <br />
                <span className="risco">
                  {"só seu."}
                  <svg viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M4 12 C70 3 150 3 210 8 S280 12 296 5" />
                  </svg>
                </span>
                <br />
                <em>
                  {"É apenas um hobby."}
                </em>
              </h1>
              <p style={st("font-size:20px;max-width:440px")}>
                {"Venha recortar, colar, conversar e tomar um café com outras mulheres. Ninguém precisa saber fazer."}
              </p>
              <div className="row">
                <button className="btn" onClick={v.goOficina}>
                  {"Ver próxima oficina"}
                </button>
                <button className="btn alt" onClick={v.goCalendario}>
                  {"Ver calendário"}
                </button>
              </div>
              <div className="turma">
                <div className="caras" aria-hidden="true">
                  <span>
                    <img src="/img/36f5071cc89ec18c7b75539d967b2cfd.png" alt="" />
                  </span>
                  <span>
                    <img src="/img/209c0c0a93a939b29bec85c5604f2b4b.png" alt="" />
                  </span>
                  <span>
                    <img src="/img/86a988a69376a2f44a61eaa63cc0a615.png" alt="" />
                  </span>
                </div>
                <p>
                  {v.jaVao}{" vagas já preenchidas no Vision Board"}
                </p>
              </div>
            </div>
            <div className="mural">
              <figure className="moldfoto m1">
                <div className="dentro">
                  <img className="f" style={st("object-fit:cover")} src="/img/81a51222a838d183270b1dc346010b6f.jpg" alt="Logo do Apenas um Hobby sobre estampa colorida" />
                </div>
              </figure>
              <figure className="moldfoto m2">
                <div className="dentro">
                  <img className="f" style={st("object-fit:cover")} src="/img/03134dbdd5809f5b78f1a97f4086268e.jpg" alt="Mãos montando uma colagem em uma oficina" />
                </div>
                <span className="fita" />
                <figcaption>
                  {"mão na massa"}
                </figcaption>
              </figure>
              <figure className="moldfoto m3">
                <div className="dentro">
                  <img className="f" style={st("object-fit:cover")} src="/img/93a7d54a631a4701dfa1e131a2ced102.jpg" alt="Participantes fazendo bijuterias em uma oficina" />
                </div>
                <span className="fita" />
                <figcaption>
                  {"café e conversa"}
                </figcaption>
              </figure>
              <img className="seal" src="/img/2d0332d3bcfa2a282bea14213c3c24c1.png" alt="Selo apenas um hobby" />
              <button className="bilhetinho" onClick={v.goOficina}>
                {"Próximo encontro"}
                <b>
                  {`${v.diaNum} de ${v.diaMes}`}
                </b>
                {v.totalLivres}{" vagas restantes"}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="pis" style={st("border-top:2px solid #3D2010;border-bottom:2px solid #3D2010;overflow:hidden")} aria-hidden="true">
        <div className="ticker">
          <span>
            {"colagem ✳ conversa ✳ café ✳ calma ✳ amigas novas ✳ colagem ✳ conversa ✳ café ✳ calma ✳ amigas novas ✳"}
          </span>
          <span>
            {"colagem ✳ conversa ✳ café ✳ calma ✳ amigas novas ✳ colagem ✳ conversa ✳ café ✳ calma ✳ amigas novas ✳"}
          </span>
        </div>
      </div>
      <div className="wrap">
        <div className="row between">
          <h2>
            {"A próxima "}
            <em>
              {"oficina"}
            </em>
          </h2>
        </div>
        <div className="proxwrap">
          <div className="proxrol">
            {(v.proximas ?? []).map((o: any, i0: number) => (<Fragment key={i0}>
              <article className="prox">
                <div className="prox-img">
                  <img className={o.fit} src={o.img} alt={o.alt} />
                  <svg viewBox="0 0 1000 90" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M560 90 C680 40 820 66 1000 6 V90 Z" fill="#B2D1ED" />
                    <path d="M0 28 C150 -6 300 58 520 62 S860 52 1000 66 V90 H0 Z" fill="#FBF6EC" />
                  </svg>
                </div>
                <div className="prox-corpo">
                  <div className="prox-info">
                    <span className="tag">
                      {o.selo}
                    </span>
                    <h3 className="prox-nome">
                      {o.nome}{" "}
                      <em>
                        {o.ano}
                      </em>
                    </h3>
                    <p>
                      {o.desc}
                    </p>
                    <div className="prox-turnos">
                      {(o.turnos ?? []).map((t: any, i1: number) => (<Fragment key={i1}>
                        <div className="prox-turno">
                          <span className={`prox-ico ${t.cor}`}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                              <rect x="3" y="5" width="18" height="16" rx="3" />
                              <path d="M3 10h18M8 3v4M16 3v4" />
                            </svg>
                          </span>
                          <div>
                            <strong>
                              {t.titulo}
                            </strong>
                            <span>
                              {t.vagas}
                            </span>
                            <div className="bar">
                              <div style={st(t.bar)} />
                            </div>
                          </div>
                        </div>
                      </Fragment>))}
                    </div>
                  </div>
                  <div className="prox-preco">
                    <strong>
                      {o.preco}
                    </strong>
                    <span>
                      {o.precoNota}
                    </span>
                    <button className="btn" onClick={o.abrir}>
                      {o.botao}
                    </button>
                  </div>
                </div>
              </article>
            </Fragment>))}
          </div>
          <div className="row" style={st("justify-content:center")}>
            <button className="depseta" aria-label="Oficina anterior" onClick={v.proxVoltar}>
              {"←"}
            </button>
            <span className="note">
              {v.proxTotal}
            </span>
            <button className="depseta" aria-label="Próxima oficina da lista" onClick={v.proxAvancar}>
              {"→"}
            </button>
          </div>
          <div className="row" style={st("justify-content:center")}>
            <button className="btn lil" onClick={v.goCalendario}>
              {"Ver calendário"}
            </button>
          </div>
        </div>
      </div>
      <div className="" aria-hidden="true">
        <svg className="wave" viewBox="0 0 1200 46" preserveAspectRatio="none">
          <path d="M0 24 Q75 0 150 24 T300 24 T450 24 T600 24 T750 24 T900 24 T1050 24 T1200 24 V46 H0 Z" fill="#3D2010" />
        </svg>
      </div>
      <div className="bro">
        <div className="wrap">
          <h2>
            {"Como é um "}
            <em>
              {"encontro"}
            </em>
          </h2>
          <div className="grid">
            <div className="card cre" style={st("box-shadow:6px 6px 0 #E5A1E5")}>
              <img className="ill" style={st("height:200px;object-fit:contain")} src="/img/6dc64826e5f0ebef47450678637d20d8.png" alt="" />
              <h3>
                {"Mão na massa"}
              </h3>
              <p>
                {"Kits individuais e de uso coletivo já inclusos na inscrição."}
              </p>
            </div>
            <div className="card cre" style={st("box-shadow:6px 6px 0 #EFE77D")}>
              <img className="ill" style={st("height:200px;object-fit:contain")} src="/img/86a988a69376a2f44a61eaa63cc0a615.png" alt="" />
              <h3>
                {"Pausa para o café"}
              </h3>
              <p>
                {"Voucher de alimentação e conversa sem pressa."}
              </p>
            </div>
            <div className="card cre" style={st("box-shadow:6px 6px 0 #B2D1ED")}>
              <img className="ill" style={st("height:200px;object-fit:contain")} src="/img/36f5071cc89ec18c7b75539d967b2cfd.png" alt="" />
              <h3>
                {"Um tempo para você, com você"}
              </h3>
              <p>
                {"Uma pausa na rotina para criar no seu ritmo, sem cobrança de ficar perfeito."}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="quad">
        <div className="wrap" style={st("padding-bottom:0")}>
          <h2>
            {"Três passos "}
            <em>
              {"e pronto"}
            </em>
          </h2>
          <div className="grid">
            <div className="card pis">
              <span className="num">
                {"1"}
              </span>
              <h3>
                {"Escolha uma oficina"}
              </h3>
              <p>
                {"Há para todos os gostos, de manhã e de tarde."}
              </p>
            </div>
            <div className="card blu">
              <span className="num">
                {"2"}
              </span>
              <h3>
                {"Pague do seu jeito"}
              </h3>
              <p>
                {"Pix ou cartão. Cupom entra aqui."}
              </p>
            </div>
            <div className="card lil">
              <span className="num">
                {"3"}
              </span>
              <h3>
                {"Venha e aproveite"}
              </h3>
              <p>
                {"Cada presença vale um emblema no seu perfil."}
              </p>
            </div>
          </div>
        </div>
        <div className="wrap">
          <h2>
            {"Momentos "}
            <em>
              {"do clube"}
            </em>
          </h2>
          <div className="painel previa">
            {(v.previa ?? []).map((f: any, i0: number) => (<Fragment key={i0}>
              <button className={`peca ${f.mold} ${f.giro}`} onClick={f.abrir} aria-label={`Ampliar foto: ${f.leg}`}>
                <span className={`area ${f.cor} ${f.asp}`}>
                  <img src={f.src} alt="" />
                </span>
                <span className="lbl">
                  <b>
                    {f.leg}
                  </b>
                  <i>
                    {f.oficina}
                  </i>
                </span>
              </button>
            </Fragment>))}
          </div>
          <div className="row" style={st("justify-content:center")}>
            <button className="btn" onClick={v.goGaleria}>
              {"Ver galeria completa"}
            </button>
          </div>
        </div>
      </div>
      <div className="pis" style={st("border-top:2px solid #3D2010")}>
        <div className="wrap depwrap">
          <div className="row between">
            <h2>
              {"Quem veio, "}
              <em>
                {"conta"}
              </em>
            </h2>
            <div className="row">
              <button className="depseta" aria-label="Depoimentos anteriores" onClick={v.depVoltar}>
                {"←"}
              </button>
              <button className="depseta" aria-label="Próximos depoimentos" onClick={v.depAvancar}>
                {"→"}
              </button>
              <button className="btn alt" onClick={v.goDepo}>
                {"Ver todos"}
              </button>
            </div>
          </div>
          <div className="deprol" tabIndex={0} role="region" aria-label="Depoimentos, role para o lado">
            {(v.destaques ?? []).map((q: any, i0: number) => (<Fragment key={i0}>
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
        </div>
      </div>
      <div style={st("background:url(/img/9c97d477ddeb5e3d7dbcb32d800fc57f.jpg) center/480px;padding:56px 22px;border-top:2px solid #3D2010;border-bottom:2px solid #3D2010")}>
        <div className="card" style={st("max-width:680px;margin:0 auto;text-align:center;align-items:center")}>
          <h2>
            {"Entre para o "}
            <em>
              {"clube"}
            </em>
          </h2>
          <p>
            {"Quem cria conta acompanha inscrições, junta emblemas, revê as fotos das oficinas e recebe convites antes de todo mundo."}
          </p>
          <button className="btn" onClick={v.goEntrar}>
            {"Criar minha conta"}
          </button>
        </div>
      </div>
      <div className="wrap">
        <div className="faq">
          <div className="faqlado">
            <h2>
              {"Dúvidas "}
              <em>
                {"comuns"}
              </em>
            </h2>
            <p>
              {"O que costumam perguntar antes de vir pela primeira vez."}
            </p>
            <div className="faqarte">
              <img src="/img/441e8c07d1e944cf8b9188e50bb6ee25.png" alt="Ilustração de uma mulher recortando fotos, com um café ao lado" />
            </div>
            <p>
              {"Não achou a sua? A gente responde pelo WhatsApp."}
            </p>
            <a className="btn" style={st("color:#FBF6EC;text-decoration:none;align-self:flex-start;display:inline-flex;align-items:center")} href="https://wa.me/message/BALGJ4ROVDUTO1" target="_blank" rel="noopener">
              {"Perguntar no WhatsApp"}
            </a>
          </div>
          <div className="faqlista">
            <div className="faqgrupo">
              <h3 className="tag lil">
                {"Antes de ir"}
              </h3>
              <details>
                <summary>
                  <span className="n">
                    {"1"}
                  </span>
                  {"Preciso saber fazer alguma coisa?"}
                </summary>
                <p>
                  {"Não. Ninguém precisa saber fazer: a ideia é experimentar, no seu ritmo, e aprender ali mesmo."}
                </p>
              </details>
              <details>
                <summary>
                  <span className="n">
                    {"2"}
                  </span>
                  {"Posso ir sozinha?"}
                </summary>
                <p>
                  {"Pode, sim. É um bom jeito de conhecer outras mulheres e sair com companhia nova."}
                </p>
              </details>
              <details>
                <summary>
                  <span className="n">
                    {"3"}
                  </span>
                  {"Quem pode participar?"}
                </summary>
                <p>
                  {"Mulheres a partir de 18 anos."}
                </p>
              </details>
              <details>
                <summary>
                  <span className="n">
                    {"4"}
                  </span>
                  {"Onde e que horas acontece?"}
                </summary>
                <p>
                  {"O Vision Board é no sábado, 09/01/2027, no Luzeiros Cultura e Arte: Av. Eduardo Ribeiro, 654, 6º andar, em Manaus. Há dois turnos, das 9h às 12h e das 14h às 17h, com 15 vagas cada."}
                </p>
              </details>
              <details>
                <summary>
                  <span className="n">
                    {"5"}
                  </span>
                  {"Preciso levar algum material?"}
                </summary>
                <p>
                  {"No Vision Board, não: os materiais estão inclusos, além do momento com psicóloga e de um voucher de R$ 30 para alimentação. Cada oficina informa o que inclui."}
                </p>
              </details>
            </div>
            <div className="faqgrupo">
              <h3 className="tag pis">
                {"Inscrição e pagamento"}
              </h3>
              <details>
                <summary>
                  <span className="n">
                    {"6"}
                  </span>
                  {"Como faço minha inscrição?"}
                </summary>
                <p>
                  {"Abra a oficina, escolha o turno, entre na sua conta (ou crie uma) e faça o pagamento. Ver o calendário e as vagas não exige login."}
                </p>
              </details>
              <details>
                <summary>
                  <span className="n">
                    {"7"}
                  </span>
                  {"Quanto custa e como pago?"}
                </summary>
                <p>
                  {"R$ 130 na primeira vez e R$ 110 para quem já participou. Pague por Pix ou cartão e envie o comprovante pelo site. A vaga é confirmada depois que a equipe confere."}
                </p>
              </details>
              <details>
                <summary>
                  <span className="n">
                    {"8"}
                  </span>
                  {"Já tinha reservado antes do site. E agora?"}
                </summary>
                <p>
                  {"Faça a inscrição de novo pelo site e use o cupom que a equipe enviar na parte do pagamento. Não precisa anexar comprovante, e a confirmação é na hora."}
                </p>
              </details>
              <details>
                <summary>
                  <span className="n">
                    {"9"}
                  </span>
                  {"Tenho um cupom. Como uso?"}
                </summary>
                <p>
                  {"Digite o código na etapa de pagamento. Se o desconto for de 100%, a inscrição é confirmada na hora."}
                </p>
              </details>
            </div>
            <div className="faqgrupo">
              <h3 className="tag blu">
                {"Cancelamento e fotos"}
              </h3>
              <details>
                <summary>
                  <span className="n">
                    {"10"}
                  </span>
                  {"E se eu precisar cancelar?"}
                </summary>
                <p>
                  {"Com 7 dias ou mais de antecedência, você recebe 100% em crédito. Entre 7 dias e 72 horas, 50%. Depois disso, ou em caso de falta, não há crédito, mas você pode retirar o kit. O crédito vale por 3 meses."}
                </p>
              </details>
              <details>
                <summary>
                  <span className="n">
                    {"11"}
                  </span>
                  {"Vou receber as fotos?"}
                </summary>
                <p>
                  {"Depois da oficina, a equipe envia o link das fotos para quem participou. Algumas também aparecem na galeria do site."}
                </p>
              </details>
            </div>
          </div>
        </div>
      </div>
      <div className="lil" style={st("border-top:2px solid #3D2010")}>
        <div className="wrap">
          <div className="row between" style={st("gap:28px")}>
            <div style={st("flex:1 1 420px;display:flex;flex-direction:column;gap:14px")}>
              <h2>
                {"Seja "}
                <em>
                  {"parceiro"}
                </em>
              </h2>
              <p style={st("max-width:560px")}>
                {"Sua empresa combina com um tempo criativo entre mulheres? Vamos conversar sobre apoio com materiais, espaço, café, brindes ou uma oficina para a sua equipe."}
              </p>
            </div>
            <button className="btn" onClick={v.goParceiro}>
              {"Quero ser parceiro"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
