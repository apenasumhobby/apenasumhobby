export const reais = (centavos: number) => (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const dia = (iso: string) => new Date(iso + 'T12:00:00Z').toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const hora = (t: string) => t.slice(0, 5).replace(':00', 'h').replace(':', 'h');
export const WHATSAPP = 'https://wa.me/message/BALGJ4ROVDUTO1';
export const INSTAGRAM = 'https://www.instagram.com/apenasumhobby.am/';
export const PIX = 'apenasumhobby.am@gmail.com';
const ERROS: Record<string, string> = {
  idade_minima: 'É preciso ter 18 anos ou mais.',
  sem_presenca: 'Só quem teve presença confirmada na oficina pode enviar depoimento.',
  cupom_invalido: 'Esse cupom não é válido para você.',
  cupom_ja_usado: 'Você já usou esse cupom.',
  cupom_esgotado: 'Esse cupom atingiu o limite de usos.',
  turno_lotado: 'As vagas deste turno acabaram. Se você já pagou, fale com a gente no WhatsApp.',
  turno_indisponivel: 'Este turno não está disponível.',
  ja_inscrita: 'Você já tem inscrição nesta oficina. Veja em "Minha área".',
  sem_comprovante: 'Anexe o comprovante do pagamento.',
  metodo_invalido: 'Escolha Pix ou cartão.',
  em_analise: 'Sua inscrição ainda está em análise. Para cancelar agora, fale com a gente no WhatsApp.',
  ja_aconteceu: 'Essa oficina já começou.',
  'Error sending': 'Não conseguimos enviar o e-mail de confirmação. Avise a equipe pelo WhatsApp.',
  'rate limit': 'Muitas tentativas. Espere alguns minutos e tente de novo.',
  'Invalid login credentials': 'E-mail ou senha incorretos.',
  'Email not confirmed': 'Confirme seu e-mail pelo link que enviamos.',
};
export const erro = (m?: string) => Object.entries(ERROS).find(([k]) => m?.includes(k))?.[1] ?? 'Não deu certo. Tente de novo em instantes.';
