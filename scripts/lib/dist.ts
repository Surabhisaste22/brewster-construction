/** Shared helpers for post-build checks on dist/. Zero dependencies. */
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

export const DIST = join(process.cwd(), 'dist');

export interface Page {
  file: string;
  route: string; // e.g. /services/renovations/
  html: string;
}

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

export function loadPages(): Page[] {
  if (!existsSync(DIST)) throw new Error('dist/ not found. Run astro build first.');
  return walk(DIST)
    .filter((f) => f.endsWith('.html'))
    .map((file) => {
      let route = '/' + relative(DIST, file).split(sep).join('/');
      route = route.replace(/index\.html$/, '').replace(/\.html$/, '/');
      return { file, route, html: readFileSync(file, 'utf8') };
    });
}

export const allFiles = () => walk(DIST).map((f) => '/' + relative(DIST, f).split(sep).join('/'));

export const attr = (tag: string, name: string) => {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? (m[2] ?? m[3] ?? m[4] ?? '') : null;
};

export const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&nbsp;/g, ' ');

/** Visible text: strips script/style/noscript/template and tags. */
export function visibleText(html: string): string {
  return decode(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
      .replace(/<[^>]+>/g, ' '),
  ).replace(/\s+/g, ' ');
}

export const c = {
  red: (s: string) => `\x1b[31m${s}\x1b[0m`,
  yellow: (s: string) => `\x1b[33m${s}\x1b[0m`,
  green: (s: string) => `\x1b[32m${s}\x1b[0m`,
  bold: (s: string) => `\x1b[1m${s}\x1b[0m`,
};
