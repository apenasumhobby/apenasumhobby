import type { CSSProperties } from 'react';

// Lê um style="..." escrito como no protótipo.
export function st(css: unknown): CSSProperties {
  const o: Record<string, string> = {};
  for (const parte of String(css ?? '').split(/;(?![^(]*\))/)) {
    const i = parte.indexOf(':');
    if (i < 0) continue;
    const k = parte.slice(0, i).trim();
    o[k.startsWith('--') ? k : k.replace(/-(\w)/g, (_, c) => c.toUpperCase())] = parte.slice(i + 1).replace('!important', '').trim();
  }
  return o as CSSProperties;
}
