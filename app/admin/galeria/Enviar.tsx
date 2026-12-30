'use client';
import { createBrowserClient } from '@supabase/ssr';
import { reduzir } from '@/lib/imagem';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import EscolhaOficina, { type Of } from './EscolhaOficina';

export default function Enviar({ oficinas }: { oficinas: Of[] }) {
  const router = useRouter();
  const [msg, setMsg] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [versao, setVersao] = useState(0);

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const fotos = (f.getAll('fotos') as File[]).filter((x) => x.size);
    if (!fotos.length) return setMsg('Escolha pelo menos uma foto.');
    setEnviando(true);
    const db = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
    const falhas: string[] = [];
    for (const [i, arquivo] of fotos.entries()) {
      setMsg(`Enviando ${i + 1} de ${fotos.length}…`);
      try {
        const caminho = `${crypto.randomUUID()}.jpg`;
        const s = await db.storage.from('galeria').upload(caminho, await reduzir(arquivo), { contentType: 'image/jpeg' });
        if (s.error) throw s.error;
        const r = await db.from('fotos_galeria').insert({
          caminho, legenda: String(f.get('legenda')).trim(), oficina: String(f.get('oficina')).trim(), data: f.get('data') || null, publicada: f.get('publicada') === 'on',
        });
        if (r.error) { await db.storage.from('galeria').remove([caminho]); throw r.error; }
      } catch { falhas.push(arquivo.name); }
    }
    setEnviando(false);
    setMsg(falhas.length ? `Não foi possível enviar: ${falhas.join(', ')}` : fotos.length === 1 ? 'Foto enviada.' : `${fotos.length} fotos enviadas.`);
    if (!falhas.length) { form.reset(); setVersao((n) => n + 1); }
    router.refresh();
  }

  return (
    <form className="campos" onSubmit={enviar}>
      <label>Fotos (pode escolher várias)<input type="file" name="fotos" accept="image/jpeg,image/png,image/webp" multiple required /></label>
      <label>Descrição<input type="text" name="legenda" maxLength={80} placeholder="Ex.: o primeiro vaso pintado" required /></label>
      <EscolhaOficina key={versao} oficinas={oficinas} />
      <label className="check"><input type="checkbox" name="publicada" defaultChecked />Publicar já no site</label>
      <label className="check"><input type="checkbox" required />As pessoas das fotos autorizaram a publicação.</label>
      {msg && <p role="status"><strong>{msg}</strong></p>}
      <button className="btn" disabled={enviando}>{enviando ? 'Enviando…' : 'Enviar fotos'}</button>
    </form>
  );
}
