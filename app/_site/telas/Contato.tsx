import { st } from '../st';
import type { V } from '../tipos';

export default function Contato({ v }: { v: V }) {
  return (
    <>
      <div className="wrap">
        <h1>
          {"Fala "}
          <em>
            {"com a gente"}
          </em>
        </h1>
        <div className="grid">
          <div className="card pis">
            <h3>
              {"WhatsApp"}
            </h3>
            <p>
              {"Acsa Leão · (92) 99491-5013"}
            </p>
            <a className="btn" style={st("color:#FBF6EC;text-decoration:none;text-align:center")} href="https://wa.me/message/BALGJ4ROVDUTO1" target="_blank" rel="noopener">
              {"Conversar"}
            </a>
          </div>
          <div className="card blu">
            <h3>
              {"E-mail"}
            </h3>
            <p style={st("overflow-wrap:anywhere")}>
              {"apenasumhobby.am@gmail.com"}
            </p>
          </div>
          <div className="card lil">
            <h3>
              {"Instagram"}
            </h3>
            <p>
              <a href="https://www.instagram.com/apenasumhobby.am/" target="_blank" rel="noopener">
                {"@apenasumhobby.am"}
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
