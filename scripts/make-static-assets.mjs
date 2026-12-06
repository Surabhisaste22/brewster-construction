// Generates favicon set + default OG image into /public from inline SVG.
// Run once (or after a logo change): node scripts/make-static-assets.mjs
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';

const NAVY = '#14263A';
const AMBER = '#E8A33D';
const CREAM = '#F7F2E9';

const mark = (size, pad = 0) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="${size}" height="${size}">
  <rect width="40" height="40" rx="${pad ? 0 : 8}" fill="${AMBER}"/>
  <g transform="translate(${pad} ${pad}) scale(${(40 - pad * 2) / 40})">
    <path d="M8 20 20 10l12 10M12 17.5V30h16V17.5" fill="none" stroke="${NAVY}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M17 30v-6.5h6V30" fill="none" stroke="${NAVY}" stroke-width="2.6" stroke-linejoin="round"/>
  </g>
</svg>`;

mkdirSync('public/og', { recursive: true });
writeFileSync('public/favicon.svg', mark(40).trim());

const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();

const p32 = await png(mark(32), 32);
// ICO container with one embedded PNG
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
const entry = Buffer.alloc(16);
entry.writeUInt8(32, 0); entry.writeUInt8(32, 1); entry.writeUInt8(0, 2); entry.writeUInt8(0, 3);
entry.writeUInt16LE(1, 4); entry.writeUInt16LE(32, 6); entry.writeUInt32LE(p32.length, 8); entry.writeUInt32LE(22, 12);
writeFileSync('public/favicon.ico', Buffer.concat([header, entry, p32]));

writeFileSync('public/apple-touch-icon.png', await png(mark(180, 4), 180));
writeFileSync('public/icon-192.png', await png(mark(192), 192));
writeFileSync('public/icon-512.png', await png(mark(512), 512));
writeFileSync('public/icon-maskable-512.png', await png(mark(512, 6), 512));

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="${CREAM}" stroke-opacity=".07" stroke-width="1"/>
    </pattern>
    <radialGradient id="g" cx="20%" cy="10%" r="120%">
      <stop offset="0" stop-color="#2a4a6b"/><stop offset=".55" stop-color="${NAVY}"/><stop offset="1" stop-color="#0d1a29"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <g transform="translate(80 90) scale(2.4)">
    <rect width="40" height="40" rx="8" fill="${AMBER}"/>
    <path d="M8 20 20 10l12 10M12 17.5V30h16V17.5" fill="none" stroke="${NAVY}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M17 30v-6.5h6V30" fill="none" stroke="${NAVY}" stroke-width="2.6" stroke-linejoin="round"/>
  </g>
  <text x="80" y="300" font-family="Georgia, 'Times New Roman', serif" font-size="78" font-weight="700" fill="${CREAM}">Brewster Construction</text>
  <text x="80" y="370" font-family="Arial, Helvetica, sans-serif" font-size="34" fill="${CREAM}" fill-opacity=".85">Custom homes · Additions · Renovations · Decks</text>
  <text x="80" y="420" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="${CREAM}" fill-opacity=".7">Pinnacle, NC · Surry, Stokes, Forsyth &amp; Yadkin counties</text>
  <rect x="80" y="480" width="430" height="70" rx="8" fill="${AMBER}"/>
  <text x="105" y="527" font-family="Arial, Helvetica, sans-serif" font-size="32" font-weight="700" fill="${NAVY}">(336) 406-0013</text>
</svg>`;
writeFileSync('public/og/brewster-default.png', await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toBuffer());
console.log('Static assets written to /public');
