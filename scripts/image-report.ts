/** npm run images:report: which photo slots are filled and which still show placeholders. */
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { projects } from '../src/data/projects';
import { heroSlides, heroBlocked } from '../src/data/hero';

const ROOT = join(process.cwd(), 'src/assets/images');
const EXT = /\.(jpe?g|png|webp|avif)$/i;
const exists = (key: string) => {
  const base = join(ROOT, key).replace(EXT, '');
  return ['.jpg', '.jpeg', '.png', '.webp', '.avif', '.JPG', '.JPEG', '.PNG'].some((e) => existsSync(base + e));
};
const filesIn = (dir: string) => (existsSync(join(ROOT, dir)) ? readdirSync(join(ROOT, dir)).filter((f) => EXT.test(f)) : []);

// ---------- Home hero (src/data/hero.ts) ----------
const heroFound = heroSlides.filter((h) => !heroBlocked.includes(h.file) && exists(h.file));
const heroMode = heroFound.length === 0 ? 'illustrated fallback (no photos yet)' : heroFound.length === 1 ? 'single static photo' : `slideshow (${heroFound.length} slides)`;
console.log(`
Home hero: ${heroMode}
`);
heroSlides.forEach((h, i) => {
  const blocked = heroBlocked.includes(h.file);
  const ok = !blocked && exists(h.file);
  const notes = [blocked && 'BLOCKED: never used in the hero', h.privacyCheck && '⚠ privacy check: blur house numbers, plates, names; then remove privacyCheck'].filter(Boolean).join('; ');
  console.log(`${ok ? '  ✅' : '  ❌'}  slide ${i + 1}: ${h.file}${notes ? `  (${notes})` : ''}`);
});
const privacy = heroSlides.filter((h) => h.privacyCheck && exists(h.file));
if (privacy.length) console.warn(`
  ⚠ ${privacy.length} hero photo(s) are live with privacyCheck: true. Review before launch.`);

const rows: [boolean, string, string][] = [
  [exists('og/og-default.jpg'), 'og/og-default.jpg', '1200×630 social image'],
  [existsSync(join(ROOT, 'logo/logo.svg')), 'logo/logo.svg', 'optional; text wordmark used until provided'],
];
for (const p of projects) {
  if (!p.images.length) {
    const n = filesIn(`projects/${p.slug}`).length;
    rows.push([n > 0, `projects/${p.slug}/`, n ? `${n} photo(s) found` : 'no photos yet (any filenames work)']);
  }
  for (const img of p.images) rows.push([exists(`projects/${p.slug}/${img.file}`), `projects/${p.slug}/${img.file}`, '']);
}

const found = rows.filter((r) => r[0]).length;
console.log(`\nImage slots in src/assets/images: ${found}/${rows.length} filled\n`);
for (const [ok, key, note] of rows) console.log(`${ok ? '  ✅' : '  ❌'}  ${key}${note ? `  (${note})` : ''}`);
console.log('\nDrop files in with these exact names and rebuild. Blur house numbers and plates first.\n');
