import { st } from '../st';
import type { V } from '../tipos';

export default function Cancelamento({ v }: { v: V }) {
  return (
    <>
      <div className="wrap" style={st("max-width:760px")}>
        <h1>
          {"Política de "}
          <em>
            {"cancelamento"}
          </em>
        </h1>
        <div className="card pis">
          <strong>
            {"Texto provisório, para aprovação."}
          </strong>
          <p>
            {"Ainda não vale como regra. Itens marcados com [a confirmar] dependem da equipe."}
          </p>
        </div>
        <h3 style={st("margin-top:14px")}>
          {"Desistência depois da compra"}
        </h3>
        <p>
          {"Quem se inscreve pelo site pode desistir em até 7 dias depois da compra e receber de volta o valor pago, conforme o art. 49 do Código de Defesa do Consumidor. [a confirmar: como fica a compra feita a poucos dias da oficina]"}
        </p>
        <h3 style={st("margin-top:14px")}>
          {"Cancelamento por parte da participante"}
        </h3>
        <p>
          {"Passado esse prazo, o valor pago vira crédito, conforme a antecedência:"}
        </p>
        <p>
          <strong>
            {"7 dias ou mais antes da oficina:"}
          </strong>
          {" crédito de 100%."}
        </p>
        <p>
          <strong>
            {"Menos de 7 dias e pelo menos 72 horas antes:"}
          </strong>
          {" crédito de 50%."}
        </p>
        <p>
          <strong>
            {"Menos de 72 horas ou falta:"}
          </strong>
          {" sem crédito. O kit da oficina pode ser retirado. [a confirmar: prazo e local de retirada]"}
        </p>
        <h3 style={st("margin-top:14px")}>
          {"Uso do crédito"}
        </h3>
        <p>
          {"O crédito vale por 3 meses, para inscrição em outra oficina. [a confirmar]"}
        </p>
        <h3 style={st("margin-top:14px")}>
          {"Se a oficina for cancelada ou remarcada"}
        </h3>
        <p>
          {"Se o Apenas um Hobby cancelar ou mudar a data, a participante escolhe entre a devolução integral e o crédito. [a confirmar]"}
        </p>
        <h3 style={st("margin-top:14px")}>
          {"Como pedir"}
        </h3>
        <p>
          {"Pelo perfil, em \"Inscrições\", ou pelo WhatsApp (92) 99491-5013."}
        </p>
      </div>
    </>
  );
}
