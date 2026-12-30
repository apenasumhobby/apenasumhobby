import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { sessao, supabase } from '@/lib/supabase';
import { dia, erro, hora, reais, WHATSAPP } from '@/lib/texto';

const STATUS: Record<string, string> = { em_analise: 'Em análise', aprovada: 'Confirmada', recusada: 'Recusada', cancelada: 'Cancelada' };

async function cancelar(f: FormData) {
  'use server';
  const db = await supabase();
  const { data, error } = await db.rpc('cancelar', { p_inscricao: String(f.get('id')) });
  revalidatePath('/perfil');
  redirect('/perfil?msg=' + encodeURIComponent(error ? erro(error.message) : data ? `Inscrição cancelada. Você recebeu ${reais(data)} em crédito.` : 'Inscrição cancelada. Pelo prazo, não há crédito.'));
}

export default async function Perfil({ searchParams }: { searchParams: Promise<{ msg?: string; ok?: string }> }) {
  const { msg, ok } = await searchParams;
  const { db, user } = await sessao();
  if (!user) redirect('/entrar?depois=/perfil');
  // Filtra pelo próprio id: a admin também enxerga as outras pelas regras do banco.
  const [{ data: perfil }, { data: inscricoes }, { data: creditos }] = await Promise.all([
    db.from('perfis').select('nome').eq('id', user.id).single(),
    db.from('inscricoes').select('id, status, valor, presenca, turnos(inicio, fim), oficinas(titulo, data)').eq('user_id', user.id).order('criada_em', { ascending: false }),
    db.from('creditos').select('saldo, validade').eq('user_id', user.id).gt('saldo', 0).gte('validade', new Date().toLocaleDateString('en-CA', { timeZone: 'America/Manaus' })),
  ]);
  return (
    <div className="wrap estreito">
      <h2>Oi, <em>{perfil?.nome.split(' ')[0]}!</em></h2>
      {ok && <p className="aviso">Inscrição recebida. Acompanhe a situação aqui.</p>}
      {msg && <p className="aviso">{msg}</p>}
      {!!creditos?.length && <p className="card blu">{creditos.map((c, i) => <span key={i}>Crédito de <strong>{reais(c.saldo)}</strong>, válido até {c.validade.split('-').reverse().join('/')}.<br /></span>)}</p>}
      <h3 style={{ marginTop: 24 }}>Minhas oficinas</h3>
      {!inscricoes?.length && <p>Você ainda não se inscreveu. <a href="/#proxima">Ver a próxima oficina</a>.</p>}
      {inscricoes?.map((i: any) => (
        <div className="card" key={i.id} style={{ marginBottom: 18 }}>
          <span className="tag">{STATUS[i.status]}</span>
          <h3 style={{ marginTop: 10 }}>{i.oficinas.titulo}</h3>
          <p>{dia(i.oficinas.data)}, {hora(i.turnos.inicio)} às {hora(i.turnos.fim)}</p>
          {i.status === 'recusada' && <p>Não conseguimos confirmar o pagamento. <a href={WHATSAPP}>Fale com a gente</a>.</p>}
          {i.status === 'aprovada' && i.presenca === null && (
            <details><summary>Cancelar inscrição</summary>
              <p>Com 7 dias ou mais: 100% em crédito. Entre 7 dias e 72 horas: 50%. Depois disso, sem crédito. O crédito vale por 3 meses.</p>
              <form action={cancelar}><input type="hidden" name="id" value={i.id} /><button className="btn alt">Confirmar cancelamento</button></form>
            </details>
          )}
        </div>
      ))}
    </div>
  );
}
