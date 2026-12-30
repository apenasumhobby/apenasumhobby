import { st } from '../st';
import type { V } from '../tipos';

export default function Rodape({ v }: { v: V }) {
  return (
    <>
      <footer className="bro rodape" style={st("padding:64px 22px 28px;border-top:6px solid #E5A1E5")}>
        <div style={st("max-width:1160px;margin:0 auto;display:flex;flex-direction:column;gap:40px")}>
          <div className="cols">
            <div style={st("display:flex;flex-direction:column;gap:14px;align-items:flex-start")}>
              <img src="/img/cf79a909eae7d05d0d4336052bf414ea.png" alt="apenas um hobby" style={st("width:170px")} />
              <p>
                {"Oficinas criativas para mulheres em Manaus."}
              </p>
            </div>
            <div>
              <h4>
                {"Navegar"}
              </h4>
              <button className="lk" onClick={v.goInicio}>
                {"Início"}
              </button>
              <button className="lk" onClick={v.goCalendario}>
                {"Calendário"}
              </button>
              <button className="lk" onClick={v.goGaleria}>
                {"Galeria"}
              </button>
              <button className="lk" onClick={v.goDepo}>
                {"Depoimentos"}
              </button>
              <button className="lk" onClick={v.goQuem}>
                {"Quem somos"}
              </button>
              <button className="lk" onClick={v.goAssina}>
                {"Assinaturas"}
              </button>
              <button className="lk" onClick={v.goParceiro}>
                {"Seja parceiro"}
              </button>
            </div>
            <div>
              <h4>
                {"Atendimento"}
              </h4>
              <a className="lk" href="https://wa.me/message/BALGJ4ROVDUTO1" target="_blank" rel="noopener">
                {"(92) 99491-5013"}
              </a>
              <a className="lk" style={st("overflow-wrap:anywhere")} href="mailto:apenasumhobby.am@gmail.com">
                {"apenasumhobby.am@gmail.com"}
              </a>
              <button className="lk" onClick={v.goContato}>
                {"Contato"}
              </button>
              <p style={st("line-height:36px")}>
                {"Manaus, Amazonas"}
              </p>
            </div>
            <div>
              <h4>
                {"Redes sociais"}
              </h4>
              <div style={st("display:flex;flex-direction:column;gap:10px;align-items:flex-start")}>
                <a className="pill" href="https://www.instagram.com/apenasumhobby.am/" target="_blank" rel="noopener">
                  {"Instagram"}
                </a>
                <a className="pill" href="https://wa.me/message/BALGJ4ROVDUTO1" target="_blank" rel="noopener">
                  {"WhatsApp"}
                </a>
              </div>
            </div>
          </div>
          <div className="row between" style={st("border-top:1px solid rgba(251,246,236,.25);padding-top:20px;font-size:13px")}>
            <span>
              {"© 2026 Apenas um Hobby"}
            </span>
            <span className="row">
              <button className="lk" onClick={v.goPrivacidade}>
                {"Política de privacidade"}
              </button>
              <button className="lk" onClick={v.goCancelamento}>
                {"Política de cancelamento"}
              </button>
            </span>
          </div>
        </div>
      </footer>
      <a className="zap" href="https://wa.me/message/BALGJ4ROVDUTO1" target="_blank" rel="noopener" aria-label="Falar com o Apenas um Hobby no WhatsApp" style={{ position: 'fixed', right: 18, bottom: 18, zIndex: 20, display: 'flex', alignItems: 'center', gap: 10, minHeight: 56, padding: '0 20px', borderRadius: 999, background: '#1F7A4D', color: '#fff', border: '2px solid #fff', boxShadow: '0 8px 22px rgba(0,0,0,.3)', textDecoration: 'none', font: "700 15px 'Instrument Sans Variable',sans-serif" }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.7-5A8.5 8.5 0 1 1 21 11.5z" /></svg>
        <span className="zap-txt">WhatsApp</span>
      </a>
    </>
  );
}
