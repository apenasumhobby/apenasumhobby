import { sessao } from '@/lib/supabase';

export type Turno = { turno_id: string; inicio: string; fim: string; vagas: number; ocupadas: number };
export type Oficina = { id: string; titulo: string; data: string; local: string; descricao: string; inclui: string[]; preco_novo: number; preco_volta: number; banner: string; turnos: Turno[] };
export type Inscricao = { id: string; status: string; presenca: boolean | null; valor: number; oficina_id: string; titulo: string; data: string; inicio: string; fim: string; local: string };

export type Dados = {
  hoje: string;
  usuaria: null | { id: string; email: string; nome: string; telefone: string; nascimento: string; foto: string; autoriza_imagem: boolean; avisar: boolean; aparecer: boolean };
  admin: boolean;
  oficinas: Oficina[];
  inscricoes: Inscricao[];
  credito: number;
  depoimentos: { texto: string; nome: string; oficina: string; data: string; foto: string }[];
  meuDep: null | { inscricao_id: string; texto: string; com_foto: boolean; status: string };
  quemVai: { nome: string; foto: string }[];
  fotos: { ordem: number; legenda: string; oficina: string; data: string; src: string }[];
};

export async function carregar(): Promise<Dados> {
  const { db, user, admin } = await sessao();
  const hoje = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Manaus' });
  const url = (caminho: string | null) => (caminho ? db.storage.from('fotos').getPublicUrl(caminho).data.publicUrl : '');
  const [ofis, turnos, deps, gal] = await Promise.all([
    db.from('oficinas').select('*').eq('publicada', true).gte('data', hoje).order('data').limit(6),
    db.rpc('vagas_turnos'),
    db.rpc('depoimentos_publicos'),
    db.from('fotos_galeria').select('ordem, legenda, oficina, data, caminho').eq('publicada', true).order('data', { ascending: false, nullsFirst: false }).limit(120),
  ]);
  const oficinas: Oficina[] = (ofis.data ?? []).map((o) => ({ ...o, banner: o.banner ? db.storage.from('banners').getPublicUrl(o.banner).data.publicUrl : '', turnos: ((turnos.data ?? []) as (Turno & { oficina_id: string })[]).filter((t) => t.oficina_id === o.id) }));
  const base: Dados = {
    hoje, usuaria: null, admin, oficinas, inscricoes: [], credito: 0, meuDep: null, quemVai: [],
    fotos: (gal.data ?? []).map((f) => ({ ordem: f.ordem, legenda: f.legenda, oficina: f.oficina, data: f.data ?? '', src: db.storage.from('galeria').getPublicUrl(f.caminho).data.publicUrl })),
    depoimentos: ((deps.data ?? []) as Dados['depoimentos']).map((d) => ({ ...d, foto: url(d.foto) })),
  };
  if (!user) return base;
  // Sempre filtrado pelo próprio id: a admin também enxerga as outras pelas regras do banco.
  const [perfil, insc, cred, dep, vai] = await Promise.all([
    db.from('perfis').select('*').eq('id', user.id).single(),
    db.from('inscricoes').select('id, status, presenca, valor, oficina_id, turnos(inicio, fim), oficinas(titulo, data, local)').eq('user_id', user.id).order('criada_em', { ascending: false }),
    db.from('creditos').select('saldo').eq('user_id', user.id).gte('validade', hoje),
    db.from('depoimentos').select('inscricao_id, texto, com_foto, status').eq('user_id', user.id).maybeSingle(),
    oficinas[0] ? db.rpc('quem_vai', { p_oficina: oficinas[0].id }) : Promise.resolve({ data: [] }),
  ]);
  const p = perfil.data;
  return {
    ...base,
    usuaria: p ? { ...p, email: user.email ?? '', foto: url(p.foto) } : null,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    inscricoes: ((insc.data ?? []) as any[]).map((i) => ({ ...i, ...i.turnos, ...i.oficinas })),
    credito: (cred.data ?? []).reduce((s, c) => s + c.saldo, 0),
    meuDep: dep.data,
    quemVai: ((vai.data ?? []) as Dados['quemVai']).map((g) => ({ ...g, foto: url(g.foto) })),
  };
}
