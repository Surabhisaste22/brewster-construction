# Brewster Construction website

Static, mobile-first marketing site for **Brewster Construction LLC** (Pinnacle, NC). Built with Astro 5, TypeScript and Tailwind CSS v4. No client framework; about 6 KB of gzipped JavaScript site-wide.

- 38 pages: home, services hub + 5 services, areas hub + 12 towns, projects hub + 7 case studies, process, about, reviews, FAQ, contact, schedule, thank-you, privacy, terms, 404.
- Everything is generated from typed data in `src/data/`. Adding a project, review, town or FAQ never requires editing a template.
- Owner placeholders render through `<Todo>`, and **the production build fails while any remain**. See [TODO.md](TODO.md).

## Quick start

```bash
npm install
npm run dev            # http://localhost:4321  (placeholders visible, /_images/ report available)
```

Node 20+ (tested on Node 22 and 26).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server. Placeholders show as yellow dashed badges with the expected image path. |
| `npm run build` | **Production build.** `astro build`, then the SEO audit and the banned-phrase check. Fails on unresolved `<Todo>`s or the placeholder domain. |
| `npm run build:preview` | Same build with `ALLOW_TODOS=true` (placeholders hidden). Use for preview deploys. |
| `npm run preview` | Serve `dist/` locally. |
| `npm run check` | `astro check` (types) + SEO audit + banned phrases + schema check, run against the current `dist/`. |
| `npm run images:report` | Lists every photo slot, ✅ found or ❌ missing, plus the home hero mode and any hero slide flagged for a privacy check. |
| `npm run schema:validate` | Structural JSON-LD checks (required fields, no placeholders, no street address). |
| `npm test` | Playwright smoke + hero tests (Chromium at 360/390/1440, Firefox at 768, WebKit at 1024). Run `npm run build:preview` first. `HERO_MODE=art` or `photo` asserts the expected hero mode. |
| `npm run lighthouse` | Mobile Lighthouse on 5 key pages (or `npm run lighthouse -- / /contact/`). `LH_RUNS=5` reports the median of 5 runs per page. Fails below Perf 95 / A11y 95 / SEO 100. |
| `npm run assets:static` | Regenerates favicons and the default social image in `public/`. |

### What the build audit checks
Unique `<title>` ≤ 60 chars, unique description ≤ 160 (warns above 155), exactly one `<h1>`, canonical matches the URL, `lang="en-US"`, every `<img>` has `alt`, every internal link and `#fragment` resolves, `target=_blank` links have `rel=noopener`, JSON-LD parses, every public page is in the sitemap and indexable, thank-you/404 are noindex and excluded, no `<Todo>` markers, real domain set. The banned-phrase check blocks "award-winning", "#1", "best in", "5-star", "guarantee", "licensed and insured", "years of experience" and similar unless `src/data/` supports them.

## Environment variables

Copy `.env.example` to `.env` locally; set the same variables in your host's dashboard.

| Variable | Purpose |
|---|---|
| `PUBLIC_SITE_URL` | Real domain, e.g. `https://www.brewsterconstructionnc.com` (canonicals, sitemap, OG, JSON-LD) |
| `PUBLIC_FORM_ENDPOINT` | Google Apps Script `/exec` URL ([docs/form-setup.md](docs/form-setup.md)) |
| `PUBLIC_CAL_URL` | Cal.com booking link ([docs/scheduling-setup.md](docs/scheduling-setup.md)) |
| `PUBLIC_GA_ID` | GA4 measurement ID (optional) |
| `PUBLIC_GBP_REVIEW_URL` / `PUBLIC_GBP_URL` | Google Business Profile review link / profile URL (optional) |
| `PUBLIC_TURNSTILE_SITE_KEY` | Optional Cloudflare Turnstile on forms |
| `ALLOW_TODOS` | `true` only for preview builds |
| `PUBLIC_NOINDEX` | `true` = test site: every page noindex, `robots.txt` blocks all crawling. Also automatic on any `*.netlify.app` address |

## Deploy

### Cloudflare Pages
1. Push the repo to GitHub. In Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**.
2. Framework preset **Astro**. Build command `npm run build`, output directory `dist`.
3. **Settings → Environment variables**: add the variables above (Production and Preview). For the Preview environment you can set `ALLOW_TODOS=true`.
4. `public/_headers` (security headers, CSP, long cache for hashed assets) and `public/_redirects` (301s for common URL variants) are applied automatically.

### Netlify
1. **Add new site → Import from Git**. `netlify.toml` sets `npm run build` and `dist`.
2. **Site configuration → Environment variables**: add the variables above.
3. Netlify reads the same `_headers` and `_redirects` files.

**Current setup: test site for client review.** `netlify.toml` sets `PUBLIC_SITE_URL` to
`https://brewsterconstructionllc.netlify.app`, `ALLOW_TODOS=true` and `PUBLIC_NOINDEX=true`, so the build passes
while owner details are pending and Google never indexes the test copy. The SEO audit enforces this: on a test
site every page must be noindex and `robots.txt` must block crawling.

### Going live (after the client signs off)
1. Fill in everything 🔴 in [TODO.md](TODO.md) and set `PUBLIC_FORM_ENDPOINT` (and `PUBLIC_CAL_URL` if used).
2. Connect the real domain in Netlify (**Domain management**).
3. In `netlify.toml`, delete the three TEST SITE lines; set `PUBLIC_SITE_URL` to the real domain (here or in the Netlify UI).
4. Run `npm run build` locally: it must pass with no `ALLOW_TODOS`. Push; Netlify redeploys with indexing on.

### Custom domain and DNS
1. Add the domain in Cloudflare Pages (**Custom domains**) or Netlify (**Domain management**).
2. At the registrar, point DNS as instructed (CNAME for `www`, and an apex/ALIAS or Cloudflare nameservers for the bare domain).
3. Pick one canonical host (we recommend `www`), redirect the other to it, and set `PUBLIC_SITE_URL` to match.
4. Once HTTPS works on both, enable HSTS by uncommenting the line at the top of `public/_headers`.
5. Submit `https://YOUR-DOMAIN/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools.

### Windows note
On some Windows machines Application Control blocks Rollup's native binary. `package.json` overrides `rollup` with `@rollup/wasm-node` (identical output, slightly slower builds). It works on Linux CI as well; remove the override if you prefer the native build there.

## Forms and scheduling
- **Forms → Google Sheets + email:** [docs/form-setup.md](docs/form-setup.md) (script in `docs/google-apps-script/Code.gs`). Quick form (name, phone, town, project type, message) on home/service/area pages; full form on `/contact/`. Honeypot, 3-second minimum fill time, server-side validation, rate limiting, formula-injection protection, optional Turnstile. On any failure the visitor sees the phone number and a pre-filled mailto link, so no lead is lost silently. Success redirects to `/thank-you/` (the conversion page).
- **Scheduling:** [docs/scheduling-setup.md](docs/scheduling-setup.md). The Cal.com iframe loads only on click.

## Analytics (GA4)
Set `PUBLIC_GA_ID`. GA loads after the first interaction or when the browser is idle, so it never competes with the page. Events:

| Event | Fires when |
|---|---|
| `click_call` | Any `tel:` link is clicked |
| `click_estimate_cta` | Any "Free Estimate" CTA is clicked |
| `form_start` | First focus inside a form |
| `form_submit_success` / `form_submit_error` | Form result |
| `book_consult_open` | Booking embed opened or "Book a consult" clicked |

In GA4, mark `form_submit_success` (or a page_view of `/thank-you/`) and `click_call` as **key events**.

## How to…

### Add photos (no code changes)
1. Copy files into `src/assets/images/projects/<project-slug>/` using the exact names in that folder's `README.txt` (or run `npm run images:report`).
2. Convert originals to JPG at ≥ 2000px on the long edge. Astro creates AVIF/WebP at every size automatically.
3. **Blur house numbers and license plates before adding.** Don't include homeowner names.
4. Rebuild. Placeholders are replaced and real images flow into Open Graph tags and JSON-LD.

Social: `og/og-default.jpg` (1200×630). Logo: `logo/logo.svg` + `logo/logo.png`. The home hero has its own list: see the next section.

### Add hero photos (home page)
The home hero picks its mode at build time from `src/data/hero.ts`. No code changes are needed:

| Photos found | Hero shows |
|---|---|
| 0 | **Illustrated fallback**: an animated blueprint drawing of a modern-farmhouse elevation (inline SVG, no image requests). In `npm run dev` a dashed badge reads "Hero fallback: add photos from hero.ts". |
| 1 | That photo, static. |
| 2 to 4 | A crossfading slideshow (6.5 s per slide) with a pause/play button, dots, swipe and arrow keys. It pauses on hover, keyboard focus, a hidden tab, when scrolled away, and never autoplays with reduced motion. |

1. Put the photos at the paths listed in `src/data/hero.ts`. They are the same files as the project galleries, so one photo fills both. Today's list, in order:
   1. `projects/custom-estate-pinnacle/02-aerial-view.jpg` (**privacy check first**, see below)
   2. `projects/custom-home-mount-airy/01-exterior-front.jpg`
   3. `projects/custom-estate-pinnacle/03-great-room-vaulted-beams.jpg`
   4. `projects/covered-deck-pilot-mountain/01-exterior-deck-stairs.jpg`
2. Use landscape originals at least 2200px wide (2400+ is better), JPG. The build makes a 16:9 crop for screens 768px and wider and a 4:5 crop for phones, in AVIF and WebP, at 480 to 2200px.
3. If the subject is not centred, set `focal` (desktop) and `mobileFocal` (phone) to a CSS position such as `'40% 60%'`. The server-side crop snaps to the nearest edge or corner, and the browser fine-tunes with `object-position`.
4. Rebuild and run `npm run images:report`. It prints the hero mode and every slide's status.

**Privacy.** Slides with `privacyCheck: true` still build, but `npm run images:report` and the dev console warn. Blur house numbers, plates and anything with a name, then delete `privacyCheck` from that slide. `new-home-ararat/01-exterior-front.jpg` is blocked from the hero in code (`heroBlocked`) because its house number is visible.

**Never** put stock or AI-generated house photos in the hero. Only Brewster's own project photos belong there. Until they exist, the illustration is the right answer.

**Contrast.** Text sits on a navy overlay that keeps cream text at 4.5:1 or better even over a pure white photo (measured by `tests/hero.spec.ts`). Don't lighten the overlay or widen the hero text column without re-running that test with a bright photo.

Screenshots of both modes at 360/390/768/1024/1440px are in `docs/hero-screenshots/`.

### Add a project
1. Add one object to `src/data/projects.ts` (copy an existing one). Use only facts you can stand behind; leave unknown fields out.
2. Create `src/assets/images/projects/<slug>/` and drop the photos in.
3. Rebuild. The project page, project grid, filters, related links on service and area pages, and the sitemap update automatically.

### Add a review
1. Copy the review from Google/Facebook **with the reviewer's permission**.
2. Add one object to `src/data/reviews.ts`: first name + last initial, town, project, rating, exact text, date, source, optional URL.
3. Rebuild. Reviews appear on the home page and `/reviews/`, with `Review` JSON-LD. Aggregate star rating markup is added only once there are 5 or more genuine reviews.

### Resolve an owner placeholder
Fill the matching field in `src/data/business.ts` (or remove the `todo` field in `src/data/faqs.ts`). The `<Todo>` disappears on the next build. See [TODO.md](TODO.md).

## Project structure

```
src/
  components/   Header, Footer, StickyCTA, CTABand, EstimateForm, SmartImage, Todo, FAQList, ProjectCard, …
  data/         business, services, areas, projects, faqs, process, stats, reviews (all typed)
  layouts/      BaseLayout (SEO, JSON-LD, breadcrumbs, CTA band, sticky bar)
  lib/          config (env), images (registry + placeholders), schema (JSON-LD builders)
  pages/        routes; [slug].astro templates for services, areas, projects
  scripts/      client JS: site.ts (nav, reveal, counters, sticky bar), form.ts, analytics.ts
  styles/       global.css (Tailwind v4 theme tokens, components)
  assets/images/  photo folders with README.txt each
public/         _headers, _redirects, favicons, site.webmanifest, og/
scripts/        seo-audit.ts, banned-phrases.ts, image-report.ts, schema-validate.ts, lighthouse.mjs
docs/           keyword-map, local-seo-checklist, form-setup, scheduling-setup, content-guide, google-apps-script/Code.gs
tests/          Playwright smoke tests
```

## Pre-launch checklist
- [ ] Everything 🔴 in [TODO.md](TODO.md) resolved; `npm run build` passes without `ALLOW_TODOS`
- [ ] Real domain connected, `PUBLIC_SITE_URL` set, HTTPS working, www/apex redirect set, HSTS enabled
- [ ] TEST SITE lines removed from `netlify.toml` (`PUBLIC_NOINDEX`, `ALLOW_TODOS`); live pages show `index, follow`
- [ ] Google Business Profile set up with identical NAP ([docs/local-seo-checklist.md](docs/local-seo-checklist.md))
- [ ] GA4 property created, `PUBLIC_GA_ID` set, key events marked
- [ ] Apps Script deployed; real test submission from a phone lands in the sheet, sends the email, and reaches `/thank-you/`
- [ ] Cal.com event live (or the schedule Todo removed)
- [ ] `npm run lighthouse` passes; spot-check on a real phone
- [ ] Key URLs pass Google's Rich Results Test (home, a service page, an area page, /faq/)
- [ ] Privacy policy and terms reviewed by an attorney
- [ ] Sitemap submitted in Google Search Console
