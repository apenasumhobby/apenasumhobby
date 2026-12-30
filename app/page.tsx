import Link from 'next/link';
import { sessao } from '@/lib/supabase';
import { dia, hora, reais, WHATSAPP } from '@/lib/texto';

const FAQ: [string, [string, string][]][] = [
  ['Antes de ir', [
    ['Preciso saber fazer alguma coisa?', 'Não. A ideia é experimentar, no seu ritmo, e aprender ali mesmo.'],
    ['Posso ir sozinha?', 'Pode, sim. É um bom jeito de conhecer outras mulheres.'],
    ['Quem pode participar?', 'Mulheres a partir de 18 anos.'],
  ]],
  ['Inscrição e pagamento', [
    ['Como pago?', 'Por Pix ou cartão, enviando o comprovante pelo site. A vaga é confirmada depois que a equipe confere.'],
    ['Já tinha reservado antes do site. E agora?', 'Crie sua conta, faça a inscrição e use o cupom que a equipe enviar. Não precisa anexar comprovante.'],
  ]],
  ['Cancelamento e fotos', [
    ['E se eu precisar cancelar?', 'Com 7 dias ou mais de antecedência, 100% em crédito. Entre 7 dias e 72 horas, 50%. Depois disso, ou em caso de falta, não há crédito, mas você pode retirar o kit. O crédito vale por 3 meses.'],
    ['Vou receber as fotos?', 'Depois da oficina, a equipe envia o link das fotos para quem participou.'],
  ]],
];

export default async function Inicio() {
  const { db } = await sessao();
  const [{ data: ofis }, { data: turnos }] = await Promise.all([
    db.from('oficinas').select('*').eq('publicada', true).gte('data', new Date().toLocaleDateString('en-CA', { timeZone: 'America/Manaus' })).order('data').limit(3),
    db.rpc('vagas_turnos'),
  ]);
  return (
    <>
      <section className="hero"><div className="wrap duas">
        <div>
          <span className="tag">✳ Oficinas criativas em Manaus</span>
          <h1 style={{ marginTop: 18 }}>Um tempo só seu.<br /><em>É apenas um hobby.</em></h1>
          <p style={{ fontSize: 20, maxWidth: 480 }}>Venha recortar, colar, conversar e tomar um café com outras mulheres. Ninguém precisa saber fazer.</p>
          <div className="linha"><a className="btn" href="#proxima">Ver próxima oficina</a></div>
        </div>
        <div className="mural">
          <img className="arco" src="/mural.jpg" alt="Apenas um Hobby" />
          <figure className="polaroid a"><img src="/mao-na-massa.jpg" alt="Mãos montando uma colagem" /><figcaption>mão na massa</figcaption></figure>
          <figure className="polaroid b"><img src="/cafe-e-conversa.jpg" alt="Mesa com miçangas e café" /><figcaption>café e conversa</figcaption></figure>
        </div>
      </div></section>

      <section className="wrap" id="proxima">
        <h2>A próxima <em>oficina</em></h2>
        {!ofis?.length && <p className="card">Nenhuma oficina aberta agora. <a href={WHATSAPP}>Pergunte no WhatsApp</a> quando é a próxima.</p>}
        <div className="grade">
          {ofis?.map((o) => (
            <article className="card" key={o.id}>
              <span className="tag">{dia(o.data)}</span>
              <h3 style={{ marginTop: 12, fontSize: 30 }}>{o.titulo}</h3>
              <p>{o.descricao}</p>
              <p><strong>{o.local}</strong></p>
              <ul>{o.inclui.map((i: string) => <li key={i}>{i}</li>)}</ul>
              <p><strong>{reais(o.preco_novo)}</strong> na primeira vez · {reais(o.preco_volta)} para quem já participou</p>
              {turnos?.filter((t: any) => t.oficina_id === o.id).map((t: any) => {
                const livres = Math.max(t.vagas - t.ocupadas, 0);
                return (
                  <p className="linha entre" key={t.turno_id}>
                    <span><strong>{hora(t.inicio)} às {hora(t.fim)}</strong><br />{livres ? `${livres} ${livres === 1 ? 'vaga' : 'vagas'}` : 'Lotado'}</span>
                    {/* Quem tem reserva antiga entra mesmo com o turno cheio, pelo cupom. */}
                    <Link className={livres ? 'btn' : 'btn alt'} href={`/inscricao/${t.turno_id}`}>{livres ? 'Quero participar' : 'Tenho reserva'}</Link>
                  </p>
                );
              })}
            </article>
          ))}
        </div>
      </section>

      <section className="wrap">
        <h2>Como é um <em>encontro</em></h2>
        <div className="grade">
          <div className="card"><img className="ilu" src="/materiais.png" alt="" /><h3>Mão na massa</h3><p>Kits individuais e de uso coletivo já inclusos na inscrição.</p></div>
          <div className="card"><img className="ilu" src="/micangas.png" alt="" /><h3>Pausa para o café</h3><p>Um intervalo para comer algo e conversar.</p></div>
          <div className="card"><img className="ilu" src="/amigas.png" alt="" /><h3>Um tempo para você, com você</h3><p>Uma pausa na rotina para criar no seu ritmo, sem cobrança de ficar perfeito.</p></div>
        </div>
      </section>

      <section className="quad"><div className="wrap">
        <h2>Três passos <em>e pronto</em></h2>
        <div className="grade">
          <div className="card pis"><span className="num">1</span><h3>Escolha uma oficina</h3><p>Há para todos os gostos, de manhã e de tarde.</p></div>
          <div className="card blu"><span className="num">2</span><h3>Pague do seu jeito</h3><p>Pix ou cartão. Cupom entra aqui.</p></div>
          <div className="card lil"><span className="num">3</span><h3>Venha e aproveite</h3><p>Leve o que criou e volte quando quiser.</p></div>
        </div>
      </div></section>

      <section className="wrap duas">
        <div><h2>Dúvidas <em>comuns</em></h2><img src="/ilustra-colagem.png" alt="" style={{ maxWidth: 320 }} /><p>Não achou a sua? <a href={WHATSAPP}>Pergunte no WhatsApp</a>.</p></div>
        <div>{FAQ.map(([grupo, qs]) => (
          <div key={grupo} style={{ marginBottom: 24 }}><span className="tag">{grupo}</span>
            {qs.map(([q, r]) => <details key={q}><summary>{q}</summary><p>{r}</p></details>)}
          </div>
        ))}</div>
      </section>
    </>
  );
}
