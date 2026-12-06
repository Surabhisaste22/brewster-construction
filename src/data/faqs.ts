/**
 * FAQs. Answers are general and truthful. Owner-specific parts are flagged with `todo`
 * and render through <Todo> until resolved. Never state prices, timelines or warranty terms as fact.
 * Answers may contain simple trusted HTML (links, <strong>).
 */
import { business } from './business';
import { areas } from './areas';

export type FaqTopic =
  | 'general'
  | 'process'
  | 'cost'
  | 'permits'
  | 'new-homes'
  | 'additions-renovations'
  | 'decks-porches';

export interface Faq {
  id: string;
  topic: FaqTopic;
  q: string;
  a: string[];
  /** Owner must confirm/supply this part. Rendered as <Todo> after the answer. */
  todo?: { id: string; label: string };
  /** Show in the home page teaser (top 6) */
  home?: boolean;
}

export const topicLabels: Record<FaqTopic, string> = {
  general: 'General',
  process: 'Process & Timeline',
  cost: 'Cost & Budget',
  permits: 'Permits & Licensing',
  'new-homes': 'New Homes',
  'additions-renovations': 'Additions & Renovations',
  'decks-porches': 'Decks & Porches',
};

const townList = areas.map((a) => a.name);
const townSentence = `${townList.slice(0, -1).join(', ')} and ${townList[townList.length - 1]}`;

const licenseAnswer: string[] = business.licensed && business.licenseNumber
  ? [
      `Yes. Brewster Construction holds North Carolina general contractor license #${business.licenseNumber}. You can look up any contractor's license on the NC Licensing Board for General Contractors website.`,
    ]
  : [
      'North Carolina requires a licensed general contractor for projects above a set dollar threshold, and you can look up any contractor’s license on the <a href="https://nclbgc.org/" rel="noopener noreferrer" target="_blank">NC Licensing Board for General Contractors</a> website. Always ask a builder for their license number and proof of insurance before you sign.',
    ];

export const faqs: Faq[] = [
  // ---------- General ----------
  {
    id: 'who-are-you',
    topic: 'general',
    home: true,
    q: 'Who is Brewster Construction and where do you build?',
    a: [
      'Brewster Construction is a locally owned residential general contractor based in Pinnacle, NC. We build new custom homes, home additions, renovations, garage conversions, decks and covered porches across Surry, Stokes, Forsyth and Yadkin counties.',
    ],
  },
  {
    id: 'areas',
    topic: 'general',
    q: 'What areas do you serve?',
    a: [
      `We serve ${townSentence}, along with the rural communities around them. If you are nearby but do not see your town listed, call us at <a href="${business.phoneHref}">${business.phone}</a> and ask.`,
    ],
  },
  {
    id: 'licensed',
    topic: 'general',
    q: 'Are you licensed and insured?',
    a: licenseAnswer,
    todo: business.licensed && business.insured !== null
      ? undefined
      : { id: 'license-insurance', label: 'Owner: NC GC license number and insured/bonded status' },
  },
  {
    id: 'free-estimates',
    topic: 'general',
    home: true,
    q: 'Do you offer free estimates?',
    a: [
      'Yes. Estimates are free and there is no obligation. Call us, or send a few details through our estimate form, and we will set up a time to talk about your project.',
    ],
  },
  {
    id: 'get-started',
    topic: 'general',
    home: true,
    q: 'How do I get started?',
    a: [
      `Call <a href="${business.phoneHref}">${business.phone}</a> or <a href="/contact/">request a free estimate</a> online. Tell us a little about your project and your property. From there we set up a consultation and site visit, so we can see what you are working with and talk through your goals.`,
    ],
  },

  // ---------- Cost & Budget ----------
  {
    id: 'cost-custom-home',
    topic: 'cost',
    home: true,
    q: 'How much does it cost to build a custom home in North Carolina?',
    a: [
      'There is no honest single number, because the cost depends on choices that are unique to your home. The biggest drivers are size and layout, site and lot work (clearing, grading, driveway, utilities), foundation type, septic and well if you are off public water and sewer, the level of finishes, and permit and inspection fees.',
      'The best way to get a real number is a consultation. We walk the lot, talk through your plans and finishes, and put together an estimate based on your actual project rather than a per-square-foot guess.',
    ],
  },
  {
    id: 'cost-addition',
    topic: 'cost',
    q: 'How much does a home addition, garage conversion or deck rebuild cost?',
    a: [
      'It depends on the scope. For an addition, the main factors are size, foundation, how the roof ties in and whether you are adding plumbing. For a garage conversion, plumbing, heating and cooling, insulation and flooring drive the cost. For a deck, size, height, materials (composite or wood), railing type and whether you add a roof make the biggest difference.',
      'We price every project after a site visit so the estimate reflects your house, not an average.',
    ],
  },
  {
    id: 'budget-changes',
    topic: 'cost',
    q: 'How do you handle budget changes and allowances?',
    a: [
      'An allowance is a set amount in your budget for items you will choose later, such as light fixtures, tile or countertops. If you choose something that costs more or less than the allowance, the difference is adjusted. Changes to the scope after the contract is signed are handled in writing, so you can see the cost before the work is done.',
    ],
    todo: { id: 'faq-allowances', label: 'Owner: confirm how you handle allowances and change orders' },
  },
  {
    id: 'lender',
    topic: 'cost',
    q: 'Can you work with my lender or draw schedule?',
    a: [
      'Many new homes and larger projects are paid for with a construction loan, where the lender releases money in stages (draws) as work is completed and inspected. Let us know early if you are financing your project so the schedule and paperwork line up with your lender.',
    ],
    todo: { id: 'faq-lender', label: 'Owner: confirm experience working with construction lenders and draw schedules' },
  },

  // ---------- Process & Timeline ----------
  {
    id: 'how-long',
    topic: 'process',
    home: true,
    q: 'How long does it take to build a custom home?',
    a: [
      'It varies with the size and complexity of the home, site conditions, how quickly design decisions are made, permit and inspection scheduling, material lead times and weather. We will give you a realistic schedule for your specific home once the plans and scope are set, and keep you updated as the build moves along.',
    ],
  },
  {
    id: 'process',
    topic: 'process',
    q: 'What is the process from first call to move-in?',
    a: [
      'Our process has five steps: a consultation and site visit; a plan and budget; a written contract and permits; the build, with regular updates; and a final walkthrough and handover. You can read more about each step on our <a href="/process/">process page</a>.',
    ],
  },
  {
    id: 'finishes',
    topic: 'process',
    q: 'Can I choose my own finishes, cabinets and fixtures?',
    a: [
      'Yes. Custom is the point. You choose the finishes that fit how you live and what you love. Our homes have included oak cabinetry and custom millwork, custom tile work, built-in shelving, tongue-and-groove porch ceilings and Delta plumbing fixtures, and we will help you decide where your budget does the most.',
    ],
  },
  {
    id: 'updates',
    topic: 'process',
    q: 'How will you keep me updated during the build?',
    a: business.communicationMethod
      ? [business.communicationMethod]
      : [
          'You should never have to wonder what is happening on your job. We keep you updated on progress and on any decisions coming up, and you can always call us with questions.',
        ],
    todo: business.communicationMethod ? undefined : { id: 'faq-updates', label: 'Owner: describe how you actually update clients (texts, calls, photos, frequency)' },
  },

  // ---------- Permits & Licensing ----------
  {
    id: 'permits',
    topic: 'permits',
    q: 'Do I need a permit for an addition, deck or garage conversion?',
    a: [
      'In most cases, yes. Additions, garage conversions and most decks require a building permit in North Carolina, and covered decks and anything with new plumbing or electrical almost always do. Permits are issued by your county or town inspections office, and the work is inspected at set stages. We help you through the process so the work is done to code.',
    ],
    todo: { id: 'faq-permits', label: 'Owner: confirm that Brewster pulls the permits for clients' },
  },
  {
    id: 'need-licensed-gc',
    topic: 'permits',
    q: 'Do I need a licensed general contractor in NC?',
    a: [
      'North Carolina law requires a licensed general contractor for any project where the total cost is $40,000 or more (N.C. General Statute <a href="https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_87/GS_87-1.html" rel="noopener noreferrer" target="_blank">§ 87-1</a>). Licenses are issued by the <a href="https://nclbgc.org/" rel="noopener noreferrer" target="_blank">NC Licensing Board for General Contractors</a>, where you can look up any contractor. Even on smaller jobs, it is wise to hire a contractor who carries insurance and pulls the proper permits.',
    ],
  },

  // ---------- New Homes / building quality ----------
  {
    id: 'standard-not-upgrade',
    topic: 'new-homes',
    home: true,
    q: 'What does “standard, not upgrade” mean for your homes?',
    a: [
      'Some builders charge extra for things that make a home more comfortable to live in. In our new homes, three of those come standard: 2×6 exterior walls, sound insulation where it matters most, and insulated garages. You do not have to ask for them or pay to upgrade to them.',
    ],
  },
  {
    id: 'why-2x6',
    topic: 'new-homes',
    q: 'Why 2×6 exterior walls?',
    a: [
      'A 2×6 wall is deeper than a standard 2×4 wall (about 5½ inches of cavity instead of 3½), which leaves room for more insulation. More insulation in the walls generally helps a home hold its temperature, which can make it more comfortable and help with heating and cooling. Deeper walls are also sturdier and give more room for plumbing and wiring.',
    ],
  },
  {
    id: 'own-lot',
    topic: 'new-homes',
    q: 'Can you build on my land?',
    a: [
      'Yes. Most of the homes we build are on land our clients already own. We walk the lot first to look at access, slope, utilities, well and septic, and anything else that affects the plan or the budget.',
    ],
  },
  {
    id: 'warranty',
    topic: 'new-homes',
    q: 'Do you offer a warranty?',
    a: business.warranty
      ? [business.warranty]
      : ['Ask us about warranty coverage during your consultation. Warranty terms will be spelled out in writing in your contract.'],
    todo: business.warranty ? undefined : { id: 'faq-warranty', label: 'Owner: provide warranty terms' },
  },

  // ---------- Additions & Renovations ----------
  {
    id: 'garage-conversion',
    topic: 'additions-renovations',
    q: 'What is a garage conversion, and is it worth it?',
    a: [
      'A garage conversion turns an existing garage into finished living space, such as a bedroom, suite, office or den. Because the foundation, walls and roof are already there, it can add space with less disruption than an addition. The trade-off is losing parking and storage.',
      'On our <a href="/projects/garage-conversion-mount-airy/">Mount Airy garage conversion</a>, the work included a new floor system framed for plumbing, a full bathroom and sink, the original wood siding salvaged and reinstalled on the new exterior wall, a mini-split for heating and cooling, 5" pine hardwood floors, bathroom tile and oak cabinetry.',
    ],
  },
  {
    id: 'match-existing',
    topic: 'additions-renovations',
    q: 'Will an addition match my existing house?',
    a: [
      'That is the goal. We plan the tie-in between new and existing construction first, including rooflines, floor heights, siding and trim. Where possible we match existing materials, and in some cases we can salvage and reuse them, as we did with the wood siding on our Mount Airy garage conversion.',
    ],
  },
  {
    id: 'stay-home',
    topic: 'additions-renovations',
    q: 'Can we live at home during an addition or renovation?',
    a: [
      'Usually, yes. We plan the work to keep the disruption as small as possible, protect the parts of the home next to the work area, and let you know ahead of time about anything that affects water, power or access. For major kitchen or bathroom work, we will talk through what it means for your daily routine.',
    ],
  },

  // ---------- Decks & Porches ----------
  {
    id: 'trex-vs-wood',
    topic: 'decks-porches',
    q: 'Trex vs. wood decking: what’s the difference?',
    a: [
      'Pressure-treated wood costs less up front, but it needs regular cleaning and sealing or staining, and boards can split, warp or splinter over time. Composite decking such as Trex costs more initially, does not need staining or sealing, and resists rot and splitting. Composite still needs an occasional cleaning. We have built with Trex composite decking, including on our Pilot Mountain covered deck.',
    ],
  },
  {
    id: 'rebuild-deck',
    topic: 'decks-porches',
    q: 'Can you rebuild or cover my existing deck?',
    a: [
      'Yes. In Pilot Mountain we removed an existing deck and rebuilt it bigger, with a covered roof, a vaulted tongue-and-groove ceiling, Trex decking and Westbury aluminum railing. See the <a href="/projects/covered-deck-pilot-mountain/">Pilot Mountain covered deck project</a>. After we look at your deck’s framing, footings and how it attaches to the house, we will tell you honestly whether it makes more sense to repair, cover or rebuild.',
    ],
  },
  {
    id: 'covered-deck',
    topic: 'decks-porches',
    q: 'What goes into adding a roof over a deck?',
    a: [
      'A covered deck needs framing that can carry the roof, a proper tie-in to the house, roofing and gutters to move water away, and a finished ceiling. Many homeowners also add lighting and a ceiling fan. It nearly always requires a permit. The result is an outdoor room you can use in rain or summer sun.',
    ],
  },
];

export const faqsByTopic = (topic: FaqTopic) => faqs.filter((f) => f.topic === topic);
export const homeFaqs = () => faqs.filter((f) => f.home).slice(0, 6);

/** Per-area FAQs, generated from area data. Generic and truthful. */
export function areaFaqs(area: { name: string; county: string; isHome?: boolean; focusText: string }): Faq[] {
  return [
    {
      id: `build-in-${area.name}`,
      topic: 'general',
      q: `Do you build in ${area.name}?`,
      a: [
        area.isHome
          ? `Yes. ${area.name} is our home base. We build new homes, additions, renovations, garage conversions and decks here and across ${area.county} County.`
          : `Yes. ${area.name} is part of our regular service area. We build new homes, additions, renovations, garage conversions and decks in ${area.name} and across ${area.county} County.`,
      ],
    },
    {
      id: `permit-in-${area.name}`,
      topic: 'permits',
      q: `Do I need a permit in ${area.county} County?`,
      a: [
        `Most new homes, additions, garage conversions and decks need a building permit. Depending on where your property is, permits come from ${area.county} County inspections or your town’s inspections office. Check with ${area.county} County permitting for current requirements and fees; we help you through the process as part of your project.`,
      ],
    },
    {
      id: `projects-near-${area.name}`,
      topic: 'general',
      q: `What types of projects do you do near ${area.name}?`,
      a: [area.focusText],
    },
  ];
}
