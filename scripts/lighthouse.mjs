// npm run lighthouse: mobile Lighthouse on key pages against `astro preview`.
// Uses CHROME_PATH, else system Chrome, else Playwright's Chromium. Requires a prior `npm run build:preview`.
// Optional page list: npm run lighthouse -- / /contact/
// LH_RUNS=5 runs each page 5 times and reports the median run (by performance score): TBT on a busy
// laptop swings a lot between runs, so one run is not a reliable pass/fail signal.
import { spawn, execSync } from 'node:child_process';
import { chromium } from '@playwright/test';
import { existsSync } from 'node:fs';

const PORT = 4340;
const pages = process.argv.length > 2 ? process.argv.slice(2) : ['/', '/services/decks-porches/', '/service-areas/mount-airy-nc/', '/projects/custom-estate-pinnacle/', '/contact/'];
const systemChrome = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => existsSync(p));
const chromePath = process.env.CHROME_PATH || systemChrome || chromium.executablePath();

const server = spawn('npx', ['astro', 'preview', '--port', String(PORT)], { shell: true, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 4000));

const results = [];
try {
  const runs = Math.max(1, Number(process.env.LH_RUNS) || 1);
  for (const p of pages) {
    const url = `http://localhost:${PORT}${p}`;
    const pageRuns = [];
    for (let i = 0; i < runs; i++) {
    const out = execSync(
      `npx -y lighthouse@12 "${url}" --quiet --output=json --form-factor=mobile --throttling-method=simulate --chrome-flags="--headless=new --no-sandbox" --only-categories=performance,accessibility,best-practices,seo`,
      { env: { ...process.env, CHROME_PATH: chromePath }, maxBuffer: 64 * 1024 * 1024 },
    ).toString();
    const r = JSON.parse(out);
    const s = (k) => Math.round(r.categories[k].score * 100);
    const a = r.audits;
    pageRuns.push({
      page: p,
      perf: s('performance'), a11y: s('accessibility'), bp: s('best-practices'), seo: s('seo'),
      LCP: a['largest-contentful-paint'].displayValue, CLS: a['cumulative-layout-shift'].displayValue, TBT: a['total-blocking-time'].displayValue,
    });
    }
    pageRuns.sort((x, y) => x.perf - y.perf);
    const median = pageRuns[Math.floor(pageRuns.length / 2)];
    results.push(runs > 1 ? { ...median, runs: pageRuns.map((r) => r.perf).join('/') } : median);
  }
} finally {
  server.kill();
  try { process.platform === 'win32' && execSync(`for /f "tokens=5" %a in ('netstat -aon ^| find ":${PORT}" ^| find "LISTENING"') do taskkill /F /PID %a`, { stdio: 'ignore', shell: 'cmd.exe' }); } catch {}
}
console.table(results);
const fail = results.filter((r) => r.perf < 95 || r.seo < 100 || r.a11y < 95);
if (fail.length) { console.error('Below target:', fail.map((f) => f.page).join(', ')); process.exit(1); }
