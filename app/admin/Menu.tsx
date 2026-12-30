'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Menu({ insc, depo }: { insc: number; depo: number }) {
  const rota = usePathname();
  const itens: [string, string, number?][] = [['/admin', 'Visão geral'], ['/admin/inscricoes', 'Inscrições', insc], ['/admin/chamada', 'Chamada'], ['/admin/oficinas', 'Oficinas'], ['/admin/galeria', 'Galeria'], ['/admin/participantes', 'Participantes'], ['/admin/cupons', 'Cupons'], ['/admin/depoimentos', 'Depoimentos', depo], ['/admin/parceiros', 'Parceiros']];
  return (
    <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {itens.map(([href, nome, n]) => <Link key={href} href={href} className={'side' + (rota === href ? ' on' : '')}><span>{nome}</span><span>{n || ''}</span></Link>)}
    </nav>
  );
}
