import type { Metadata } from 'next';
import '@fontsource-variable/instrument-sans';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';

export const metadata: Metadata = { title: 'Apenas um Hobby · Oficinas criativas em Manaus', description: 'Um tempo só seu: oficinas criativas para mulheres em Manaus.' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
