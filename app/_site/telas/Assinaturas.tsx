import { st } from '../st';
import type { V } from '../tipos';

export default function Assinaturas({ v }: { v: V }) {
  return (
    <>
      <div className="wrap" style={st("max-width:700px;text-align:center;align-items:center")}>
        <h1>
          {"Assinaturas"}
        </h1>
        <span className="tag" style={st("align-self:center")}>
          {"Em construção"}
        </span>
        <img className="ill" src="/img/209c0c0a93a939b29bec85c5604f2b4b.png" alt="Ilustração de mulher tricotando" />
        <p style={st("font-size:19px")}>
          {"Em breve, um jeito de ter hobby o ano todo."}
        </p>
      </div>
    </>
  );
}
