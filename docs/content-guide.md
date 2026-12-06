# Content guide

## Voice
Plain, confident, specific, local. Short sentences. Speak to the homeowner's real worries: budgets that shift, unclear timelines, no communication, unexpected costs.

**Do:** "We frame exterior walls with 2×6 lumber, which leaves room for more insulation."
**Don't:** "World-class solutions delivering synergy for your dream home."

## Never invent facts
- No reviews, star ratings, review counts, awards, "500+ homes", years in business, license numbers, team names, prices, timelines or guarantees unless they're real and recorded in `src/data/`.
- Unknown owner facts are `null` in `src/data/business.ts` and render through `<Todo>`. The production build fails while any remain (see TODO.md).
- The build also runs `scripts/banned-phrases.ts`, which fails on phrases like "award-winning", "#1", "best in", "5-star", "guarantee", or "licensed and insured" unless the data supports them.

## Privacy
- Never show house numbers, license plates or homeowner names in photos or copy.
- Don't name subcontractors or suppliers in copy. Material brands (Trex, Westbury, Delta) may be named factually as "we've built with", never implying endorsement or dealer status.

## Area pages
Each must stay genuinely useful and different:
- Only real geography you're certain of (county, neighboring towns, general character).
- No invented landmarks, subdivisions, statistics or neighbor testimonials.
- Real projects first; if none are in town, say which nearby towns we have built in.

## Where content lives
| What | File |
|---|---|
| Phone, email, standards, owner facts | `src/data/business.ts` |
| Services (copy, FAQs topic, cover image) | `src/data/services.ts` |
| Towns | `src/data/areas.ts` |
| Projects | `src/data/projects.ts` |
| FAQs | `src/data/faqs.ts` |
| Process steps | `src/data/process.ts` |
| "Behind the build" numbers | `src/data/stats.ts` |
| Reviews | `src/data/reviews.ts` |

## Photo alt text
Describe what's in the picture and where: "Covered deck with black aluminum railing on a brick home in Pilot Mountain, NC". Don't start with "Image of".
