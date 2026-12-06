/**
 * npm run schema:validate: structural check of JSON-LD in dist/.
 * Verifies required properties per type and that no placeholder data leaks into JSON-LD.
 * For Google's own verdict, also paste key URLs into https://search.google.com/test/rich-results
 */
import { loadPages, c } from './lib/dist';

const required: Record<string, string[]> = {
  HomeAndConstructionBusiness: ['@id', 'name', 'url', 'telephone', 'address', 'areaServed'],
  WebSite: ['@id', 'url', 'name'],
  BreadcrumbList: ['itemListElement'],
  FAQPage: ['mainEntity'],
  Service: ['name', 'provider', 'areaServed'],
  CreativeWork: ['name', 'creator'],
  CollectionPage: ['name'],
  HowTo: ['name', 'step'],
  Review: ['author', 'reviewRating', 'reviewBody'],
};

const errors: string[] = [];
let nodes = 0;
for (const p of loadPages()) {
  for (const m of p.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
    let data: { '@graph'?: Record<string, unknown>[] };
    try { data = JSON.parse(m[1]); } catch { errors.push(`${p.route} invalid JSON`); continue; }
    const raw = m[1];
    if (/placeholder|TODO|src\/assets|data-todo/i.test(raw)) errors.push(`${p.route} JSON-LD contains placeholder text`);
    if (/streetAddress/.test(raw)) errors.push(`${p.route} streetAddress must not be published`);
    for (const node of data['@graph'] ?? []) {
      nodes++;
      const types = ([] as string[]).concat(node['@type'] as string);
      for (const t of types) {
        for (const k of required[t] ?? []) if (node[k] === undefined) errors.push(`${p.route} ${t} missing ${k}`);
      }
      if (types.includes('FAQPage')) {
        for (const q of node.mainEntity as { name?: string; acceptedAnswer?: { text?: string } }[]) {
          if (!q.name || !q.acceptedAnswer?.text) errors.push(`${p.route} FAQ entry incomplete`);
        }
      }
      if (node.aggregateRating && ((node.review as unknown[]) ?? []).length < 5) errors.push(`${p.route} aggregateRating without ≥5 reviews`);
    }
  }
}
console.log(c.bold(`\nSchema check: ${nodes} JSON-LD nodes`));
errors.forEach((e) => console.log(c.red('  error ') + e));
if (errors.length) process.exit(1);
console.log(c.green('✔ Structured data looks valid. Also run key URLs through Google’s Rich Results Test.\n'));
