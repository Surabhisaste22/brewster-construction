/**
 * Services. Each entry generates /services/<slug>/.
 * Copy is plain and truthful: no prices, timelines or guarantees.
 */
import type { ProjectType } from './projects';

export interface Section {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface Service {
  slug: string;
  name: string;
  navLabel: string;
  /** Short noun for CTAs: "Planning a {ctaNoun} in {Town}?" */
  ctaNoun: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  benefit: string;
  cover: { project: string; file: string; alt: string };
  intro: string[];
  included: string[];
  approach: Section;
  sections: Section[];
  projectTypes: ProjectType[];
  faqTopic: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  /** Brand names Brewster has built with (factual, not endorsement) */
  materials?: string[];
}

export const services: Service[] = [
  {
    slug: 'new-home-construction',
    name: 'New Home Construction',
    navLabel: 'New Homes',
    ctaNoun: 'new home',
    h1: 'New Home Construction in Mount Airy, Pilot Mountain & Surrounding NC',
    seoTitle: 'New Home Construction in Surry County NC | Brewster',
    seoDescription:
      'Custom new homes in Mount Airy, Pilot Mountain, Pinnacle and across Surry County NC, with 2×6 walls and insulated garages as standard. Get a free estimate.',
    benefit: 'Custom homes on your lot, built with 2×6 walls and insulated garages as standard.',
    cover: {
      project: 'custom-estate-pinnacle',
      file: '01-exterior-front.jpg',
      alt: 'Modern farmhouse custom home built by Brewster Construction in Pinnacle, NC',
    },
    intro: [
      'Building a new home is the biggest project most families ever take on. Brewster Construction builds custom homes across Surry, Stokes, Forsyth and Yadkin counties, from a 1,800 square foot three-bedroom in Ararat to a 5,894 square foot estate in Pinnacle. Every one is planned around the people who will live in it.',
      'You bring the lot, the ideas and the wish list. We help turn that into a clear scope and a build you can follow from the first site visit to the final walkthrough. And some things are not up for negotiation: 2×6 exterior walls, sound insulation where it matters most and an insulated garage come standard in our new homes, not as upgrades.',
    ],
    included: [
      'Site visit and a walk of your lot before anything is priced',
      'Help coordinating plans and design decisions',
      'A written scope with materials, finishes and allowances spelled out',
      'Permits and inspections through your county or town',
      'Foundation, framing, roofing, mechanicals and finishes',
      'Coordination of every trade and supplier on the job',
      '2×6 exterior walls, sound insulation and an insulated garage, standard',
      'Custom cabinetry, millwork, tile and trim details',
      'Final walkthrough together before handover',
    ],
    approach: {
      heading: 'How we approach a new home',
      paragraphs: [
        'A custom home is hundreds of decisions made in the right order. Our job is to keep them in order. We start with how you live: how many bedrooms, where the kitchen sits, whether you want a covered porch facing the view, how much storage the garage needs. From there we put the scope in writing so the budget is built on real choices, not guesses.',
        'During the build, one team coordinates the work. On our Pinnacle estate that meant bringing together 65 trades and suppliers, 140 yards of concrete and more than 470 tons of stone. You should not have to manage any of that yourself, and you should always know what is happening next.',
      ],
    },
    sections: [
      {
        heading: 'What sits behind the walls',
        paragraphs: [
          'The parts of a house you never see decide how it feels to live in. That is why we frame exterior walls with 2×6 lumber instead of 2×4. The deeper wall cavity leaves room for more insulation. We add sound insulation in the walls where quiet matters most, and we insulate the garage so the space next to your living area is not a cold, bare shell.',
          'These are standard in our new homes. You do not have to know to ask for them.',
        ],
      },
      {
        heading: 'Details that make it yours',
        paragraphs: [
          'Custom means the finishes are your choice. Our homes have included oak cabinetry and custom millwork, a great-room tray ceiling built from custom millwork, tongue-and-groove porch ceilings, black walnut beams, custom tile work, built-in shelving and Delta plumbing fixtures. We will help you decide where the budget does the most for you.',
        ],
      },
      {
        heading: 'Building on your lot',
        paragraphs: [
          'Most of our new homes are built on land our clients already own, from rural acreage in Surry and Stokes counties to lots closer to Winston-Salem. Site work can change a budget a lot: slope, access, well and septic, driveway length and foundation type all play a part. That is why we walk the property before we price anything.',
          'If you are still looking for land, we are happy to talk through what to look for in a lot before you buy.',
        ],
      },
    ],
    projectTypes: ['new-home'],
    faqTopic: 'new-homes',
    primaryKeyword: 'new home construction Surry County NC',
    secondaryKeywords: ['custom home builder Mount Airy NC', 'custom home builder Pilot Mountain NC', 'home builder Pinnacle NC'],
  },
  {
    slug: 'home-additions',
    name: 'Home Additions',
    navLabel: 'Additions',
    ctaNoun: 'home addition',
    h1: 'Home Additions in Winston-Salem, Mount Airy & Surrounding NC',
    seoTitle: 'Home Additions in Winston-Salem & Clemmons NC | Brewster',
    seoDescription:
      'Room, garage and porch additions in Winston-Salem, Clemmons, Lewisville, Mount Airy and nearby NC, built to match your home. Get a free estimate today.',
    benefit: 'More room without moving, built to match the house you already love.',
    cover: {
      project: 'covered-deck-pilot-mountain',
      file: '02-covered-deck-seating.jpg',
      alt: 'Covered porch addition with a tongue-and-groove vaulted ceiling in Pilot Mountain, NC',
    },
    intro: [
      'Sometimes the right house just needs more room. A home addition gives you the extra bedroom, the bigger living space or the covered outdoor room you need without leaving the neighborhood, the school district or the land you love.',
      'Brewster Construction builds additions for homeowners in Winston-Salem, Clemmons, Lewisville and Pfafftown, and across Surry, Stokes and Yadkin counties. The goal is always the same: an addition that looks like it was part of the original house, built with as little disruption to your daily life as we can manage.',
    ],
    included: [
      'Site visit to look at the existing structure, roofline and foundation',
      'Help with plans that tie the addition into your current layout',
      'Permits and inspections through your county or town',
      'Foundation, framing, roof tie-in and exterior finishes',
      'Plumbing, electrical and heating and cooling for the new space',
      'Matching siding, trim and roof materials where possible',
      'Interior finishes: flooring, drywall, trim, paint and cabinetry',
      'A clean, organized jobsite while you live in the home',
    ],
    approach: {
      heading: 'How we approach an addition',
      paragraphs: [
        'The hard part of an addition is the seam where new meets old. Rooflines, floor heights, siding and trim all have to line up, inside and out. We look closely at the existing house before we design anything, and we plan the tie-in first, not last.',
        'On our Pilot Mountain project, we finished the rebuilt, covered deck with board-and-batten siding and a tongue-and-groove ceiling so it reads as part of the house. On a Mount Airy garage conversion, we pulled the original wood siding off, saved it, and reinstalled it on the new exterior wall. That same care goes into every addition.',
      ],
    },
    sections: [
      {
        heading: 'Common additions we build',
        paragraphs: ['Every house is different, but most additions start from one of these needs:'],
        list: [
          'Bedroom or primary suite additions',
          'Family room or great-room expansions',
          'Garage additions, insulated so the space is usable year-round',
          'Covered porches and screened outdoor rooms',
          'Bump-outs to enlarge a kitchen or bathroom',
        ],
      },
      {
        heading: 'Living at home during the work',
        paragraphs: [
          'Most families stay in the house while we build an addition. We plan the work so the noisiest and messiest steps happen before we open into the existing home, protect the rooms next to the work area, and talk with you ahead of time about anything that affects water, power or access.',
        ],
      },
      {
        heading: 'Permits and planning',
        paragraphs: [
          'Additions almost always need a building permit, and some properties have setback, septic or HOA rules that affect where and how big you can build. We help you work through those questions early, so the plan you fall in love with is one that can actually be built.',
        ],
      },
    ],
    projectTypes: ['addition', 'deck-porch'],
    faqTopic: 'additions-renovations',
    primaryKeyword: 'home addition contractor Winston-Salem NC',
    secondaryKeywords: ['home addition Clemmons NC', 'home addition Lewisville NC', 'room addition Surry County NC'],
  },
  {
    slug: 'renovations',
    name: 'Home Renovations',
    navLabel: 'Renovations',
    ctaNoun: 'renovation',
    h1: 'Home Renovations in Mount Airy, Winston-Salem & Surrounding NC',
    seoTitle: 'Home Renovation Contractor Mount Airy NC | Brewster',
    seoDescription:
      'Kitchen, bath and whole-home renovations in Mount Airy, Pfafftown, Winston-Salem and nearby NC, with oak cabinetry and custom tile. Free estimates.',
    benefit: 'Kitchens, baths and whole-home updates with oak millwork and custom tile.',
    cover: {
      project: 'garage-conversion-mount-airy',
      file: '02-bathroom-oak-vanity.jpg',
      alt: 'Renovated bathroom with an oak vanity and gray brick-pattern tile in Mount Airy, NC',
    },
    intro: [
      'A renovation lets you keep the house and the location you chose while fixing the parts that no longer work. Brewster Construction renovates kitchens, bathrooms and whole homes in Mount Airy, Pilot Mountain, Pfafftown, Winston-Salem and the surrounding towns.',
      'We bring the same craftsmanship we put into our new homes: oak cabinetry and custom millwork, custom tile, built-in shelving and careful trim work. And we bring a clear scope, so you know what will change, what it involves and what decisions are coming before the first wall opens up.',
    ],
    included: [
      'Walkthrough of the existing space and how you want to use it',
      'A written scope with finishes and allowances spelled out',
      'Permits and inspections where the work requires them',
      'Demolition and careful protection of the rest of the home',
      'Framing changes, plumbing, electrical and heating and cooling updates',
      'Cabinetry, including oak cabinetry and custom millwork',
      'Custom tile work for floors, showers and backsplashes',
      'Flooring, trim, built-in shelving and paint',
    ],
    approach: {
      heading: 'How we approach a renovation',
      paragraphs: [
        'Older homes hide surprises. We cannot promise there will be none, but we can look hard before we price, tell you what we see, and explain how we will handle anything that turns up once walls are open. Clear communication matters more in a renovation than anywhere else.',
        'Our Mount Airy garage conversion is a good example of the work: a new floor system framed to carry plumbing, a full bathroom with an oak vanity and tile floor, 5" pine hardwood, oak cabinetry and stained oak trim, all inside an existing structure.',
      ],
    },
    sections: [
      {
        heading: 'Kitchens',
        paragraphs: [
          'A kitchen renovation can be as simple as new cabinets and counters or as involved as moving walls and plumbing. We build kitchens around how you cook and gather, with cabinetry, islands, tile backsplashes and lighting chosen to fit the rest of the house.',
        ],
      },
      {
        heading: 'Bathrooms',
        paragraphs: [
          'From a hall bath refresh to a full primary bathroom, we handle the plumbing, tile, vanities and fixtures. Our recent work includes oak vanities with matching wall cabinets, double vanities and custom tile floors and showers.',
        ],
      },
      {
        heading: 'Whole-home and flooring updates',
        paragraphs: [
          'Some homes need more than one room. We can plan a whole-home renovation in phases or all at once, including flooring, trim, paint, built-ins and layout changes. If you are not sure where to start, a site visit is the best first step.',
        ],
      },
    ],
    projectTypes: ['renovation', 'garage-conversion'],
    faqTopic: 'additions-renovations',
    primaryKeyword: 'home renovation contractor Pfafftown NC',
    secondaryKeywords: ['kitchen renovation Mount Airy NC', 'bathroom remodel Winston-Salem NC', 'remodeling contractor Surry County NC'],
  },
  {
    slug: 'garage-conversions',
    name: 'Garage Conversions',
    navLabel: 'Garage Conversions',
    ctaNoun: 'garage conversion',
    h1: 'Garage Conversions in Mount Airy, Pilot Mountain & Surrounding NC',
    seoTitle: 'Garage Conversion in Mount Airy, NC | Brewster Construction',
    seoDescription:
      'Turn your garage into a bedroom, suite or living space with plumbing, mini-split and finished flooring. See our Mount Airy conversion. Free estimates.',
    benefit: 'Turn an unused garage into a bedroom, suite or living space.',
    cover: {
      project: 'garage-conversion-mount-airy',
      file: '01-living-area-stone-wall.jpg',
      alt: 'Garage converted to a living area with a stone accent wall in Mount Airy, NC',
    },
    intro: [
      'A garage conversion is one of the most practical ways to add living space. The foundation, roof and walls are already there, so the work goes into turning that shell into a comfortable, finished room: a guest suite, a space for an aging parent, a home office or a den.',
      'Brewster Construction converts garages in Mount Airy, Pilot Mountain, Dobson, Elkin and across Surry, Stokes, Forsyth and Yadkin counties. Our Mount Airy conversion turned an open 400 square foot garage into a living area with a full bathroom, a wet bar and its own heating and cooling.',
    ],
    included: [
      'Site visit to check the slab, framing, roof and existing openings',
      'Permits and inspections for the change of use',
      'A new floor system where needed, framed to carry plumbing',
      'Framing in the garage door opening with a finished exterior wall',
      'Insulation, drywall and trim',
      'Bathroom or wet-bar plumbing',
      'Ductless mini-split heating and cooling',
      'Flooring, cabinetry and finishes',
    ],
    approach: {
      heading: 'What a real conversion involves: our Mount Airy project',
      paragraphs: [
        'Here is exactly what we did on the 400 square foot garage in Mount Airy. We framed a new floor system designed to accommodate plumbing, which also brought the floor up to the level of a finished room. We added a sink and a full bathroom with a one-piece shower, an oak vanity with a matching wall cabinet and a brick-pattern tile floor.',
        'The garage door opening became a newly framed exterior wall. Instead of patching in new siding, we salvaged the existing wood siding and reinstalled it, so the outside still matches the house. A new mini-split handles heating and cooling. Inside, 5" pine hardwood runs throughout, with oak cabinetry for storage, stained oak window trim and a natural stone accent wall.',
      ],
    },
    sections: [
      {
        heading: 'Is a garage conversion worth it?',
        paragraphs: [
          'It depends on how you will use the space and what you give up. You gain finished, heated and cooled square footage inside your existing footprint, often for less disruption than an addition. You lose covered parking and storage, so it is worth thinking through where cars, tools and seasonal items will go.',
          'If you are weighing a conversion against an addition, we can walk both options with you on a site visit.',
        ],
      },
      {
        heading: 'Plan for plumbing, comfort and code',
        paragraphs: [
          'The three things that most often catch homeowners off guard are plumbing, heating and cooling, and permits. Adding a bathroom means getting water and drains to the space. Garages are usually not on the home’s heating and cooling system, which is why a mini-split is a common fit. And turning a garage into living space is a change that generally needs a permit and inspections, so it is done right the first time.',
        ],
      },
    ],
    projectTypes: ['garage-conversion'],
    faqTopic: 'additions-renovations',
    primaryKeyword: 'garage conversion Mount Airy NC',
    secondaryKeywords: ['garage to bedroom conversion NC', 'garage conversion Surry County', 'in-law suite garage conversion'],
  },
  {
    slug: 'decks-porches',
    name: 'Decks & Porches',
    navLabel: 'Decks & Porches',
    ctaNoun: 'deck',
    h1: 'Deck Builder in Pilot Mountain, Mount Airy & Surrounding NC',
    seoTitle: 'Deck Builder in Pilot Mountain, NC | Brewster Construction',
    seoDescription:
      'Covered decks, porches and composite deck rebuilds in Pilot Mountain & Surry County. Trex decking, aluminum railing. Call (336) 406-0013.',
    benefit: 'Covered decks, porches and rebuilds with low-maintenance composite.',
    cover: {
      project: 'covered-deck-pilot-mountain',
      file: '01-exterior-deck-stairs.jpg',
      alt: 'Elevated covered deck with black aluminum railing on a brick home in Pilot Mountain, NC',
    },
    intro: [
      'A good deck or covered porch becomes the room you use most from spring to fall. Brewster Construction builds new decks, covered porches and outdoor living spaces, and rebuilds tired decks bigger and better, across Pilot Mountain, Mount Airy, Pinnacle, King and the rest of Surry, Stokes, Forsyth and Yadkin counties.',
      'On a recent Pilot Mountain project we tore out an existing deck and rebuilt it larger, with extra space for entertaining and a covered roof finished in a vaulted tongue-and-groove ceiling. It is a good picture of what we like to build: outdoor space that feels finished, not tacked on.',
    ],
    included: [
      'Site visit to check the existing deck, ledger, footings and access',
      'Removal of an old deck when you are rebuilding',
      'Permits and inspections',
      'Footings, framing and composite or wood decking',
      'Aluminum or wood railing',
      'Covered roofs with vaulted or flat tongue-and-groove ceilings',
      'Stairs, landings and lower-level patios',
      'Electrical, lighting, ceiling fans and gutters',
    ],
    approach: {
      heading: 'Our Pilot Mountain covered deck rebuild',
      paragraphs: [
        'The homeowners had a deck that was too small and fully exposed to the weather. We removed it and rebuilt it bigger, then covered it with a roof finished underneath in tongue-and-groove wood over a vaulted ceiling. Recessed lights and a ceiling fan make it usable into the evening, and board-and-batten siding gives the wall a finished look.',
        'The deck surface is Trex composite (Trex Signature in Ocracoke), with Westbury black aluminum railing. A wide composite staircase with a landing leads down to a lower covered patio. Gutters and electrical were part of the job, so the space works as well as it looks.',
      ],
    },
    sections: [
      {
        heading: 'Composite vs. wood decking',
        paragraphs: [
          'Pressure-treated wood costs less up front and has a classic look, but it needs regular cleaning, sealing or staining, and boards can split, warp or splinter over time. Composite decking such as Trex costs more initially, but it does not need staining or sealing and resists splitting and rot. It still needs an occasional cleaning.',
          'We will talk through both with you. Many homeowners choose composite for the surface and railing they touch every day, especially on a covered deck they plan to use for years.',
        ],
      },
      {
        heading: 'Covered decks and porches',
        paragraphs: [
          'Adding a roof turns a deck into an outdoor room you can use in the rain and the summer sun. A covered deck has to tie into the house properly, carry the roof load and shed water away from the home. We handle the framing, roofing, gutters and ceiling finish, including tongue-and-groove ceilings like the ones on our Ararat and Pilot Mountain projects.',
        ],
      },
      {
        heading: 'Can you rebuild my existing deck?',
        paragraphs: [
          'Yes. If your deck is worn out, too small or not safe, we can remove it and build a new one, often larger and with a roof. In some cases parts of the existing structure can be reused, but we will tell you honestly after we look at the framing, footings and how the deck attaches to the house.',
        ],
      },
    ],
    projectTypes: ['deck-porch'],
    faqTopic: 'decks-porches',
    primaryKeyword: 'deck builder Pilot Mountain NC',
    secondaryKeywords: ['covered deck builder Surry County', 'porch builder Mount Airy NC', 'Trex deck installation NC'],
    materials: ['Trex', 'Westbury'],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
