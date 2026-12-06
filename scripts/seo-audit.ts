/**
 * Post-build SEO + integrity audit over dist/. Exits 1 on any error, failing `npm run build`.
 * Checks: titles, descriptions, H1, canonical, img alt, internal links + fragments,
 * sitemap coverage, noindex leaks, unresolved <Todo> placeholders, placeholder domain.
 */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { loadPages, allFiles, attr, decode, DIST, c } from './lib/dist';

const PLACEHOLDER_HOST = 'brewsterconstruction.example';
const NOINDEX_ROUTES = new Set(['/thank-you/', '/404/']);
const allowTodos = String(process.env.ALLOW_TODOS).toLowerCase() === 'true';
// Same rule as NOINDEX_SITE in src/lib/config.ts: a test copy is noindex on every page.
const siteHost = (() => { try { return new URL(process.env.PUBLIC_SITE_URL || 'https://' + PLACEHOLDER_HOST).hostname; } catch { return PLACEHOLDER_HOST; } })();
const testSite = String(process.env.PUBLIC_NOINDEX).toLowerCase() === 'true' || siteHost.endsWith('.netlify.app') || siteHost === PLACEHOLDER_HOST;

const errors: string[] = [];
const warnings: string[] = [];
const err = (route: string, msg: string) => errors.push(`${route}  ${msg}`);
const warn = (route: string, msg: string) => warnings.push(`${route}  ${msg}`);

const pages = loadPages();
const files = new Set(allFiles());
const titles = new Map<string, string[]>();
const descs = new Map<string, string[]>();
const idsByRoute = new Map<string, Set<string>>();
const todoIds = new Map<string, Set<string>>();
let placeholderDomain = false;

for (const p of pages) {
  idsByRoute.set(p.route, new Set([...p.html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

const routeExists = (path: string) => {
  const clean = path.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return files.has('/index.html');
  if (files.has(clean)) return true;
  const withSlash = clean.endsWith('/') ? clean : clean + '/';
  return files.has(withSlash + 'index.html');
};

for (const p of pages) {
  const r = p.route;
  const head = p.html.split('</head>')[0];
  const isNoindexPage = NOINDEX_ROUTES.has(r);

  // Title
  const t = head.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
  const title = t ? decode(t).trim() : '';
  if (!title) err(r, 'missing <title>');
  else {
    if (title.length > 60) err(r, `title too long (${title.length} > 60): "${title}"`);
    if (!isNoindexPage) titles.set(title, [...(titles.get(title) ?? []), r]);
  }

  // Description
  const dTag = head.match(/<meta[^>]+name="description"[^>]*>/i)?.[0];
  const desc = dTag ? decode(attr(dTag, 'content') ?? '').trim() : '';
  if (!desc) err(r, 'missing meta description');
  else {
    if (desc.length > 160) err(r, `description too long (${desc.length} > 160)`);
    else if (desc.length > 155) warn(r, `description ${desc.length} chars (target ≤155)`);
    if (!isNoindexPage) descs.set(desc, [...(descs.get(desc) ?? []), r]);
  }

  // H1
  const h1s = p.html.match(/<h1[\s>]/gi)?.length ?? 0;
  if (h1s !== 1) err(r, `expected exactly 1 <h1>, found ${h1s}`);

  // Canonical
  const canTag = head.match(/<link[^>]+rel="canonical"[^>]*>/i)?.[0];
  const canonical = canTag ? attr(canTag, 'href') ?? '' : '';
  if (!canonical) err(r, 'missing canonical');
  else {
    const u = new URL(canonical);
    if (!isNoindexPage && u.pathname !== r) err(r, `canonical path mismatch: ${u.pathname}`);
    if (u.hostname === PLACEHOLDER_HOST) placeholderDomain = true;
  }

  // Robots
  const robots = head.match(/<meta[^>]+name="robots"[^>]*>/i)?.[0];
  const noindex = robots ? /noindex/i.test(attr(robots, 'content') ?? '') : false;
  if (testSite) { if (!noindex) err(r, 'test site: page must be noindex'); }
  else {
    if (noindex && !isNoindexPage) err(r, 'public page is noindex');
    if (!noindex && isNoindexPage) err(r, 'should be noindex');
  }

  // Lang
  if (!/<html[^>]+lang="en-US"/i.test(p.html)) err(r, 'missing lang="en-US"');

  // Images need alt
  for (const m of p.html.matchAll(/<img\b[^>]*>/gi)) {
    if (attr(m[0], 'alt') === null) err(r, `<img> without alt: ${m[0].slice(0, 90)}`);
  }

  // Internal links + fragments
  for (const m of p.html.matchAll(/<a\b[^>]*>/gi)) {
    const href = attr(m[0], 'href');
    if (!href) continue;
    if (href.startsWith('#')) {
      const id = href.slice(1);
      if (id && !idsByRoute.get(r)?.has(id)) err(r, `broken fragment link ${href}`);
      continue;
    }
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    if (!routeExists(href)) err(r, `broken internal link ${href}`);
    else if (!href.includes('.') && !href.split(/[?#]/)[0].endsWith('/')) warn(r, `link without trailing slash ${href}`);
    const [path, frag] = href.split('#');
    if (frag) {
      const target = path.endsWith('/') ? path : path + '/';
      if (idsByRoute.has(target) && !idsByRoute.get(target)!.has(frag)) err(r, `broken fragment ${href}`);
    }
  }

  // External links need noopener
  for (const m of p.html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)) {
    const rel = attr(m[0], 'rel') ?? '';
    if (!/noopener/.test(rel)) err(r, `target=_blank without rel=noopener: ${m[0].slice(0, 90)}`);
  }

  // JSON-LD parses
  for (const m of p.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(m[1]); } catch { err(r, 'invalid JSON-LD'); }
  }

  // Unresolved owner placeholders
  for (const m of p.html.matchAll(/data-todo="([^"]+)"/g)) {
    todoIds.set(m[1], new Set([...(todoIds.get(m[1]) ?? []), r]));
  }
}

for (const [t, rs] of titles) if (rs.length > 1) errors.push(`duplicate title "${t}" on ${rs.join(', ')}`);
for (const [d, rs] of descs) if (rs.length > 1) errors.push(`duplicate description on ${rs.join(', ')}: "${d.slice(0, 60)}…"`);

// Sitemap coverage
const smIndex = join(DIST, 'sitemap-index.xml');
if (!existsSync(smIndex)) errors.push('sitemap-index.xml missing');
else {
  const locs = new Set<string>();
  for (const sm of readFileSync(smIndex, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const file = join(DIST, new URL(sm[1]).pathname);
    if (!existsSync(file)) { errors.push(`sitemap file missing: ${sm[1]}`); continue; }
    for (const l of readFileSync(file, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) locs.add(new URL(l[1]).pathname);
  }
  for (const p of pages) {
    const inSm = locs.has(p.route);
    if (NOINDEX_ROUTES.has(p.route)) { if (inSm) errors.push(`${p.route} must not be in sitemap`); }
    else if (!inSm) errors.push(`${p.route} missing from sitemap`);
  }
}
if (!existsSync(join(DIST, 'robots.txt'))) errors.push('robots.txt missing');
else if (testSite && !/^Disallow: \/\s*$/m.test(readFileSync(join(DIST, 'robots.txt'), 'utf8'))) errors.push('test site: robots.txt must block all crawling');
if (testSite) warnings.push(`TEST SITE (${siteHost}): every page is noindex and robots.txt blocks crawling. Connect the real domain and remove PUBLIC_NOINDEX before launch.`);

if (placeholderDomain && !allowTodos) errors.push(`canonicals use the placeholder domain ${PLACEHOLDER_HOST}. Set PUBLIC_SITE_URL to the real domain.`);
if (todoIds.size) {
  const list = [...todoIds].map(([id, rs]) => `   - ${id}  (${rs.size} page${rs.size > 1 ? 's' : ''}, e.g. ${[...rs][0]})`).join('\n');
  errors.push(`${todoIds.size} unresolved owner placeholder(s) <Todo>. Resolve them (see TODO.md) or build with ALLOW_TODOS=true for a preview:\n${list}`);
}

console.log(c.bold(`\nSEO audit: ${pages.length} pages`));
warnings.forEach((w) => console.log(c.yellow('  warn  ') + w));
errors.forEach((e) => console.log(c.red('  error ') + e));
if (errors.length) {
  console.log(c.red(`\n✖ ${errors.length} error(s). Build failed.\n`));
  process.exit(1);
}
console.log(c.green(`✔ SEO audit passed${warnings.length ? ` with ${warnings.length} warning(s)` : ''}${allowTodos ? ' (ALLOW_TODOS=true: preview build)' : ''}\n`));
