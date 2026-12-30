'use client';
import { createBrowserClient } from '@supabase/ssr';
import Link from 'next/link';
import { reduzir } from '@/lib/imagem';
import { startTransition, useActionState, useState, type FormEvent } from 'react';
import { salvarOficina } from '../acoes';

export type OficinaEdit = {
  id: string; titulo: string; descricao: string; data: string; local: string; inclui: string[]; preco_novo: number; preco_volta: number;
  link_cartao_novo: string | null; link_cartao_volta: string | null; publicada: boolean; banner: string | null;
  turnos: { id: string; inicio: string; fim: string; vagas: number; vagas_fora: number }[];
};

export default function FormOficina({ o, encerrada, inscricoes, bannerUrl }: { o?: OficinaEdit; encerrada: boolean; inscricoes: number; bannerUrl: string }) {
  const [estado, enviar, enviando] = useActionState(salvarOficina, { msg: '' });
  // Envia sem o navegador limpar os campos quando dá erro.
  const [previa, setPrevia] = useState('');
  const [erroBanner, setErroBanner] = useState('');
  const [subindo, setSubindo] = useState(false);
  // A imagem vai direto para o armazenamento; para o servidor segue só o nome do arquivo.
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    const arquivo = dados.get('arquivo') as File;
    dados.delete('arquivo');
    setErroBanner('');
    if (arquivo?.size) {
      setSubindo(true);
      try {
        const db = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
        const caminho = `${crypto.randomUUID()}.jpg`;
        const { error } = await db.storage.from('banners').upload(caminho, await reduzir(arquivo), { contentType: 'image/jpeg' });
        if (error) throw error;
        dados.set('banner', caminho);
      } catch {
        setSubindo(false);
        return setErroBanner('Não foi possível enviar o banner. Use uma imagem JPG, PNG ou WebP.');
      }
      setSubindo(false);
    }
    startTransition(() => enviar(dados));
  };
  const turnos = [...(o?.turnos ?? [])].sort((a, b) => a.inicio.localeCompare(b.inicio));
  return (
    <div className="card">
      <h2>{o ? 'Editar oficina' : 'Nova oficina'}</h2>
      {inscricoes > 0 && <p className="note"><strong>{inscricoes === 1 ? '1 inscrição já foi feita.' : `${inscricoes} inscrições já foram feitas.`}</strong> Se mudar data, horário ou local, avise as inscritas. O valor novo não muda o que elas já pagaram.</p>}
      {encerrada && <p className="note">Essa oficina já aconteceu: data e horários ficam travados.</p>}
      <form className="campos" action={enviar} onSubmit={onSubmit}>
        <input type="hidden" name="id" value={o?.id ?? ''} />
        <label>Nome da oficina<input type="text" name="titulo" required minLength={3} maxLength={80} defaultValue={o?.titulo} /></label>
        <label>Descrição<textarea name="descricao" rows={3} maxLength={500} defaultValue={o?.descricao} /></label>
        <label>Imagem de banner (opcional, de preferência deitada, ex.: 1600 × 900)
          <input type="file" name="arquivo" accept="image/jpeg,image/png,image/webp" onChange={(e) => setPrevia(e.target.files?.[0] ? URL.createObjectURL(e.target.files[0]) : '')} />
        </label>
        {(previa || bannerUrl) && <img src={previa || bannerUrl} alt="Banner da oficina" style={{ width: '100%', maxWidth: 420, aspectRatio: '16/9', objectFit: 'cover', borderRadius: 12 }} />}
        {bannerUrl && !previa && <label className="check"><input type="checkbox" name="remover_banner" />Remover o banner</label>}
        {erroBanner && <p role="alert"><strong>{erroBanner}</strong></p>}
        <label>Data<input type="date" name="data" required readOnly={encerrada} defaultValue={o?.data} /></label>
        <label>Local (nome do espaço: endereço)<input type="text" name="local" required defaultValue={o?.local} /></label>
        <label>O que está incluso (um item por linha)<textarea name="inclui" rows={4} defaultValue={o?.inclui.join('\n')} /></label>
        <label>Valor para quem vem pela primeira vez (R$)<input type="number" name="preco_novo" min="0" step="0.01" required defaultValue={o ? o.preco_novo / 100 : undefined} /></label>
        <label>Valor para quem já participou (R$)<input type="number" name="preco_volta" min="0" step="0.01" required defaultValue={o ? o.preco_volta / 100 : undefined} /></label>
        <label>Link de cartão, primeira vez<input type="url" name="link_novo" defaultValue={o?.link_cartao_novo ?? ''} /></label>
        <label>Link de cartão, quem já participou<input type="url" name="link_volta" defaultValue={o?.link_cartao_volta ?? ''} /></label>
        {(o?.link_cartao_novo || o?.link_cartao_volta) && <p className="note">Se mudar um valor, troque também o link de cartão: o link cobra o valor com que foi criado.</p>}
        {[0, 1, 2].map((i) => (
          <fieldset key={i}>
            <legend>Turno {i + 1}{i > 0 && ' (opcional)'}</legend>
            <input type="hidden" name={`turno_${i}`} value={turnos[i]?.id ?? ''} />
            <label>Começa<input type="time" name={`inicio_${i}`} required={i === 0} readOnly={encerrada} defaultValue={turnos[i]?.inicio.slice(0, 5)} /></label>
            <label>Termina<input type="time" name={`fim_${i}`} required={i === 0} readOnly={encerrada} defaultValue={turnos[i]?.fim.slice(0, 5)} /></label>
            <label>Vagas<input type="number" name={`vagas_${i}`} min="1" required={i === 0} defaultValue={turnos[i]?.vagas} /></label>
            <label>Reservas de antes do site<input type="number" name={`fora_${i}`} min="0" defaultValue={turnos[i]?.vagas_fora ?? 0} /></label>
          </fieldset>
        ))}
        <label className="check"><input type="checkbox" name="publicada" defaultChecked={o?.publicada} />Publicada (aparece no site)</label>
        {estado.msg && <p role="alert"><strong>{estado.msg}</strong></p>}
        <button className="btn" disabled={enviando || subindo}>{enviando || subindo ? 'Salvando…' : o ? 'Salvar alterações' : 'Criar oficina'}</button>
        <Link className="btn alt" href="/admin/oficinas">Cancelar</Link>
      </form>
    </div>
  );
}
