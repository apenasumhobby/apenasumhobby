'use client';
import { createBrowserClient } from '@supabase/ssr';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { erro, PIX, reais } from '@/lib/texto';
import { salvarPerfil } from './acoes';
import type { Dados, Oficina } from './dados';

type Orcamento = { base: number; desconto: number; credito: number; total: number; link_cartao: string | null };
const TIPOS: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'application/pdf': 'pdf' };

export default function Inscricao({ usuaria, turno, oficina }: { usuaria: NonNullable<Dados['usuaria']>; turno?: string; oficina: Oficina }) {
  const db = useMemo(() => createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!), []);
  const router = useRouter();
  const t = oficina.turnos.find((x) => x.turno_id === turno) ?? oficina.turnos[0];
  const [codigo, setCodigo] = useState('');
  const [aplicado, setAplicado] = useState('');
  const [cupomMsg, setCupomMsg] = useState('');
  const [o, setO] = useState<Orcamento | null>(null);
  const [metodo, setMetodo] = useState<'pix' | 'cartao'>('pix');
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [aparecer, setAparecer] = useState(usuaria.aparecer);
  const [aceite, setAceite] = useState(false);
  const [msg, setMsg] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const [fim, setFim] = useState<'' | 'confirmada' | 'analise'>('');

  const orcar = useCallback(async (cupom: string) => {
    const { data, error } = await db.rpc('orcar', { p_turno: t.turno_id, p_cupom: cupom || null, p_usar_credito: true });
    if (error) return erro(error.message);
    setO(data); return '';
  }, [db, t.turno_id]);
  useEffect(() => { orcar('').then(setMsg); }, [orcar]);

  async function aplicar() {
    const e = await orcar(codigo);
    if (!e) setAplicado(codigo);
    setCupomMsg(e || (codigo ? 'Cupom aplicado.' : ''));
  }

  async function enviar() {
    if (!o) return;
    if (!aceite) return setMsg('Aceite a política de cancelamento para continuar.');
    if (o.total > 0 && !arquivo) return setMsg('Anexe o comprovante para continuar.');
    if (o.total > 0 && arquivo && (!TIPOS[arquivo.type] || arquivo.size > 5 * 1024 * 1024)) return setMsg('Envie uma imagem ou PDF de até 5 MB.');
    setEnviando(true); setMsg('');
    let caminho: string | null = null;
    if (o.total > 0 && arquivo) {
      caminho = `${usuaria.id}/${crypto.randomUUID()}.${TIPOS[arquivo.type]}`;
      const { error } = await db.storage.from('comprovantes').upload(caminho, arquivo, { contentType: arquivo.type });
      if (error) { setEnviando(false); return setMsg('Não foi possível enviar o arquivo. Tente de novo.'); }
    }
    const { error } = await db.rpc('inscrever', { p_turno: t.turno_id, p_cupom: aplicado || null, p_metodo: o.total > 0 ? metodo : null, p_comprovante: caminho, p_usar_credito: true });
    if (error) { setEnviando(false); return setMsg(erro(error.message)); }
    if (aparecer !== usuaria.aparecer) await salvarPerfil({ nome: usuaria.nome, telefone: usuaria.telefone, autoriza_imagem: usuaria.autoriza_imagem, avisar: usuaria.avisar, aparecer });
    setFim(o.total > 0 ? 'analise' : 'confirmada');
    router.refresh(); window.scrollTo(0, 0);
  }

  const hora = (h: string) => h.slice(0, 5).replace(':00', 'h').replace(':', 'h');
  const data = oficina.data.slice(8) + '/' + oficina.data.slice(5, 7);
  return (
    <div className="wrap" style={{ maxWidth: 720 }}>
      <h2>Sua <em>inscrição</em></h2>
      <div className="row"><span className={'tag' + (fim ? '' : ' lil')}>1. Pagamento</span><span className={'tag' + (fim ? ' lil' : '')}>2. Confirmação</span></div>
      <p><strong>{oficina.titulo} · {data} · {t.inicio < '12' ? 'Manhã' : 'Tarde'}, {hora(t.inicio)} às {hora(t.fim)}</strong></p>
      {fim ? (
        <div className="card pis" style={{ textAlign: 'center', alignItems: 'center' }}>
          <img className="ill" style={{ maxWidth: 220 }} src="/img/9ef1a4873209901a81b575e1b3b907b5.png" alt="" />
          <h2>{fim === 'confirmada' ? 'Vaga confirmada!' : 'Recebemos seu comprovante'}</h2>
          <p>{fim === 'confirmada' ? `Te esperamos no dia ${data}.` : 'Sua vaga fica guardada enquanto a equipe confere o pagamento.'}</p>
          <button className="btn" onClick={() => router.push('/perfil')}>Ver no meu perfil</button>
        </div>
      ) : (<>
        <div className="card">
          <div className="row between"><h3>Total</h3><h2>{o ? reais(o.total) : '…'}</h2></div>
          {o && (o.desconto > 0 || o.credito > 0) && <p className="note">Valor {reais(o.base)}{o.desconto > 0 && ` · cupom − ${reais(o.desconto)}`}{o.credito > 0 && ` · crédito − ${reais(o.credito)}`}</p>}
          <div className="line" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <label>Tem cupom?<input type="text" value={codigo} maxLength={30} onChange={(e) => setCodigo(e.target.value.toUpperCase())} /></label>
            <div className="row"><button type="button" className="btn sm alt" onClick={aplicar}>Aplicar cupom</button></div>
            <p><strong>{cupomMsg}</strong></p>
          </div>
        </div>
        {o && o.total > 0 && (
          <div className="card">
            <h3>Como quer pagar?</h3>
            <div className="row">
              <button type="button" className={'pick' + (metodo === 'pix' ? ' sel' : '')} onClick={() => setMetodo('pix')}>Pix</button>
              <button type="button" className={'pick' + (metodo === 'cartao' ? ' sel' : '')} onClick={() => setMetodo('cartao')}>Cartão (InfinitePay)</button>
            </div>
            {metodo === 'pix' ? (<>
              <p>Chave Pix (e-mail):<br /><strong>{PIX}</strong></p>
              <div className="row"><button type="button" className="btn sm alt" onClick={() => { navigator.clipboard.writeText(PIX); setCopiado(true); }}>{copiado ? 'Chave copiada ✓' : 'Copiar chave'}</button></div>
            </>) : o.desconto === 0 && o.credito === 0 && o.link_cartao ? (
              // Os links de cartão têm valor fixo: com desconto ou crédito, só Pix.
              <div className="row"><a className="btn sm alt" href={o.link_cartao} target="_blank" rel="noopener">Pagar {reais(o.total)} no cartão</a></div>
            ) : <p className="note">Não há link de cartão para valor com desconto: use o Pix.</p>}
            <div className="line row"><label className="troca">{arquivo ? `${arquivo.name} ✓` : 'Anexar comprovante'}<input type="file" accept={Object.keys(TIPOS).join(',')} onChange={(e) => { setArquivo(e.target.files?.[0] ?? null); setMsg(''); }} /></label></div>
          </div>
        )}
        <div className="card flat">
          <p>7 dias ou mais antes: 100% em crédito. Entre 7 dias e 72 horas: 50%. Menos de 72 horas ou falta: sem crédito (o kit pode ser retirado). O crédito vale por 3 meses.</p>
          <label className="check"><input type="checkbox" checked={aparecer} onChange={(e) => setAparecer(e.target.checked)} />{'Quero aparecer em "Quem já vai", com primeiro nome e foto, para outras participantes. (opcional)'}</label>
          <label className="check"><input type="checkbox" checked={aceite} onChange={(e) => { setAceite(e.target.checked); setMsg(''); }} />Li e aceito a política de cancelamento.</label>
          <button className="btn" disabled={!o || enviando} onClick={enviar}>{enviando ? 'Enviando…' : o?.total === 0 ? 'Confirmar inscrição' : 'Enviar para aprovação'}</button>
          <p role="alert"><strong>{msg}</strong></p>
        </div>
      </>)}
    </div>
  );
}
