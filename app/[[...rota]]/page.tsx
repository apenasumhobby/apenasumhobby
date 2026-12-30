import { notFound, redirect } from 'next/navigation';
import { carregar } from '../_site/dados';
import Site from '../_site/Site';
import '../_site/proto.css';

const TELAS: Record<string, string> = { '': 'inicio', calendario: 'calendario', 'oficinas/vision-board': 'oficina', inscricao: 'inscricao', entrar: 'entrar', perfil: 'perfil', galeria: 'galeria', 'quem-somos': 'quem', depoimentos: 'depoimentos', assinaturas: 'assina', contato: 'contato', 'seja-parceiro': 'parceiro', privacidade: 'privacidade', cancelamento: 'cancelamento' };

export default async function Pagina({ params, searchParams }: { params: Promise<{ rota?: string[] }>; searchParams: Promise<Record<string, string>> }) {
  const { rota = [] } = await params;
  const q = await searchParams;
  // /inscricao/<turno> é o caminho antigo, ainda usado depois do login.
  if (rota[0] === 'inscricao' && rota[1]) redirect('/inscricao?turno=' + encodeURIComponent(rota[1]));
  const tela = TELAS[rota.join('/')];
  if (!tela) notFound();
  const dados = await carregar();
  if (tela === 'inscricao' && !dados.usuaria) redirect('/entrar?depois=' + encodeURIComponent(q.turno ? '/inscricao/' + q.turno : '/perfil'));
  if (tela === 'perfil' && !dados.usuaria) redirect('/entrar?depois=/perfil');
  if (tela === 'entrar' && dados.usuaria) redirect(dados.admin ? '/admin' : '/perfil');
  return <Site key={tela + JSON.stringify(q)} tela={tela} inicial={q} dados={dados} />;
}
