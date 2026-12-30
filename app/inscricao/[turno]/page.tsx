import { notFound, redirect } from 'next/navigation';
import { sessao } from '@/lib/supabase';
import { dia, hora } from '@/lib/texto';
import Formulario from './formulario';

export default async function Inscricao({ params }: { params: Promise<{ turno: string }> }) {
  const { turno } = await params;
  const { db, user } = await sessao();
  if (!user) redirect(`/entrar?depois=/inscricao/${turno}`);
  const { data: t } = await db.from('turnos').select('inicio, fim, oficinas(titulo, data, local)').eq('id', turno).single();
  if (!t) notFound();
  const o = t.oficinas as unknown as { titulo: string; data: string; local: string };
  return (
    <div className="wrap estreito">
      <h2>{o.titulo}</h2>
      <p><strong>{dia(o.data)}, {hora(t.inicio)} às {hora(t.fim)}</strong><br />{o.local}</p>
      <Formulario turno={turno} usuario={user.id} />
    </div>
  );
}
