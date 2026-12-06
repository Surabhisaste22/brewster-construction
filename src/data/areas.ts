/**
 * Service areas. Each generates /service-areas/<slug>/.
 * Geography is kept to what is certain (county, neighboring towns, general character).
 * No invented landmarks, subdivisions, statistics or testimonials.
 */

export interface Area {
  slug: string;
  name: string;
  county: string; // TODO: verify county (owner/editor to confirm before launch)
  countyNote?: string;
  isHome?: boolean;
  intro: string[];
  /** What people near here typically ask us to build. Phrased as typical needs, not statistics. */
  focusText: string;
  focusServices: string[];
  /** Neighboring area slugs, nearest first */
  nearby: string[];
  /** Towns with projects to show if none exist in-town, nearest first */
  projectTowns: string[];
  primaryKeyword: string;
}

export const areas: Area[] = [
  {
    slug: 'pinnacle-nc',
    name: 'Pinnacle',
    county: 'Stokes', // TODO: verify county
    isHome: true,
    intro: [
      'Pinnacle is home base for Brewster Construction. We are a locally owned builder here in Stokes County, and many of our projects are a short drive from where we live and work. When you call us about a build in Pinnacle, you are talking to neighbors.',
      'Pinnacle is a rural community, and most homes here sit on land with room to spread out. That shapes how we build: we look carefully at driveways, slope, well and septic, and how a house sits on the lot before we price anything. Our Pinnacle custom estate, a 5,894 square foot modern farmhouse, is a good example of what that care looks like on a large rural site.',
    ],
    focusText:
      'Around Pinnacle, homeowners most often ask us about custom homes on their own land, covered porches and decks that take advantage of the views, and additions that give a growing family more room without leaving the property.',
    focusServices: ['new-home-construction', 'decks-porches', 'home-additions'],
    nearby: ['pilot-mountain-nc', 'king-nc', 'ararat-nc', 'mount-airy-nc'],
    projectTowns: ['Pinnacle'],
    primaryKeyword: 'custom home builder Pinnacle NC',
  },
  {
    slug: 'pilot-mountain-nc',
    name: 'Pilot Mountain',
    county: 'Surry', // TODO: verify county
    intro: [
      'Pilot Mountain sits right next door to our home base in Pinnacle, so it is one of the towns we know best. We build custom homes, additions, renovations and outdoor living spaces for homeowners in and around town.',
      'Homes around Pilot Mountain range from in-town houses to properties on rural land in Surry County, and many owners want outdoor space that makes the most of the setting. Our recent Pilot Mountain project is a perfect example: we removed a small, exposed deck on a brick home and rebuilt it bigger, with a covered roof, a vaulted tongue-and-groove ceiling, Trex decking and Westbury aluminum railing.',
    ],
    focusText:
      'Near Pilot Mountain we are most often asked to build or rebuild decks and covered porches, add living space to existing homes, and build new custom homes on family land.',
    focusServices: ['decks-porches', 'home-additions', 'new-home-construction'],
    nearby: ['pinnacle-nc', 'ararat-nc', 'mount-airy-nc', 'king-nc'],
    projectTowns: ['Pilot Mountain'],
    primaryKeyword: 'custom home builder Pilot Mountain NC',
  },
  {
    slug: 'mount-airy-nc',
    name: 'Mount Airy',
    county: 'Surry', // TODO: verify county
    intro: [
      'Mount Airy is the largest town in Surry County and one of the places we build most. We have completed both a new custom home and a garage conversion here, so we know the kinds of homes and lots you will find in and around town.',
      'In 2026 we finished a three-bedroom, single-story custom home in Mount Airy on a rural lot, with sage-gray board-and-batten, an oak front door and a great-room tray ceiling built with custom millwork. We also converted an open 400 square foot garage into living space with a full bathroom, mini-split heating and cooling, pine hardwood floors and the original wood siding salvaged and reinstalled.',
    ],
    focusText:
      'Around Mount Airy we are often asked about new custom homes, garage conversions that add a bedroom or suite, and renovations that update older homes with new kitchens, baths and flooring.',
    focusServices: ['new-home-construction', 'garage-conversions', 'renovations'],
    nearby: ['ararat-nc', 'pilot-mountain-nc', 'dobson-nc', 'pinnacle-nc'],
    projectTowns: ['Mount Airy'],
    primaryKeyword: 'custom home builder Mount Airy NC',
  },
  {
    slug: 'ararat-nc',
    name: 'Ararat',
    county: 'Surry', // TODO: verify county
    intro: [
      'Ararat is a rural community in Surry County, not far from our home base in Pinnacle. It is the kind of place where people build on family land and want a home that will last for decades.',
      'We completed a new home in Ararat in August 2026: more than 1,800 square feet with three bedrooms, two bathrooms and an attached two-car garage. It has our standard 2×6 exterior walls, sound insulation where it matters most and an insulated garage, plus a covered front porch, a covered rear deck, tongue-and-groove porch ceilings and a navy kitchen island.',
    ],
    focusText:
      'In and around Ararat, homeowners usually come to us for new homes on their own land, covered porches and decks, and additions to farmhouses and family homes.',
    focusServices: ['new-home-construction', 'decks-porches', 'home-additions'],
    nearby: ['pilot-mountain-nc', 'mount-airy-nc', 'pinnacle-nc', 'dobson-nc'],
    projectTowns: ['Ararat'],
    primaryKeyword: 'home builder Ararat NC',
  },
  {
    slug: 'king-nc',
    name: 'King',
    county: 'Stokes',
    countyNote: 'King lies mostly in Stokes County, with part of the city in Forsyth County.', // TODO: verify county
    intro: [
      'King is a short drive from our Pinnacle home base and one of the larger towns in Stokes County. Its mix of established neighborhoods and rural land on the edges of town means we see everything from renovations to new custom homes here.',
      'We put the final touches on a custom home in King in early 2026, and we are glad to build more in the area. Whether you are planning a new home, an addition or a renovation, we will come out, look at the property and talk through what it will take.',
    ],
    focusText:
      'Around King, homeowners often ask about custom homes, additions that add bedrooms or living space to existing houses, and renovations that bring kitchens and bathrooms up to date.',
    focusServices: ['new-home-construction', 'home-additions', 'renovations'],
    nearby: ['pinnacle-nc', 'pfafftown-nc', 'pilot-mountain-nc', 'winston-salem-nc'],
    projectTowns: ['King'],
    primaryKeyword: 'custom home builder King NC',
  },
  {
    slug: 'pfafftown-nc',
    name: 'Pfafftown',
    county: 'Forsyth', // TODO: verify county
    intro: [
      'Pfafftown is a community in northwestern Forsyth County, close to Winston-Salem, King and Lewisville. It has a mix of established neighborhoods and larger lots, and many homeowners here would rather improve the home they have than move.',
      'That is where we can help. Brewster Construction renovates kitchens and bathrooms, builds additions and adds covered decks and porches for Pfafftown homeowners, with the same craftsmanship we put into our custom homes: oak cabinetry and millwork, custom tile and careful trim work.',
    ],
    focusText:
      'In Pfafftown the most common requests we hear are home renovations, room additions and covered outdoor living spaces.',
    focusServices: ['renovations', 'home-additions', 'decks-porches'],
    nearby: ['king-nc', 'lewisville-nc', 'winston-salem-nc', 'clemmons-nc'],
    projectTowns: ['King', 'Pinnacle'],
    primaryKeyword: 'home renovation contractor Pfafftown NC',
  },
  {
    slug: 'winston-salem-nc',
    name: 'Winston-Salem',
    county: 'Forsyth', // TODO: verify county
    intro: [
      'Winston-Salem is the largest city we serve and the county seat of Forsyth County. Its older neighborhoods and established suburbs are full of homes with good bones that need more space or an update.',
      'Brewster Construction builds home additions, renovations, garage conversions and covered decks for Winston-Salem homeowners, and new custom homes on lots around the city. We are based up the road in Pinnacle, and we bring the same approach to every job: a clear scope, steady communication and one team coordinating the trades.',
    ],
    focusText:
      'In Winston-Salem we are most often asked about home additions, kitchen and bathroom renovations, and garage conversions that add living space inside an existing footprint.',
    focusServices: ['home-additions', 'renovations', 'garage-conversions'],
    nearby: ['pfafftown-nc', 'lewisville-nc', 'clemmons-nc', 'king-nc'],
    projectTowns: ['King', 'Pinnacle'],
    primaryKeyword: 'home addition contractor Winston-Salem NC',
  },
  {
    slug: 'lewisville-nc',
    name: 'Lewisville',
    county: 'Forsyth', // TODO: verify county
    intro: [
      'Lewisville is a town in western Forsyth County, between Winston-Salem and the Yadkin River. Many homes here sit on generous lots in established neighborhoods, which makes it a natural fit for additions and outdoor living projects.',
      'We build room additions, covered decks and porches, and renovations for Lewisville homeowners, as well as custom homes on land in the area. Every project starts with a site visit, so the plan fits your house, your lot and your budget.',
    ],
    focusText:
      'Around Lewisville, homeowners usually ask us about additions that add bedrooms or living space, covered decks and porches, and whole-home or kitchen renovations.',
    focusServices: ['home-additions', 'decks-porches', 'renovations'],
    nearby: ['clemmons-nc', 'pfafftown-nc', 'winston-salem-nc', 'yadkinville-nc'],
    projectTowns: ['King', 'Pinnacle'],
    primaryKeyword: 'home addition contractor Lewisville NC',
  },
  {
    slug: 'clemmons-nc',
    name: 'Clemmons',
    county: 'Forsyth', // TODO: verify county
    intro: [
      'Clemmons is a village in southwestern Forsyth County, just west of Winston-Salem. It is a popular place to put down roots, and many homeowners would rather add on or renovate than give up their neighborhood.',
      'Brewster Construction builds additions, renovations and covered outdoor spaces for Clemmons homeowners. We plan the tie-in between new and existing construction carefully, so an addition matches the house inside and out, and we keep the jobsite organized while you live at home.',
    ],
    focusText:
      'In Clemmons we most often hear from homeowners who want an addition, a kitchen or bathroom renovation, or a covered deck or porch.',
    focusServices: ['home-additions', 'renovations', 'decks-porches'],
    nearby: ['lewisville-nc', 'winston-salem-nc', 'pfafftown-nc', 'yadkinville-nc'],
    projectTowns: ['King', 'Pinnacle'],
    primaryKeyword: 'home addition contractor Clemmons NC',
  },
  {
    slug: 'dobson-nc',
    name: 'Dobson',
    county: 'Surry', // TODO: verify county
    intro: [
      'Dobson is the county seat of Surry County, centrally located between Mount Airy, Elkin and Pilot Mountain. Much of the area around town is rural, with homes on larger tracts of land.',
      'We build custom homes, decks and porches, and additions for homeowners in and around Dobson. Our nearby projects in Mount Airy, Pilot Mountain and Ararat show the kind of work we do across Surry County, from new homes built with 2×6 walls to covered deck rebuilds.',
    ],
    focusText:
      'Around Dobson, homeowners typically ask about new homes on their own land, covered decks and porches, and additions to existing homes.',
    focusServices: ['new-home-construction', 'decks-porches', 'home-additions'],
    nearby: ['mount-airy-nc', 'elkin-nc', 'pilot-mountain-nc', 'ararat-nc'],
    projectTowns: ['Mount Airy', 'Ararat', 'Pilot Mountain'],
    primaryKeyword: 'general contractor Dobson NC',
  },
  {
    slug: 'yadkinville-nc',
    name: 'Yadkinville',
    county: 'Yadkin', // TODO: verify county
    intro: [
      'Yadkinville is the county seat of Yadkin County and a hub for the surrounding rural communities. Many homes in the area sit on open land, and many owners are planning either a new home or a meaningful update to the one they have.',
      'Brewster Construction serves Yadkinville and the rest of Yadkin County with new home construction, additions, renovations and decks. We build to the same standards everywhere we work: 2×6 exterior walls, sound insulation where it matters most and insulated garages come standard in our new homes.',
    ],
    focusText:
      'In and around Yadkinville, homeowners usually ask us about custom homes on their own property, additions and renovations to existing homes, and covered porches.',
    focusServices: ['new-home-construction', 'home-additions', 'renovations'],
    nearby: ['elkin-nc', 'dobson-nc', 'lewisville-nc', 'clemmons-nc'],
    projectTowns: ['Mount Airy', 'Ararat', 'Pilot Mountain'],
    primaryKeyword: 'general contractor Yadkinville NC',
  },
  {
    slug: 'elkin-nc',
    name: 'Elkin',
    county: 'Surry',
    countyNote: 'Elkin lies mostly in Surry County, with part of the town in Wilkes County.', // TODO: verify county
    intro: [
      'Elkin sits along the Yadkin River on the western edge of our service area, in Surry County. It is a small town surrounded by rural land, and we build new homes, decks and porches, and renovations for homeowners in and around it.',
      'Our Surry County work includes a custom home and a garage conversion in Mount Airy, a new home in Ararat and a covered deck rebuild in Pilot Mountain. We bring the same clear scope, steady communication and attention to detail to every project in Elkin.',
    ],
    focusText:
      'Around Elkin, homeowners most often ask about new homes on their own land, decks and covered porches, and renovations that update older homes.',
    focusServices: ['new-home-construction', 'decks-porches', 'renovations'],
    nearby: ['dobson-nc', 'yadkinville-nc', 'mount-airy-nc', 'pilot-mountain-nc'],
    projectTowns: ['Mount Airy', 'Ararat', 'Pilot Mountain'],
    primaryKeyword: 'general contractor Elkin NC',
  },
];

export const areaBySlug = (slug: string) => areas.find((a) => a.slug === slug);
export const areaByName = (name: string) => areas.find((a) => a.name === name);
export const townNames = areas.map((a) => a.name);
