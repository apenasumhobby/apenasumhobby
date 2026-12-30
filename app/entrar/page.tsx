import Link from 'next/link';
import { Cadastro, Login } from './formularios';

export default async function Entrar({ searchParams }: { searchParams: Promise<{ msg?: string; depois?: string; modo?: string }> }) {
  const { msg, depois = '', modo } = await searchParams;
  const criar = modo === 'criar';
  // Só maiores de 18 anos.
  const d = new Date(); d.setFullYear(d.getFullYear() - 18);
  const limite = d.toISOString().slice(0, 10);
  const outro = '/entrar?' + new URLSearchParams({ ...(depois && { depois }), ...(!criar && { modo: 'criar' }) });
  return (
    <div className="wrap estreito">
      {criar ? <Cadastro key="criar" depois={depois} aviso={msg} limite={limite} /> : <Login key="entrar" depois={depois} aviso={msg} />}
      <p style={{ marginTop: 24 }}>{criar ? 'Já tem conta? ' : 'Primeira vez aqui? '}<Link className="btn alt" href={outro}>{criar ? 'Entrar' : 'Criar minha conta'}</Link></p>
    </div>
  );
}
