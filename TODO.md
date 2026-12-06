# TODO: what the owner needs to provide

The production build (`npm run build`) **fails** until every item marked 🔴 is resolved, so placeholders can never ship by accident. For a preview deploy in the meantime, build with `ALLOW_TODOS=true` (`npm run build:preview`): placeholders are then hidden or replaced with neutral wording.

Run `npm run build` at any time to see the current list of unresolved `<Todo>` ids.

**Right now** the site runs as a test copy on `brewsterconstructionllc.netlify.app` for client review (settings in `netlify.toml`, hidden from Google). The real domain is connected only after the client signs off; then follow README → "Going live".

---

## 1. Business facts 🔴 (edit `src/data/business.ts`)

| `<Todo>` id | Field in business.ts | Where it shows | Why it matters |
|---|---|---|---|
| `license-number` | `licenseNumber`, then set `licensed: true` | Trust strip (home), footer, About, FAQ | NC requires a licensed GC for projects of $40,000+ (G.S. 87-1). Homeowners check this before calling. Unlocks the "licensed" wording the banned-phrase check blocks today. |
| `insurance`, `license-insurance` | `insured`, `bonded` | About, FAQ "Are you licensed and insured?" | Second most common trust question. Never claimed until confirmed. |
| `years-in-business` | `yearsInBusiness` | About | Trust signal. Also unlocks "years of experience" wording. |
| `owner-bio` | `ownerName`, `ownerBio` (+ photo `src/assets/images/about/owner.jpg`) | About | People hire people. The single biggest trust gap on the site today. |
| `hours` | `hours` (days, opens, closes, label) | Footer (every page), Contact | Also feeds `openingHoursSpecification` JSON-LD, and must match the Google Business Profile exactly. |
| `response-time` | `responseTime`, e.g. "We reply within one business day." | Next to every form, thank-you page | Reassurance microcopy right where people decide to submit. Only promise what you can keep. |
| `faq-warranty` | `warranty` | FAQ, New Homes FAQs | Asked by nearly every new-home buyer. Unlocks the word "guarantee" if your terms use it. |
| `communication-method`, `faq-updates` | `communicationMethod` (texts? weekly calls? photo updates?) | Process page, FAQ | "No communication" is the #1 homeowner fear the site promises to solve. Be specific. |

## 2. Confirm wording 🔴

| `<Todo>` id | File | What to confirm |
|---|---|---|
| `process-confirm` | `src/data/process.ts` | The 5 steps (Consultation & site visit → Plan & budget → Contract & permits → Build with regular updates → Walkthrough & handover) match how you actually work. Edit text, then delete the `<Todo>` in `src/pages/process.astro`. |
| `faq-allowances` | `src/data/faqs.ts` (`budget-changes`) | How you handle allowances and change orders. Edit the answer, then remove its `todo` field. |
| `faq-lender` | `src/data/faqs.ts` (`lender`) | Whether you work with construction lenders / draw schedules. |
| `faq-permits` | `src/data/faqs.ts` (`permits`) | That Brewster pulls permits for clients (or how it works). |
| *(no id)* | `src/data/faqs.ts` (`need-licensed-gc`) | The $40,000 NC license threshold was checked against G.S. 87-1 (raised from $30,000 in 2023). Re-verify at nclbgc.org before launch. |
| *(no id)* | `src/data/business.ts` → `commitments` | Optional: 3 "What homeowners can expect" promises. The home page block stays hidden until you add them and stand behind them. |

## 3. Projects 🔴

| `<Todo>` id | What to do |
|---|---|
| `project-custom-home-pinnacle-in-progress` | Is the Pinnacle custom home (July 2026 progress) finished? 8 photos are in (Dec 2026); still need details (size, bed/bath, highlights). Then set `status: 'completed'` and fill the fields in `src/data/projects.ts`. |
| `project-custom-home-king-in-progress` | Same for the King custom home (March 2026 progress). 9 photos are in (Dec 2026); still need completion and details. |
| *(no id)* | **Completion dates** for the Pinnacle estate and the Mount Airy garage conversion (currently "Completed" / "Recent project"). Add `completedLabel` and `completedDate`. |
| *(no id)* | **Assumption to confirm:** the Pilot Mountain "covered deck rebuild" and "porch addition" posts are the *same* project (merged as `covered-deck-pilot-mountain`). If they are two projects, duplicate the entry in `projects.ts` and split the scope/photos. |

## 4. Photos (non-blocking, but the biggest visual upgrade)
Run `npm run images:report` for the live list. 23 slots, 0 filled today. See the folder `README.txt` files in `src/assets/images/`. Blur house numbers and plates first.

**Home hero photos (highest impact).** Until at least one exists, the home page shows the illustrated blueprint fallback. Wanted, in order (paths in `src/data/hero.ts`; see README → "Add hero photos"):
- [x] `projects/custom-estate-pinnacle/02-aerial-view.jpg` (added; house number on the porch post, plates and truck lettering blurred, `privacyCheck` removed). Give it a last look before launch.
- [x] `projects/custom-home-mount-airy/01-exterior-front.jpg`
- [x] `projects/custom-estate-pinnacle/03-great-room-vaulted-beams.jpg`
- [x] `projects/covered-deck-pilot-mountain/01-exterior-deck-stairs.jpg`
- `new-home-ararat/01-exterior-front.jpg` stays blocked from the hero by your instruction (`heroBlocked` in `src/data/hero.ts`). The house number has now been removed from the photo, and it shows on its project page.

**Hero assumptions to confirm** (decisions made while building; change them if you disagree):
- Mobile overlay: the spec's bottom-up gradient alone fell to about .6 navy behind the H1, which fails 4.5:1 over a bright photo. A second gradient follows the text block (≥ .9 navy behind text), so the photo shows above the text and the text always passes.
- Desktop: the spec's left-to-right overlay is kept exactly. All hero text stays in the left ~45% of the width, where that overlay passes 4.5:1 even over white. That is why the desktop H1 wraps to 4 lines.
- Photo mode uses a cream eyebrow and cream check icons (amber fails contrast over a bright photo). The illustration mode keeps amber.
- The slideshow pauses when the mouse rests anywhere over the hero (per the brief). A desktop visitor who parks the cursor there sees a still photo until they move it away.
- The blueprint's window glow pulses slowly and indefinitely (as specified). It is a subtle opacity change, not a blink. Remove the `bp-glow` animation in `src/styles/hero.css` if you want it static after the drawing finishes.
- Lighthouse on this build machine swings a lot between runs (even a near-empty page scored 90 to 99). Measure with `LH_RUNS=5 npm run lighthouse` or PageSpeed Insights after deploy.

## 5. Configuration 🔴 (environment variables, see `.env.example`)

| Variable / `<Todo>` id | Blocking? | What happens until it's set |
|---|---|---|
| `PUBLIC_SITE_URL` (real domain) | 🔴 yes | Canonicals, sitemap and JSON-LD point at a placeholder domain. The SEO audit fails the build. |
| `PUBLIC_FORM_ENDPOINT` / `form-endpoint` | 🔴 yes | Forms can't deliver leads (they show the phone/email fallback). Follow `docs/form-setup.md`. |
| `PUBLIC_CAL_URL` / `cal-url` | 🔴 yes (shown only on /schedule/) | /schedule/ shows "Call to schedule" + the estimate form. Follow `docs/scheduling-setup.md`. To launch without online booking, remove the `<Todo>` from `src/pages/schedule.astro`. |
| `PUBLIC_GA_ID` | no | No analytics. |
| `PUBLIC_GBP_REVIEW_URL` | no | "Leave a review" button stays hidden. |
| `PUBLIC_GBP_URL` | no | Not added to JSON-LD `sameAs`. |
| `PUBLIC_TURNSTILE_SITE_KEY` | no | Honeypot + timing + rate limit only (usually enough). |
| `NOTIFY_EMAIL` (Apps Script property) | confirm | Lead emails go to brewsterconstructionco@gmail.com. Confirm that's the right inbox. |

## 6. Brand (non-blocking)
- Logo files: `src/assets/images/logo/logo.svg` (+ `logo.png` ≥512px for search results). A clean typographic wordmark is used until then. Regenerate favicons afterwards (`npm run assets:static`).
- `og-default.jpg` (1200×630). A generated branded image is used until then.

## 7. Before launch (legal and verification)
- [ ] **Privacy policy and Terms** (`src/pages/privacy.astro`, `src/pages/terms.astro`) are templates. Have an attorney review, especially the SMS consent wording on the contact form.
- [ ] **Verify county mapping** for each town in `src/data/areas.ts` (each line is marked `// TODO: verify county`). Current: Surry: Mount Airy, Pilot Mountain, Ararat, Dobson, Elkin. Stokes: Pinnacle, King. Forsyth: Winston-Salem, Pfafftown, Lewisville, Clemmons. Yadkin: Yadkinville. King (partly Forsyth) and Elkin (partly Wilkes) carry a note on their pages.
- [ ] Read every area page once for local accuracy. They contain no landmarks or statistics, but you know these towns best.
- [ ] Confirm the budget ranges offered in the full contact form suit your projects (`src/components/EstimateForm.astro`).
