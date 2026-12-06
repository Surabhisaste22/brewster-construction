# Local SEO checklist

For a service-area builder, the Google Business Profile (GBP) matters as much as the website. Work through this in order.

## 1. Google Business Profile
- [ ] Create or claim the profile at business.google.com with the business Google account.
- [ ] Business name exactly: **Brewster Construction** (no keywords stuffed into the name).
- [ ] Set it up as a **service-area business**: hide the street address; service areas = the 12 towns (Pinnacle, Pilot Mountain, Mount Airy, Ararat, King, Pfafftown, Winston-Salem, Lewisville, Clemmons, Dobson, Yadkinville, Elkin).
- [ ] Primary category: **General contractor**. Secondary: **Home builder**, **Remodeler** (add **Deck builder** if offered).
- [ ] Phone: **(336) 406-0013**. Website: `https://YOUR-DOMAIN/?utm_source=google&utm_medium=organic&utm_campaign=gbp`.
- [ ] Hours: the same hours shown on the website (once provided).
- [ ] Services: New home construction, Home additions, Renovations, Garage conversions, Decks & porches, each with a 1–2 sentence description.
- [ ] Description (750 characters max): plain, local, mention the 2×6 walls / insulated garage standard. No phone numbers or URLs in the text.
- [ ] Upload 10+ real project photos. Name files descriptively (`covered-deck-pilot-mountain.jpg`), strip GPS/EXIF location data, and blur house numbers and plates.
- [ ] Add the GBP URL to `PUBLIC_GBP_URL` and the review link to `PUBLIC_GBP_REVIEW_URL`, then redeploy.

## 2. NAP consistency
The name, phone and town must match **exactly** everywhere: website footer, JSON-LD, GBP, Facebook, Instagram and every citation.

```
Brewster Construction
Pinnacle, NC 27043
(336) 406-0013
```

## 3. First 5 reviews
- [ ] Make a short list of recent happy clients (Ararat, Mount Airy, Pilot Mountain, Pinnacle projects).
- [ ] Send each a personal text with the GBP review link. Don't offer incentives (against Google policy).
- [ ] Reply to every review within a few days.
- [ ] With permission, copy reviews into `src/data/reviews.ts` (see README). Star ratings and aggregate rating markup appear on the site only once real reviews exist (aggregate only at 5+).

## 4. Citations (same NAP everywhere)
- [ ] Facebook page: confirm phone, website, service area
- [ ] Instagram bio: website link
- [ ] Bing Places for Business (can import from GBP)
- [ ] Apple Business Connect
- [ ] BBB (bbb.org)
- [ ] Angi
- [ ] Houzz (great for photo portfolios)
- [ ] HomeAdvisor
- [ ] Nextdoor business page
- [ ] Local home builder associations covering Surry, Stokes, Forsyth and Yadkin counties (verify current associations and membership requirements)
- [ ] Mount Airy / Surry County chamber of commerce listings (verify)

## 5. Ongoing
- [ ] Post a GBP update with photos for every finished project (link to its `/projects/` page).
- [ ] Add each new project to `src/data/projects.ts` so the site and GBP tell the same story.
- [ ] Check Google Search Console monthly: indexing, queries, and any manual actions.
- [ ] Use UTM-tagged links in GBP posts so GA4 attributes leads correctly.
