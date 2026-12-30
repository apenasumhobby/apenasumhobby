import { st } from '../st';
import type { V } from '../tipos';

export default function Privacidade({ v }: { v: V }) {
  return (
    <>
      <div className="wrap" style={st("max-width:760px")}>
        <h1>
          {"Política de "}
          <em>
            {"privacidade"}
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
          {"Quem cuida dos seus dados"}
        </h3>
        <p>
          {"O Apenas um Hobby, em Manaus. Contato: apenasumhobby.am@gmail.com. [a confirmar: razão social e CNPJ ou nome da pessoa responsável]"}
        </p>
        <h3 style={st("margin-top:14px")}>
          {"O que guardamos"}
        </h3>
        <p>
          {"Dados de cadastro (nome, e-mail e WhatsApp), inscrições, presença, selos, créditos e cupons, comprovantes de pagamento, e o que você decidir enviar: depoimentos, sua foto e propostas de parceria."}
        </p>
        <h3 style={st("margin-top:14px")}>
          {"Para que usamos"}
        </h3>
        <p>
          {"Fazer a sua inscrição, conferir o pagamento, organizar a lista de presença, falar com você sobre as oficinas e cumprir obrigações legais."}
        </p>
        <h3 style={st("margin-top:14px")}>
          {"Fotos e depoimentos"}
        </h3>
        <p>
          {"Só publicamos com a sua autorização, que pode ser retirada a qualquer momento. Não usamos reconhecimento facial."}
        </p>
        <h3 style={st("margin-top:14px")}>
          {"Quem já vai"}
        </h3>
        <p>
          {"Seu primeiro nome e foto só aparecem para outras participantes logadas se você marcar essa opção. Ela vem desmarcada e pode ser desligada em \"Meus dados\"."}
        </p>
        <h3 style={st("margin-top:14px")}>
          {"Com quem compartilhamos"}
        </h3>
        <p>
          {"Com os serviços necessários para o site funcionar (hospedagem, banco de dados) e para o pagamento por cartão (InfinitePay). Alguns podem guardar dados fora do Brasil. Não vendemos dados."}
        </p>
        <h3 style={st("margin-top:14px")}>
          {"Por quanto tempo"}
        </h3>
        <p>
          {"Enquanto a conta existir ou enquanto a lei exigir. [a confirmar: prazo para comprovantes e contas paradas]"}
        </p>
        <h3 style={st("margin-top:14px")}>
          {"Seus direitos"}
        </h3>
        <p>
          {"Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir para confirmar, ver, corrigir ou apagar seus dados, saber com quem foram compartilhados e retirar uma autorização. Basta escrever para o e-mail acima."}
        </p>
        <h3 style={st("margin-top:14px")}>
          {"Idade"}
        </h3>
        <p>
          {"O site é para pessoas a partir de 18 anos."}
        </p>
      </div>
    </>
  );
}
