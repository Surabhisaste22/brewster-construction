/**
 * Content-integrity check over the built site's visible text (and JSON-LD).
 * Fails the build if fabricated-claim patterns appear that the data does not support.
 */
import { loadPages, visibleText, c } from './lib/dist';
import { business } from '../src/data/business';
import { reviews } from '../src/data/reviews';

interface Rule { pattern: RegExp; reason: string; allowed?: boolean }

const rules: Rule[] = [
  { pattern: /award[- ]winning/i, reason: 'no awards on record' },
  { pattern: /#\s?1\b|number one|no\.\s?1\b/i, reason: 'unsupported ranking claim' },
  { pattern: /\bbest in\b/i, reason: 'unsupported superlative' },
  { pattern: /\bworld[- ]class\b|\bsynerg/i, reason: 'buzzword (tone rules)' },
  { pattern: /years of experience/i, reason: 'years in business not confirmed', allowed: business.yearsInBusiness !== null },
  // Question form ("Are you licensed and insured?") is allowed; the claim is not.
  { pattern: /licensed (?:and|&) insured(?!\?)/i, reason: 'license/insurance not confirmed', allowed: business.licensed && business.insured === true },
  { pattern: /\b(?:5|five)[- ]star\b/i, reason: 'no ratings on record', allowed: reviews.length > 0 },
  { pattern: /\bguarantee/i, reason: 'no guarantee/warranty provided', allowed: business.warranty !== null },
  { pattern: /\b\d{2,}\+?\s+(?:homes|projects|families|clients) (?:built|completed|served)/i, reason: 'unsupported volume claim' },
];

const pages = loadPages();
const hits: string[] = [];
for (const p of pages) {
  const ld = [...p.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map((m) => m[1]).join(' ');
  const text = visibleText(p.html) + ' ' + ld;
  for (const r of rules) {
    if (r.allowed) continue;
    const m = text.match(r.pattern);
    if (m) {
      const i = m.index ?? 0;
      hits.push(`${p.route}  "${text.slice(Math.max(0, i - 40), i + 50).trim()}"  → ${r.reason}`);
    }
  }
}

console.log(c.bold(`\nBanned-phrase check: ${pages.length} pages`));
if (hits.length) {
  hits.forEach((h) => console.log(c.red('  error ') + h));
  console.log(c.red(`\n✖ ${hits.length} fabricated-claim pattern(s) found. Build failed.\n`));
  process.exit(1);
}
console.log(c.green('✔ No banned phrases\n'));
