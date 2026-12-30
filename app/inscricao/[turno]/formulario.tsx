'use client';
import { createBrowserClient } from '@supabase/ssr';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { erro, PIX, reais } from '@/lib/texto';

type Orcamento = { base: number; desconto: number; credito: number; total: number; link_cartao: string | null };
const TIPOS: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'application/pdf': 'pdf' };

export default function Formulario({ turno, usuario }: { turno: string; usuario: string }) {
  const db = useMemo(() => createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!), []);
  const router = useRouter();
  const [codigo, setCodigo] = useState('');
  const [aplicado, setAplicado] = useState('');
  const [usarCredito, setUsarCredito] = useState(true);
  const [o, setO] = useState<Orcamento | null>(null);
  const [metodo, setMetodo] = useState<'pix' | 'cartao'>('pix');
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [msg, setMsg] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [copiado, setCopiado] = useState(false);

  const orcar = useCallback(async (cupom: string) => {
    const { data, error } = await db.rpc('orcar', { p_turno: turno, p_cupom: cupom || null, p_usar_credito: usarCredito });
    if (error) { setMsg(erro(error.message)); return false; }
    setO(data); setMsg(''); return true;
  }, [db, turno, usarCredito]);
  useEffect(() => { orcar(aplicado); }, [orcar, aplicado]);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!o) return;
    let caminho: string | null = null;
    if (o.total > 0) {
      if (!arquivo) return setMsg(erro('sem_comprovante'));
      if (!TIPOS[arquivo.type] || arquivo.size > 5 * 1024 * 1024) return setMsg('Envie uma imagem ou PDF de até 5 MB.');
    }
    setEnviando(true); setMsg('');
    if (o.total > 0 && arquivo) {
      caminho = `${usuario}/${crypto.randomUUID()}.${TIPOS[arquivo.type]}`;
      const { error } = await db.storage.from('comprovantes').upload(caminho, arquivo, { contentType: arquivo.type });
      if (error) { setEnviando(false); return setMsg('Não foi possível enviar o arquivo. Tente de novo.'); }
    }
    const { error } = await db.rpc('inscrever', { p_turno: turno, p_cupom: aplicado || null, p_metodo: o.total > 0 ? metodo : null, p_comprovante: caminho, p_usar_credito: usarCredito });
    if (error) { setEnviando(false); return setMsg(erro(error.message)); }
    router.push('/perfil?ok=1'); router.refresh();
  }

  return (
    <form className="campos" onSubmit={enviar}>
      <label>Cupom (se tiver)
        <span className="linha" style={{ flexWrap: 'nowrap' }}>
          <input value={codigo} onChange={(e) => setCodigo(e.target.value.toUpperCase())} maxLength={30} />
          <button type="button" className="btn alt" onClick={async () => { if (await orcar(codigo)) setAplicado(codigo); }}>Aplicar</button>
        </span>
      </label>
      {o && (
        <div className="card pis">
          <p>Valor: {reais(o.base)}{o.desconto > 0 && <><br />Cupom: − {reais(o.desconto)}</>}{o.credito > 0 && <><br />Crédito: − {reais(o.credito)}</>}</p>
          <h3>Total: {reais(o.total)}</h3>
        </div>
      )}
      <label className="caixa"><input type="checkbox" checked={usarCredito} onChange={(e) => setUsarCredito(e.target.checked)} /> Usar meu crédito, se houver</label>
      {o && o.total > 0 && (
        <>
          <div className="linha">
            <label className="caixa"><input type="radio" name="metodo" checked={metodo === 'pix'} onChange={() => setMetodo('pix')} /> Pix</label>
            <label className="caixa"><input type="radio" name="metodo" checked={metodo === 'cartao'} onChange={() => setMetodo('cartao')} /> Cartão</label>
          </div>
          {metodo === 'pix' ? (
            <div className="card">
              <p>Chave Pix (e-mail):<br /><strong>{PIX}</strong><br />Valor: <strong>{reais(o.total)}</strong></p>
              <button type="button" className="btn alt" onClick={() => { navigator.clipboard.writeText(PIX); setCopiado(true); }}>{copiado ? 'Chave copiada ✓' : 'Copiar chave'}</button>
            </div>
          ) : (
            <div className="card">
              {/* Os links de cartão têm valor fixo: com desconto parcial ou crédito, só Pix. */}
              {o.desconto === 0 && o.credito === 0 && o.link_cartao
                ? <><p>Pague no link e depois envie o comprovante aqui.</p><a className="btn alt" href={o.link_cartao} target="_blank" rel="noopener">Pagar {reais(o.total)} no cartão</a></>
                : <p>Com desconto ou crédito, o link de cartão não serve. Pague por Pix ou fale com a gente no WhatsApp.</p>}
            </div>
          )}
          <label>Comprovante (imagem ou PDF, até 5 MB)<input type="file" accept={Object.keys(TIPOS).join(',')} onChange={(e) => setArquivo(e.target.files?.[0] ?? null)} /></label>
        </>
      )}
      {msg && <p className="aviso" role="alert">{msg}</p>}
      <button className="btn" disabled={!o || enviando}>{enviando ? 'Enviando…' : o?.total === 0 ? 'Confirmar minha vaga' : 'Enviar inscrição'}</button>
    </form>
  );
}
