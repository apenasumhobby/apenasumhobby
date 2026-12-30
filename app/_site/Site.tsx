/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
// Lógica das telas, trazida do protótipo aprovado; os dados de exemplo da conta deram lugar aos reais.
import { createBrowserClient } from '@supabase/ssr';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { sair } from '../entrar/acoes';
import { cancelar, enviarDepoimento, enviarProposta, excluirDepoimento, salvarPerfil } from './acoes';
import { arte } from './arte';
import type { Dados } from './dados';
import Entrar from './Entrar';
import Inscricao from './Inscricao';
import Assinaturas from './telas/Assinaturas';
import Cabecalho from './telas/Cabecalho';
import Calendario from './telas/Calendario';
import Cancelamento from './telas/Cancelamento';
import ClubeInicio from './telas/Clube_';
import Visor from './telas/Visor';
import Contato from './telas/Contato';
import Depoimentos from './telas/Depoimentos';
import Galeria from './telas/Galeria';
import Inicio from './telas/Inicio';
import Oficina from './telas/Oficina';
import Parceiro from './telas/Parceiro';
import Perfil from './telas/Perfil';
import Privacidade from './telas/Privacidade';
import Quem from './telas/Quem';
import Rodape from './telas/Rodape';

export const ROTAS: Record<string, string> = { inicio: '/', calendario: '/calendario', oficina: '/oficinas/vision-board', inscricao: '/inscricao', entrar: '/entrar', perfil: '/perfil', galeria: '/galeria', quem: '/quem-somos', depoimentos: '/depoimentos', assina: '/assinaturas', contato: '/contato', parceiro: '/seja-parceiro', privacidade: '/privacidade', cancelamento: '/cancelamento' };

const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const NOMES_MES = MESES.map((m) => m[0].toUpperCase() + m.slice(1));
const DIAS_SEMANA = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const meioDia = (d: string) => new Date(d + 'T12:00:00');
const curta = (d: string) => `${+d.slice(8)} ${MESES[+d.slice(5, 7) - 1].slice(0, 3)} ${d.slice(0, 4)}`;
const ddmm = (d: string) => d.slice(8) + '/' + d.slice(5, 7);
const hora = (t: string) => t.slice(0, 5).replace(':00', 'h').replace(':', 'h');
const COR_ARTE: Record<string, [string, string]> = { Bordado: ['blu', '6dc64826e5f0ebef47450678637d20d8'], Colagem: ['pis', 'b4023b6435b3975e9a4d1f28fd7bb5a8'], Fotografia: ['lil', 'cdbc39c96278367da9296436c547077d'] };
const corArte = (titulo: string) => COR_ARTE[titulo] ?? ['pis', 'b4023b6435b3975e9a4d1f28fd7bb5a8'];

export default function Site({ tela, inicial: q, dados }: { tela: string; inicial: Record<string, string>; dados: Dados }) {
  const router = useRouter();
  const [s, setS] = useState<any>({
    aba: q.aba || 'insc', turno: +(q.turno || 0), modo: q.modo || 'mes', mes: q.mes !== undefined ? +q.mes : +(dados.oficinas[0]?.data.slice(5, 7) ?? dados.hoje.slice(5, 7)) - 1,
    fOfi: q.fOfi || 'todas', fDe: '', fAte: '', menuAberto: false, confirmando: false, convite: !!dados.usuaria?.avisar, envelope: false,
    depTexto: dados.meuDep?.texto ?? '', depOfi: dados.meuDep?.inscricao_id ?? '', depOk: false, depFoto: !!dados.meuDep?.com_foto, depErro: '', depEditar: false,
    pEmpresa: '', pContato: '', pStatus: '', aberta: false, fi: 0, lista: 'todas', slide: 0, pSlide: 0, pausa: false, zoomOn: false, amei: {}, eu: {}, pedidos: {}, moldura: false, baixou: false, aviso: '',
  });
  const mudar = (o: any) => setS((a: any) => ({ ...a, ...o }));
  const set = (o: any) => () => mudar(o);
  const x0 = useRef(0);
  const screen = tela;
  const u = dados.usuaria;
  const membro = !!u;

  useEffect(() => {
    const giro = setInterval(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      setS((a: any) => (a.pausa ? a : screen === 'parceiro' ? { ...a, pSlide: a.pSlide + 1 } : screen === 'inicio' && membro ? { ...a, slide: (a.slide + 1) % 3 } : a));
    }, 5000);
    return () => clearInterval(giro);
  }, [screen, membro]);

  const go = (destino: string, extra?: Record<string, any>) => () => {
    const busca = new URLSearchParams(Object.entries(extra ?? {}).map(([k, v]) => [k, String(v)])).toString();
    mudar({ menuAberto: false, aberta: false, confirmando: false, pausa: false, ...(destino === screen ? extra : {}) });
    router.push(ROTAS[destino] + (busca ? '?' + busca : ''));
    window.scrollTo(0, 0);
  };

  // ---------- oficina em destaque e minha situação ----------
  const vb = dados.oficinas[0];
  const turnosVb = (vb?.turnos ?? []).map((t) => ({ ...t, livres: Math.max(t.vagas - t.ocupadas, 0), periodo: t.inicio < '12' ? 'Manhã' : 'Tarde', horario: `${hora(t.inicio)} às ${hora(t.fim)}` }));
  const totalLivres = turnosVb.reduce((n, t) => n + t.livres, 0);
  const capacidade = turnosVb.reduce((n, t) => n + t.vagas, 0);
  const barra = (ocup: number, cor: string) => 'height:100%;background:' + cor + ';width:' + ocup + '%';
  const minha = dados.inscricoes.find((i) => i.oficina_id === vb?.id);
  const ativa = !!minha && (minha.status === 'em_analise' || minha.status === 'aprovada');
  const statusTxt = minha ? ({ em_analise: 'Em análise', aprovada: 'Confirmada', cancelada: 'Cancelada', recusada: 'Recusada' } as Record<string, string>)[minha.status] : '';
  const aprovadas = dados.inscricoes.filter((i) => i.status === 'aprovada');
  const presentes = dados.inscricoes.filter((i) => i.status === 'aprovada' && i.presenca);
  const veterana = presentes.length > 0;
  const volta = aprovadas.some((i) => i.oficina_id !== vb?.id);
  const diasFaltam = vb ? Math.max(Math.round((+meioDia(vb.data) - +meioDia(dados.hoje)) / 86400000), 0) : 0;
  const quandoVb = vb ? `${DIAS_SEMANA[meioDia(vb.data).getDay()]}, ${ddmm(vb.data)}` : 'Data a definir';
  const imgVb = vb?.banner || '/img/89e8892c2e3a97e8ced99b923cf434b4.jpg';
  const preco = (c: number) => 'R$ ' + (c / 100).toLocaleString('pt-BR', { minimumFractionDigits: c % 100 ? 2 : 0 });
  const reais = (c: number) => (c / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  // ---------- dados da oficina em destaque, como cadastrados no painel ----------
  const nomeVb = vb?.titulo.replace(/\s*\d{4}$/, '') ?? 'próxima oficina';
  const [ondeVb, ...restoLocal] = (vb?.local ?? '').split(':');
  const enderecoVb = restoLocal.join(':').trim();
  const mapsVb = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent((vb?.local ?? 'Manaus').replace(':', ','));
  const lista = (itens: string[]) => (itens.length > 1 ? itens.slice(0, -1).join(', ') + ' e ' + itens[itens.length - 1] : itens[0] ?? '');
  const vagasIguais = turnosVb.every((t) => t.vagas === turnosVb[0].vagas);
  const curto = (t: string) => hora(t).replace(/^0/, '');
  const faqOnde = vb ? `A oficina ${nomeVb} é em ${ddmm(vb.data)}/${vb.data.slice(0, 4)} (${DIAS_SEMANA[meioDia(vb.data).getDay()].toLowerCase()}). Local: ${vb.local.replace(':', ',')}. ${turnosVb.length === 1 ? 'Há um turno, ' : `Há ${turnosVb.length} turnos, `}${lista(turnosVb.map((t) => `das ${curto(t.inicio)} às ${curto(t.fim)}`))}${turnosVb.length && vagasIguais ? `, com ${turnosVb[0].vagas} vagas${turnosVb.length > 1 ? ' cada' : ''}` : ''}.` : 'A data e o local da próxima oficina serão anunciados aqui.';
  const faqMaterial = vb && vb.inclui.length ? `Não precisa. A oficina ${nomeVb} inclui: ${lista(vb.inclui)}.` : 'Cada oficina informa o que inclui.';

  // ---------- emblemas e histórico ----------
  const porTitulo = new Map<string, string[]>();
  presentes.forEach((i) => porTitulo.set(i.titulo, [...(porTitulo.get(i.titulo) ?? []), i.data]));
  const emblemas = [...porTitulo].map(([titulo, d]) => ({ titulo, cor: corArte(titulo)[0], img: arte(corArte(titulo)[1]), datas: d.map(curta).join(' · '), repetiu: d.length > 1, vezes: d.length + 'x' }));

  // ---------- galeria (ilustrações do protótipo, até haver fotos reais) ----------
    // Fotos publicadas no painel; enquanto não houver nenhuma, ficam os desenhos de exemplo.
    const temFotos = dados.fotos.length > 0;
    let ofs: Record<string, string> = { bordado: 'Bordado', colagem: 'Colagem', foto: 'Fotografia' };
    const datas: Record<string, string> = { '09': '19 set 2026', '10': '17 out 2026', '11': '21 nov 2026' };
    const isos: Record<string, string> = { '09': '2026-09-19', '10': '2026-10-17', '11': '2026-11-21' };
    const exemplos = [
      ['bordado', '09', 'blu', '6dc64826e5f0ebef47450678637d20d8', 'primeiros pontos', 'm-pola', 'a1'],
      ['colagem', '10', 'pis', 'b4023b6435b3975e9a4d1f28fd7bb5a8', 'mãos à obra', 'm-envelope', 'a2'],
      ['colagem', '10', 'lil', '9ef1a4873209901a81b575e1b3b907b5', 'mesa doce', 'm-caderno', 'a1'],
      ['foto', '11', 'cre', '86a988a69376a2f44a61eaa63cc0a615', 'hora do café', 'm-pasta', 'a2'],
      ['bordado', '09', 'lil', 'a06a35778c38e427ee99fec42e12bdd8', 'cada detalhe', 'm-capa', 'a3'],
      ['foto', '11', 'blu', 'cdbc39c96278367da9296436c547077d', 'o clique', 'm-clip', 'a2'],
      ['colagem', '10', 'pis', '36f5071cc89ec18c7b75539d967b2cfd', 'pausa para pensar', 'm-furos', 'a2'],
      ['bordado', '09', 'cre', '209c0c0a93a939b29bec85c5604f2b4b', 'no seu ritmo', 'm-vegetal', 'a2'],
      ['foto', '11', 'pis', '9ef1a4873209901a81b575e1b3b907b5', 'intervalo', 'm-ticket', 'a3'],
      ['colagem', '10', 'blu', 'b4023b6435b3975e9a4d1f28fd7bb5a8', 'recortes', 'm-pola', 'a3'],
      ['bordado', '09', 'pis', '6dc64826e5f0ebef47450678637d20d8', 'bastidor', 'm-envelope', 'a1'],
      ['foto', '11', 'lil', 'cdbc39c96278367da9296436c547077d', 'outro ângulo', 'm-capa', 'a1']
    ].map(([ofi, mes, cor, id, leg, mold, asp], n) => ({ n, ofi, mes, cor, src: arte(id), leg, mold, asp, giro: 'r' + (n % 4 + 1), oficina: (ofs as any)[ofi], data: (datas as any)[mes], iso: isos[mes] }));
    let todas: any[] = exemplos;
    if (temFotos) {
      ofs = {};
      const molduras = ['m-pola', 'm-envelope', 'm-caderno', 'm-pasta', 'm-capa', 'm-clip', 'm-furos', 'm-vegetal', 'm-ticket'];
      todas = dados.fotos.map((f, n) => {
                const nome = f.oficina || 'Apenas um Hobby';
        ofs[nome] = nome;
        // A moldura segue a ordem de publicação: cada foto nova ganha a próxima combinação e as antigas não mudam.
        const k = f.ordem - 1;
        return { n, ofi: nome, iso: f.data, cor: 'foto ' + ['blu', 'pis', 'lil', 'cre'][k % 4], src: f.src, leg: f.legenda || nome.toLowerCase(), mold: molduras[k % molduras.length], asp: ['a1', 'a2', 'a3'][(k + Math.floor(k / 9)) % 3], giro: 'r' + (k % 4 + 1), oficina: nome, data: f.data ? curta(f.data) : 'do clube' };
      });
    }
    const passa = (f: any) => (s.fOfi === 'todas' || f.ofi === s.fOfi) && (!s.fDe || (f.iso && f.iso >= s.fDe)) && (!s.fAte || (f.iso && f.iso <= s.fAte));
    const filtra = (l: any) => l === 'minhas' ? todas.filter((f: any) => s.eu[f.n]) : l === 'filtro' ? todas.filter(passa) : todas;
    const abre = (n: number, lista: string, _voltar?: string) => () => mudar({ aberta: true, fi: n, lista, zoomOn: false, moldura: false, baixou: false });
    const card = (lista: any, voltar: any) => (f: any) => ({ ...f, marca: veterana && s.eu[f.n] ? '· você' : '', abrir: abre(f.n, lista, voltar) });
    let visiveis = filtra(s.lista); if (!visiveis.some((f) => f.n === s.fi)) visiveis = todas;
    const pos = visiveis.findIndex((f) => f.n === s.fi);
    const atual = visiveis[pos];
    const anda = (d: any) => mudar({ fi: visiveis[(pos + d + visiveis.length) % visiveis.length].n, zoomOn: false, moldura: false, baixou: false });
    const marcada = !!s.eu[s.fi];

  // ---------- calendário ----------
  const ano = +(vb?.data.slice(0, 4) ?? dados.hoje.slice(0, 4));
  const cell = 'min-height:56px;display:flex;align-items:center;justify-content:center;border-radius:12px;font-size:15px';
  const noMes = (m: number) => dados.oficinas.filter((o) => +o.data.slice(0, 4) === ano && +o.data.slice(5, 7) - 1 === m);
  const dias: any[] = [];
  for (let i = 0; i < new Date(ano, s.mes, 1).getDay(); i++) dias.push({ n: '', event: false, st: cell });
  for (let d = 1; d <= new Date(ano, s.mes + 1, 0).getDate(); d++) { const ev = noMes(s.mes).some((o) => +o.data.slice(8) === d); dias.push({ n: ev ? '' : d, event: ev, st: cell + (ev ? '' : ';background:#F7F0E3') }); }
  const abrirCal = (modo: string) => go('calendario', { modo });

  // ---------- próximas oficinas ----------
  const destaque = vb && { data: vb.data, nome: vb.titulo.replace(/ \d{4}$/, ''), ano: vb.data.slice(0, 4), img: imgVb, fit: 'cheia', alt: 'Destaque da oficina ' + vb.titulo, selo: totalLivres ? totalLivres + ' vagas restantes' : 'Vagas esgotadas',
    desc: [quandoVb, ondeVb].filter(Boolean).join(' · '),
    turnos: turnosVb.map((t, i) => ({ titulo: `${t.periodo} · ${t.horario}`, cor: i ? 'lil' : 'blu', vagas: `${t.livres} de ${t.vagas} vagas livres`, bar: barra(Math.round((t.vagas - t.livres) / t.vagas * 100), i ? '#E5A1E5' : '#B8AA37') })),
    preco: preco(vb.preco_novo), precoNota: preco(vb.preco_volta) + ' para quem já participou', botao: 'Ver a oficina', abrir: go('oficina') };
  const outra = (o: any) => ({ data: o.data, nome: o.nome, ano: o.data.slice(0, 4), img: o.banner || arte(o.arte), fit: o.banner ? 'cheia' : 'desenho', alt: 'Destaque da oficina ' + o.nome, selo: 'Inscrições em breve', desc: [ddmm(o.data) + ' · ' + MESES[+o.data.slice(5, 7) - 1], o.local].filter(Boolean).join(' · '), turnos: [], preco: 'Em breve', precoNota: 'Valor a definir', botao: 'Ver no calendário', abrir: abrirCal('mes') });
  const depoisDe = dados.oficinas.slice(1, 3).map((o) => ({ data: o.data, nome: o.titulo, local: o.local, banner: o.banner, arte: corArte(o.titulo)[1] }));
  const exemplosOfi = [{ data: '2027-02-06', nome: 'Bordado (exemplo)', arte: '6dc64826e5f0ebef47450678637d20d8' }, { data: '2027-03-06', nome: 'Fotografia (exemplo)', arte: 'cdbc39c96278367da9296436c547077d' }];
  const proximas = (destaque ? [destaque] : []).concat((depoisDe as any[]).concat(exemplosOfi).slice(0, 2).map(outra) as any[]);
  const rolar = (dir: number) => (e: any) => { const r = e.currentTarget.closest('.proxwrap').querySelector('.proxrol'); r.scrollBy({ left: dir * (r.firstElementChild.offsetWidth + 18), behavior: 'smooth' }); };

  // ---------- depoimentos ----------
  const exemplosDep = [
    ['lil', 'Exemplo: aqui aparece o texto de uma participante, depois de aprovado.', '36f5071cc89ec18c7b75539d967b2cfd'],
    ['blu', 'Exemplo: cada depoimento mostra a foto, o primeiro nome e a oficina.', 'b4023b6435b3975e9a4d1f28fd7bb5a8'],
    ['cre', 'Exemplo: a equipe pode tirar do ar quando quiser.', '209c0c0a93a939b29bec85c5604f2b4b'],
    ['pis', 'Exemplo: todo depoimento aprovado entra nesta fila.', 'a06a35778c38e427ee99fec42e12bdd8'],
    ['lil', 'Exemplo: é só arrastar para o lado ou usar as setas.', '6dc64826e5f0ebef47450678637d20d8'],
    ['blu', 'Exemplo: os mais recentes podem aparecer primeiro.', 'cdbc39c96278367da9296436c547077d'],
    ['cre', 'Exemplo: textos longos e curtos cabem no mesmo cartão.', '86a988a69376a2f44a61eaa63cc0a615'],
  ].map(([cor, texto, id]) => ({ cor, texto, nome: '[Nome]', info: '[Oficina] · exemplo', foto: arte(id), temFoto: true, semFoto: false, inicial: '' }));
  const reaisDep = dados.depoimentos.map((d, i) => ({ cor: ['lil', 'blu', 'cre', 'pis'][i % 4], texto: d.texto, nome: d.nome, info: `${d.oficina} · ${curta(d.data)}`, foto: d.foto, temFoto: !!d.foto, semFoto: !d.foto, inicial: d.nome[0] }));
  const publicos = reaisDep.length ? reaisDep : exemplosDep;
  const escolhida = presentes.find((i) => i.id === s.depOfi);
  const depStatus = dados.meuDep?.status ?? '';
  const noAr = depStatus === 'publicado';
  const depSobre = escolhida ? escolhida.titulo + ' · ' + curta(escolhida.data) : '';

  // ---------- perfil ----------
  const trocarFoto = async (e: any) => {
    const f = e.target.files?.[0];
    if (!f || !u) return;
    const ext = ({ 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' } as Record<string, string>)[f.type];
    if (!ext || f.size > 3 * 1024 * 1024) return mudar({ aviso: 'Envie uma imagem de até 3 MB.' });
    const db = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
    const caminho = `${u.id}/${crypto.randomUUID()}.${ext}`;
    const { error } = await db.storage.from('fotos').upload(caminho, f, { contentType: f.type });
    if (error) return mudar({ aviso: 'Não foi possível enviar a foto.' });
    mudar({ aviso: await salvarPerfil({ nome: u.nome, telefone: u.telefone, autoriza_imagem: u.autoriza_imagem, avisar: u.avisar, aparecer: u.aparecer, foto: caminho }) });
    router.refresh();
  };
  const nomes = [['pagar', '1. Pagamento'], ['fim', '2. Confirmação']];
  const abas = [['insc', 'Minhas oficinas'], ['selos', 'Emblemas'], ['fotos', 'Fotos'], ['cred', 'Créditos e cupons'], ['depo', 'Meu depoimento'], ['dados', 'Meus dados']].map(([id, label]) => ({ label, on: s.aba === id ? 'on' : '', go: set({ aba: id, aviso: '' }), tem: id === 'selos' && emblemas.length > 0, n: emblemas.length }));
  const falta = minha ? +new Date(`${minha.data}T${minha.inicio}-04:00`) - Date.now() : 0;
  const nomeCurto = u?.nome.split(' ')[0] ?? 'você';
  const maps = mapsVb;
  const agora = (d: string, t: string) => new Date(`${d}T${t}-04:00`).toISOString().replace(/[-:]|\.\d{3}/g, '');

  // ---------- início de quem é do clube ----------
  const eventos = [
    { cor: 'bro', selo: 'Inscrições abertas', titulo: vb?.titulo ?? 'Próxima oficina', quando: quandoVb, info: ['Manhã ou tarde', ondeVb].filter(Boolean).join(' · '), img: vb?.banner || arte('b4023b6435b3975e9a4d1f28fd7bb5a8'), cls: vb?.banner ? 'banner-ofi' : 'cre', botao: ativa ? 'Ver minha inscrição' : 'Quero participar', acao: ativa ? go('perfil', { aba: 'insc' }) : go('oficina') },
    { cor: 'oli', selo: 'Em breve · exemplo', titulo: 'Bordado livre', quando: 'Data a definir', info: 'Oficina de exemplo', img: arte('6dc64826e5f0ebef47450678637d20d8'), botao: s.convite ? 'Aviso ativado ✓' : 'Quero ser avisada', acao: () => avisar() },
    { cor: 'azu', selo: 'Em breve · exemplo', titulo: 'Fotografia afetiva', quando: 'Data a definir', info: 'Oficina de exemplo', img: arte('cdbc39c96278367da9296436c547077d'), botao: s.convite ? 'Aviso ativado ✓' : 'Quero ser avisada', acao: () => avisar() },
  ];
  async function avisar() {
    mudar({ convite: true });
    if (u) await salvarPerfil({ nome: u.nome, telefone: u.telefone, autoriza_imagem: u.autoriza_imagem, aparecer: u.aparecer, avisar: true });
  }
  const aberto = s.slide === 0;
  const vao = aberto ? dados.quemVai.map((g, i) => ({ nome: g.nome, cor: ['lil', 'pis', 'blu'][i % 3], foto: g.foto, temFoto: !!g.foto, semFoto: !g.foto, inicial: g.nome[0] })) : [];
  const inscritas = capacidade - totalLivres;

  const flags: any = {};
  Object.assign(flags, {
    calTitulo: s.modo === 'ano' ? 'Ano de' : NOMES_MES[s.mes], calMes: s.modo === 'mes', calAno: s.modo === 'ano', mesCls: s.modo === 'mes' ? '' : 'alt', anoCls: s.modo === 'ano' ? '' : 'alt',
    modoMes: set({ modo: 'mes' }), modoAno: set({ modo: 'ano' }), mesAnterior: set({ mes: (s.mes + 11) % 12 }), mesSeguinte: set({ mes: (s.mes + 1) % 12 }), temEvento: noMes(s.mes).length > 0, semEvento: noMes(s.mes).length === 0,
    meses: NOMES_MES.map((nome, i) => ({ nome, info: noMes(i).map((o) => `${o.data.slice(8)} · ${o.titulo.replace(/ \d{4}$/, '')}`).join(', ') || 'A definir', cls: noMes(i).length ? 'sel' : '', abrir: set({ modo: 'mes', mes: i }) })),
    goQuem: go('quem'), goAssina: go('assina'), goContato: go('contato'), goParceiro: go('parceiro'), goPrivacidade: go('privacidade'), goCancelamento: go('cancelamento'),
    pEmpresa: s.pEmpresa, pContato: s.pContato, pEditando: s.pStatus !== 'ok', pEnviado: s.pStatus === 'ok', pErro: s.pStatus === 'erro',
      ...(() => {
        const irF = (e: any) => { const el = e.currentTarget.closest('.app').querySelector('#form-parceiro'); if (el) el.scrollIntoView({ behavior: 'smooth' }); };
        const topo = (i: any) => (e: any) => { mudar({ pSlide: i, pausa: true }); const el = e.currentTarget.closest('.app').querySelector('.outdoor'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
        const monta = (p: any) => ({ ...p, imagem: p.foto || arte(p.arte), fit: p.foto ? 'cheia' : 'desenho', temLogo: !!p.logo, semLogo: !p.logo, temLink: /^https?:\/\//i.test(p.link || ''), semLink: !/^https?:\/\//i.test(p.link || ''), temDestaque: !!p.destaque, botao: 'Conhecer' });
        const lista = ([
  { id: 'p1', nome: 'Goldshine Royal Gems', tipo: 'Materiais', frase: 'Brilho para cada peça feita à mão.', destaque: 'Parceira da oficina de bijuterias', mimo: '', link: '', cor: 'lil', arte: '86a988a69376a2f44a61eaa63cc0a615', logo: '/img/71c52a6215106a13c2f0df360ae1d102.png', foto: '/img/93a7d54a631a4701dfa1e131a2ced102.jpg' },
  { id: 'p2', nome: 'Parceiro exemplo 2', tipo: 'Materiais', frase: 'Cores e papéis para a sua criatividade.', destaque: 'Materiais da mesa por nossa conta', mimo: 'Brinde na primeira compra', link: '', cor: 'blu', arte: 'b4023b6435b3975e9a4d1f28fd7bb5a8', logo: '', foto: '' },
  { id: 'p3', nome: 'Parceiro exemplo 3', tipo: 'Espaço', frase: 'Um lugar bonito para se encontrar.', destaque: 'É aqui que a oficina acontece', mimo: 'Condição especial para o clube', link: '', cor: 'pis', arte: '36f5071cc89ec18c7b75539d967b2cfd', logo: '', foto: '' }
]).map(monta);
        const todos = lista.concat([{ ...monta({ nome: 'Sua marca aqui', tipo: 'Espaço disponível', frase: 'Apareça para mulheres que amam criar, em Manaus.', destaque: '', cor: 'cre', arte: 'cdbc39c96278367da9296436c547077d', logo: '', foto: '', link: '' }), botao: 'Quero ser parceiro', acao: irF }]);
        const n = (s.pSlide || 0) % todos.length;
        return {
          cartaz: { acao: (e: any) => { const v = e.target.closest('.app, body').querySelector('#vitrine'); if (v) v.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, ...todos[n] }, vitrine: lista.map((v: any, i: any) => ({ ...v, temMimo: !!v.mimo, acao: topo(i) })),
          fita: lista.length ? Array.from({ length: Math.ceil(5 / lista.length) }, () => lista).flat() : [],
          pontos: todos.map((t, i) => ({ cls: i === n ? 'ponto on' : 'ponto', rotulo: 'Ver ' + t.nome, go: set({ pSlide: i }) })),
          cartazAntes: set({ pSlide: (n + todos.length - 1) % todos.length }), cartazDepois: set({ pSlide: (n + 1) % todos.length }),
          pausar: set({ pausa: true }), seguir: set({ pausa: false })
        };
      })(),
    irForm: (e: any) => { const el = e.currentTarget.closest('.app').querySelector('#form-parceiro'); if (el) el.scrollIntoView({ behavior: 'smooth' }); },
    digEmpresa: (e: any) => mudar({ pEmpresa: e.target.value }), digContato: (e: any) => mudar({ pContato: e.target.value }),
    enviarProposta: async () => mudar({ pStatus: (await enviarProposta(s.pEmpresa, s.pContato)) ? 'ok' : 'erro' }),
  });

  const itens = [['inicio', membro ? 'Meu clube' : 'Início'], ['calendario', 'Calendário'], ['galeria', 'Galeria de fotos'], ['quem', 'Quem somos'], ['parceiro', 'Seja parceiro']].filter(([id]) => !(membro && id === 'quem'));
  const v: Record<string, any> = {
    menuAberto: s.menuAberto, menuFechado: !s.menuAberto, menuCls: s.menuAberto ? 'open' : '', menuRotulo: s.menuAberto ? 'Fechar menu' : 'Abrir menu', alternaMenu: set({ menuAberto: !s.menuAberto }),
    ...flags, dias, abas, emblemas, nPart: presentes.length, nOfi: emblemas.length, nFotos: Object.values(s.eu).filter(Boolean).length, semEmblema: !emblemas.length, novata: !veterana, veterana, verSelos: go('perfil', { aba: 'selos' }), ativa,
    turnos: turnosVb.map((t, i) => ({ nome: t.periodo, hora: t.horario, vagas: `${t.livres} de ${t.vagas} vagas livres`, cls: s.turno === i ? 'sel' : '', go: set({ turno: i }) })),
    fotos: filtra('filtro').map(card('filtro', 'galeria')),
    previa: [1, 3, 0, 7].filter((n) => n < todas.length).map((n) => ({ ...todas[n], abrir: abre(n, 'todas', 'inicio') })),
    temFotos,
    opcoesOficina: Object.keys(ofs).sort((x, y) => ofs[x].localeCompare(ofs[y], 'pt-BR')).map((id) => ({ id, label: ofs[id] })),
    fOfi: s.fOfi, mudaOfi: (e: any) => mudar({ fOfi: e.target.value }),
    fDe: s.fDe, mudaDe: (e: any) => mudar({ fDe: e.target.value }),
    fAte: s.fAte, mudaAte: (e: any) => mudar({ fAte: e.target.value }),
    resultado: filtra('filtro').length + (filtra('filtro').length === 1 ? ' foto' : ' fotos'), vazio: filtra('filtro').length === 0, filtrando: s.fOfi !== 'todas' || !!s.fDe || !!s.fAte, limpar: set({ fOfi: 'todas', fDe: '', fAte: '' }),
    tituloPainel: s.fOfi === 'todas' ? 'todas as oficinas' : ((ofs as any)[s.fOfi] ?? 'galeria').toLowerCase(), minhas: filtra('minhas').map(card('minhas', 'perfil')), album: todas.map(card('todas', 'perfil')),
    qtdMinhas: filtra('minhas').length, semMinhas: filtra('minhas').length === 0,
      foto: atual, contador: (pos + 1) + ' de ' + visiveis.length,
      miniaturas: visiveis.map((f) => ({ ...f, atual: f.n === s.fi ? 'atual' : '', abrir: abre(f.n, s.lista) })),
      proxima: () => anda(1), anterior: () => anda(-1),
      tecla: (e: any) => { if (e.key === 'ArrowRight') anda(1); if (e.key === 'ArrowLeft') anda(-1); if (e.key === 'Escape') mudar({ aberta: false }); },
      toqueIni: (e: any) => { x0.current = e.changedTouches[0].clientX; },
      toqueFim: (e: any) => { const d = e.changedTouches[0].clientX - x0.current; if (Math.abs(d) > 40) anda(d < 0 ? 1 : -1); },
      zoom: () => mudar({ zoomOn: !s.zoomOn }), zoomOn: s.zoomOn, zoomTxt: s.zoomOn ? 'Afastar' : 'Aproximar',
      aberta: s.aberta, semMoldura: !s.moldura, molduraTxt: s.moldura ? 'Ver a foto' : 'Stories', escala: 'width:84%;height:84%;object-fit:contain;transition:transform .25s;transform:scale(' + (s.zoomOn ? 1.9 : 1) + ')',
      cursor: s.zoomOn ? 'cursor:zoom-out' : 'cursor:zoom-in',
      fechar: set({ aberta: false }),
      ameiTxt: s.amei[s.fi] ? '♥ Amei' : '♡ Amei', ameiCls: s.amei[s.fi] ? 'marcado' : '', amar: set({ amei: { ...s.amei, [s.fi]: !s.amei[s.fi] } }),
      souTxt: marcada ? '✓ Sou eu' : 'Sou eu nesta foto', souCls: marcada ? 'marcado' : '',
      souEu: !membro ? go('entrar', { depois: '/galeria' }) : veterana ? set({ eu: { ...s.eu, [s.fi]: !s.eu[s.fi] } }) : go('perfil', { aba: 'fotos' }),
      comMoldura: s.moldura, moldura: membro ? set({ moldura: !s.moldura }) : go('entrar', { depois: '/galeria' }),
      baixarTxt: s.baixou ? 'Imagem salva ✓ (simulado)' : 'Baixar para os stories', baixar: set({ baixou: true }),
      removerTxt: s.pedidos[s.fi] ? 'Pedido enviado. A equipe vai tirar a foto do ar.' : 'Apareço nesta foto e quero tirar do ar', remover: set({ pedidos: { ...s.pedidos, [s.fi]: true } }),
    publicos, destaques: publicos,
    proximas, proxTotal: proximas.length + ' próximas oficinas', proxVoltar: rolar(-1), proxAvancar: rolar(1),
    jaVao: inscritas,
    depVoltar: (e: any) => e.currentTarget.closest('.depwrap').querySelector('.deprol').scrollBy({ left: -364, behavior: 'smooth' }),
    depAvancar: (e: any) => e.currentTarget.closest('.depwrap').querySelector('.deprol').scrollBy({ left: 364, behavior: 'smooth' }),
    goDepo: go('depoimentos'),
    escrever: membro ? go('perfil', { aba: 'depo' }) : go('entrar', { depois: '/perfil' }),
    depChamada: !veterana ? 'Depois da primeira presença, seu depoimento pode aparecer no site.' : noAr ? 'Seu depoimento está no site. Obrigada!' : depStatus ? 'Seu depoimento está em análise.' : 'Escreva pela sua área. A equipe aprova antes de publicar.',
    depBotao: depStatus ? 'Ver meu depoimento' : 'Deixar depoimento',
    abaDepo: s.aba === 'depo', semPresenca: !veterana, depEditando: veterana && (!depStatus || s.depEditar), depEnviado: veterana && !!depStatus && !s.depEditar, depNoAr: veterana && noAr && !s.depEditar,
    depSobre,
    depOficinas: presentes.map((i) => ({ titulo: i.titulo, data: curta(i.data), cls: i.id === s.depOfi ? 'on' : '', marcada: i.id === s.depOfi, escolher: set({ depOfi: i.id, depErro: '' }) })),
    depTexto: s.depTexto, depOk: s.depOk, depErro: s.depErro, depConta: s.depTexto.length + ' de 280 caracteres',
    fotoDep: () => mudar(u?.foto ? { depFoto: !s.depFoto } : { depErro: 'Primeiro escolha sua foto em "Trocar foto".' }), fotoDepTxt: s.depFoto ? 'Foto adicionada ✓' : 'Adicionar minha foto (opcional)',
    digitaDep: (e: any) => mudar({ depTexto: e.target.value, depErro: '' }),
    autorizaDep: (e: any) => mudar({ depOk: e.target.checked, depErro: '' }),
    enviarDep: async () => {
      if (!escolhida) return mudar({ depErro: 'Escolha sobre qual oficina é o depoimento.' });
      if (s.depTexto.trim().length < 10) return mudar({ depErro: 'Escreva pelo menos uma frase.' });
      if (!s.depOk) return mudar({ depErro: 'Autorize a publicação para enviar.' });
      const erro = await enviarDepoimento(escolhida.id, s.depTexto, s.depFoto);
      mudar({ depErro: erro, depEditar: !!erro });
      router.refresh();
    },
    depSituacao: noAr ? 'Publicado' : depStatus === 'recusado' ? 'Não publicado' : 'Em análise', depExplica: noAr ? 'Já aparece no site. Se você editar, ele volta para análise.' : 'Só você e a equipe veem até a aprovação.',
    editarDep: set({ depEditar: true, depOk: false }),
    excluirDep: async () => { await excluirDepoimento(); mudar({ depOfi: '', depTexto: '', depOk: false, depFoto: false, depEditar: false }); router.refresh(); },
    fechado: !s.envelope, aberto: s.envelope, abrirEnvelope: set({ envelope: true }),
    menu: itens.map(([id, label]) => ({ label, cls: screen === id ? 'on' : '', go: go(id) })),
    visitante: !membro, membro,
    nomeVb, ondeVb: ondeVb || 'Local a definir', enderecoVb, mapsVb, faqOnde, faqMaterial,
    faqPreco: vb ? `${preco(vb.preco_novo)} na primeira vez e ${preco(vb.preco_volta)} para quem já participou. Pague por Pix ou cartão e envie o comprovante pelo site. A vaga é confirmada depois que a equipe confere.` : 'O valor é informado na página de cada oficina.',
    ofiData: vb ? `${DIAS_SEMANA[meioDia(vb.data).getDay()]}, ${ddmm(vb.data)}/${vb.data.slice(0, 4)}` : 'Data a definir',
    ofiNome: nomeVb.split(' ').slice(0, -1).join(' '), ofiNomeFim: nomeVb.split(' ').slice(-1)[0],
    ofiDesc: vb?.descricao ?? '', ofiInclui: vb?.inclui ?? [],
    inicial: (u?.nome[0] ?? 'V').toUpperCase(), nome: nomeCurto, nomeCompleto: u?.nome ?? '',
    desde: veterana ? `Do clube · ${presentes.length} ${presentes.length === 1 ? 'participação' : 'participações'} em ${emblemas.length} ${emblemas.length === 1 ? 'oficina' : 'oficinas'}` : 'Acabou de chegar ao clube',
    goInicio: go('inicio'), goOficina: go('oficina'), goCalendario: abrirCal('mes'), goGaleria: go('galeria'), goEntrar: go('entrar'), goPerfil: go('perfil', { aba: 'insc' }), verFotos: go('perfil', { aba: 'fotos' }),
    sair: () => sair(),
    saudacao: ativa ? `Sua vaga no ${vb!.titulo} está guardada.` : (veterana ? 'Bom te ver de novo.' + (vb ? ` O ${vb.titulo.replace(/\s*\d{4}$/, '')} está com inscrições abertas.` : '') : 'Que bom ter você aqui. Comece pela sua primeira oficina.'),
    minhaSituacao: ativa ? 'Sua inscrição: ' + statusTxt.toLowerCase() : 'Você ainda não se inscreveu.',
    conviteTxt: s.convite ? 'Aviso ativado ✓' : 'Quero ser avisada', abrirConvite: () => avisar(),
    totalLivres, livresManha: turnosVb[0]?.livres ?? 0, livresTarde: turnosVb[1]?.livres ?? 0,
    preco: vb ? reais(volta ? vb.preco_volta : vb.preco_novo) : '', explicaValor: volta ? 'Seu valor de quem já participou' : vb ? `Primeira vez · ${preco(vb.preco_volta)} para quem já participou` : '',
    comecar: () => { const t = turnosVb[s.turno]; if (!t) return; const destino = `/inscricao?turno=${t.turno_id}`; router.push(membro ? destino : '/entrar?depois=' + encodeURIComponent('/inscricao/' + t.turno_id)); window.scrollTo(0, 0); },
    slideAtual: [eventos[s.slide]], slideAntes: set({ slide: (s.slide + 2) % 3 }), slideDepois: set({ slide: (s.slide + 1) % 3 }),
    pausar: screen === 'parceiro' ? flags.pausar : set({ pausa: true }), soltar: set({ pausa: false }),
    bolas: eventos.map((e, i) => ({ cls: i === s.slide ? 'on' : '', ir: set({ slide: i }), rotulo: 'Ver ' + e.titulo })),
    vao, vaoVazio: !aberto, temMais: aberto && inscritas > vao.length, maisTxt: '+ ' + (inscritas - vao.length) + ' inscritas',
    vaoSobre: aberto ? `${inscritas} vagas preenchidas no ${vb?.titulo ?? ''}` : eventos[s.slide].titulo,
    vaoBotao: aberto ? (ativa ? 'Ver minha inscrição' : 'Eu também vou') : eventos[s.slide].botao, vaoAcao: eventos[s.slide].acao,
    irInsc: set({ aba: 'insc' }), irFotos: set({ aba: 'fotos' }), irCred: set({ aba: 'cred' }), editarDados: set({ aba: 'dados' }),
    temFotoPerfil: !!u?.foto, semFotoPerfil: !u?.foto, fotoPerfil: u?.foto, fotoSt: 'width:100%;height:100%;object-fit:cover', trocarFoto,
    abaInsc: s.aba === 'insc', abaSelos: s.aba === 'selos', abaFotos: s.aba === 'fotos', abaCred: s.aba === 'cred', abaDados: s.aba === 'dados',
    // próxima oficina no perfil
    diaNum: vb ? vb.data.slice(8) : '—', diaMes: vb ? MESES[+vb.data.slice(5, 7) - 1] : '', tituloVb: vb?.titulo ?? 'Em breve', diasFaltam, quandoVb, diaCurto: vb ? ddmm(vb.data) : '',
    diasTxt: 'dias para o ' + (vb?.titulo.replace(/ \d{4}$/, '') ?? 'próximo encontro'),
    selTxt: statusTxt || (totalLivres ? 'Vagas abertas' : 'Esgotado'),
    horario: ativa ? `${hora(minha!.inicio)} às ${hora(minha!.fim)}` : 'manhã ou tarde',
    temInscricao: !!minha, semInscricao: !ativa && !!vb,
    etapas: ['Inscrita', 'Pagamento', 'Oficina', 'Emblema'].map((nome, i) => ({ nome, cls: i < (minha?.status === 'aprovada' ? 2 : ativa ? 1 : 0) ? 'ok' : '' })),
    agenda: ativa ? `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(minha!.titulo + ' - Apenas um Hobby')}&dates=${agora(minha!.data, minha!.inicio)}/${agora(minha!.data, minha!.fim)}&location=${encodeURIComponent(minha!.local.replace(':', ','))}` : maps,
    historico: presentes.filter((i) => i.data <= dados.hoje).map((i) => ({ titulo: i.titulo, data: curta(i.data), cor: corArte(i.titulo)[0], img: arte(corArte(i.titulo)[1]), repetiu: false, vezes: '', fotos: go('galeria') })),
    podeCancelar: minha?.status === 'aprovada' && falta > 0 && !s.confirmando, confirmandoCancel: s.confirmando,
    avisoCancel: falta >= 168 * 3600000 ? 'Faltam mais de 7 dias: você recebe 100% em crédito.' : falta >= 72 * 3600000 ? 'Você recebe 50% em crédito.' : 'Faltam menos de 72 horas: não há crédito, mas você pode retirar o kit.',
    pedirCancel: set({ confirmando: true }), manter: set({ confirmando: false }), cancelar: async () => { const aviso = await cancelar(minha!.id); mudar({ confirmando: false, aviso }); router.refresh(); },
    credito: reais(dados.credito), creditoNota: dados.credito ? 'Vale por 3 meses. É usado na próxima inscrição.' : 'Créditos de cancelamento aparecem aqui.',
    meusCupons: 'Recebeu um cupom? Digite na hora da inscrição.',
    aviso: s.aviso, ano,
  };

  return (
    <div className="app">
      <Cabecalho v={v} />
      {screen === 'inicio' && (membro ? <ClubeInicio v={v} /> : <Inicio v={v} />)}
      {screen === 'perfil' && u && <Perfil v={v} u={u} />}
      {screen === 'calendario' && <Calendario v={v} />}
      {screen === 'oficina' && <Oficina v={v} />}
      {screen === 'inscricao' && u && vb && <Inscricao usuaria={u} turno={q.turno} oficina={vb} />}
      {screen === 'entrar' && <Entrar depois={q.depois ?? ''} confirmado={q.confirmado} />}
      {screen === 'galeria' && <Galeria v={v} />}
      {screen === 'depoimentos' && <Depoimentos v={v} />}
      {screen === 'quem' && <Quem v={v} />}
      {screen === 'assina' && <Assinaturas v={v} />}
      {screen === 'cancelamento' && <Cancelamento v={v} />}
      {screen === 'privacidade' && <Privacidade v={v} />}
      {screen === 'parceiro' && <Parceiro v={v} />}
      {screen === 'contato' && <Contato v={v} />}
      <Rodape v={v} />
      {s.aberta && atual && <Visor v={v} />}
    </div>
  );
}
