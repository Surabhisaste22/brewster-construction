/**
 * Portfolio. Facts come only from Brewster's own posts. Unknown fields stay undefined.
 * To add a project: add one object here + one folder in src/assets/images/projects/<slug>/.
 * Any extra photos dropped in that folder appear in the gallery automatically.
 */

export type ProjectType = 'new-home' | 'addition' | 'renovation' | 'garage-conversion' | 'deck-porch';
export type ProjectStatus = 'completed' | 'in-progress' | 'confirm';

export interface ProjectImage {
  file: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Human label used in H1 pattern "{typeLabel} in {Town}, NC" */
  typeLabel: string;
  type: ProjectType[];
  town: string; // must match an area name in areas.ts
  county: string;
  status: ProjectStatus;
  completedLabel: string;
  /** ISO date if known, used for JSON-LD dateCreated */
  completedDate?: string;
  sqft?: string;
  bedBath?: string;
  summary: string;
  scope: string[];
  highlights: string[];
  features: string[];
  materials: string[];
  images: ProjectImage[];
  featured: boolean;
  services: string[]; // service slugs
  progressNote?: string;
  seoTitle: string;
  seoDescription: string;
  /** Short line used on cards */
  cardLine: string;
}

export const projects: Project[] = [
  {
    slug: 'custom-estate-pinnacle',
    title: 'Luxury Custom Estate',
    typeLabel: 'Luxury Custom Estate',
    type: ['new-home'],
    town: 'Pinnacle',
    county: 'Stokes',
    status: 'completed',
    completedLabel: 'Completed', // TODO: completion date unknown (see TODO.md)
    sqft: '5,894 sq ft conditioned · 6,845 sq ft under roof',
    summary:
      'A modern farmhouse estate in Pinnacle, close to our home base: black board-and-batten, a standing-seam metal porch roof and a vaulted great room under black walnut beams. Behind the finishes sits a build that brought together 65 trades and suppliers.',
    scope: [
      'Full new construction, from site and foundation to final finishes',
      '5,894 sq ft of conditioned space, 6,845 sq ft under roof',
      'Coordination of 65 trades and suppliers',
      'Stone, tile, epoxy flooring, fencing and railing',
      'Custom cabinetry and millwork throughout',
    ],
    highlights: [
      'Vaulted great room with eight black walnut beams',
      'Floor-to-ceiling black paneled fireplace with herringbone brick',
      'Dark cabinetry with a navy island and brass pendants',
      'Floating shelves and sliding barn doors',
      'Covered back deck and a circular concrete drive',
    ],
    features: [
      'Black board-and-batten exterior',
      'Standing-seam metal porch roof with stained wood posts',
      '1,100 sq ft of epoxy flooring',
      '470 sq ft of tile',
    ],
    materials: ['Black walnut beams', 'Stone', 'Standing-seam metal', 'Board-and-batten siding'],
    images: [
      { file: '01-exterior-front.jpg', alt: 'Black board-and-batten modern farmhouse with a standing-seam metal porch roof and stained wood posts in Pinnacle, NC' },
      { file: '02-aerial-view.jpg', alt: 'Aerial view of a custom estate in Pinnacle, NC with a circular concrete drive and rural surroundings' },
      { file: '03-great-room-vaulted-beams.jpg', alt: 'Vaulted great room with black walnut beams and a floor-to-ceiling black paneled fireplace with herringbone brick' },
      { file: '04-kitchen-island.jpg', alt: 'Kitchen with dark cabinetry, a navy island and brass pendant lights' },
      { file: '05-aerial-mountain-view.webp', alt: 'Aerial view of the estate set in woodland, with its concrete drive and a mountain on the horizon' },
      { file: '06-fireplace-floating-shelves.webp', alt: 'Black paneled fireplace with herringbone brick firebox, a wood mantel and floating shelves beside it' },
      { file: '07-kitchen-sink-backsplash.webp', alt: 'Dark kitchen cabinets with brass hardware, a black farmhouse sink, brass faucet and veined stone backsplash' },
      { file: '08-dining-open-plan.webp', alt: 'Dining area with a pendant chandelier, open to the kitchen and the vaulted great room' },
      { file: '09-vaulted-room-wainscoting.webp', alt: 'Vaulted room with black board-and-batten wainscoting and black-framed windows' },
      { file: '10-bathroom-shower-tub.webp', alt: 'Bathroom with a glass-enclosed tile shower, a soaking tub under a window and black fixtures' },
      { file: '11-laundry-cabinets.webp', alt: 'Laundry room with stained wood cabinets and a stone countertop' },
      { file: '12-lower-level-open-space.webp', alt: 'Large open lower level with wood-look flooring, recessed lights and wrapped columns' },
      { file: '13-covered-deck-fireplace.webp', alt: 'Covered back deck with a stained wood ceiling, ceiling fans, an outdoor fireplace and black metal railing' },
    ],
    featured: true,
    services: ['new-home-construction'],
    seoTitle: 'Custom Estate Home in Pinnacle, NC | Brewster Construction',
    seoDescription:
      'A 5,894 sq ft modern farmhouse estate in Pinnacle, NC: walnut beams, 470+ tons of stone and 65 trades coordinated. See the build, then get a free estimate.',
    cardLine: 'Modern farmhouse estate with walnut beams and a vaulted great room.',
  },
  {
    slug: 'new-home-ararat',
    title: 'New Home',
    typeLabel: 'New Home',
    type: ['new-home'],
    town: 'Ararat',
    county: 'Surry',
    status: 'completed',
    completedLabel: 'Completed August 2026',
    completedDate: '2026-08',
    sqft: '1,800+ sq ft',
    bedBath: '3 bed / 2 bath · attached 2-car garage',
    summary:
      'A 1,800+ square foot, three-bedroom home in Ararat with a covered front porch, a vaulted great room and a navy color story carried from the kitchen island to the fireplace wall. Built with our standard 2×6 exterior walls, sound insulation and an insulated garage.',
    scope: [
      '1,800+ sq ft new home, 3 bedrooms and 2 bathrooms',
      'Attached two-car garage, insulated as standard',
      '2×6 exterior walls and sound insulation where it matters most',
      'Covered front porch and covered rear deck',
      'Tile flooring in the bathrooms and laundry',
    ],
    highlights: [
      'Kitchen with stained shaker cabinets, a navy island, quartz and subway tile',
      'Vaulted great room with a navy shiplap fireplace wall',
      'Primary bath with two navy vanities',
      'Tongue-and-groove porch ceilings',
    ],
    features: ['Custom cabinetry', 'Built-in shelving', 'Trim accents', 'Delta plumbing fixtures'],
    materials: ['Delta plumbing fixtures', 'Quartz countertops', 'Tongue-and-groove wood ceilings'],
    images: [
      { file: '01-exterior-front.jpg', alt: 'New home in Ararat, NC with gray siding, navy shutters, white trim, brick foundation and a covered front porch' },
      { file: '02-kitchen-navy-island.jpg', alt: 'Kitchen with stained shaker cabinets, a navy island, quartz countertops and subway tile backsplash' },
      { file: '03-great-room-navy-fireplace.jpg', alt: 'Vaulted great room with a navy shiplap fireplace wall' },
      { file: '04-covered-rear-deck.jpg', alt: 'Covered rear deck with a wood-plank ceiling' },
      { file: '05-primary-bath-double-vanity.jpg', alt: 'Primary bathroom with two navy vanities' },
      { file: '06-exterior-rear-deck.webp', alt: 'Back of the home with gray siding over a brick foundation and a covered rear deck with stairs down to the yard' },
      { file: '07-kitchen-range-wall.webp', alt: 'Kitchen with stained shaker cabinets, under-cabinet lighting, a stainless range and a navy island under glass pendants' },
      { file: '08-dining-tray-ceiling.webp', alt: 'Dining area with a tray ceiling and a linear pendant light beside a triple window' },
      { file: '09-walk-in-closet.webp', alt: 'Walk-in closet with built-in shelving, hanging rods and a tile floor' },
      { file: '10-bedroom-ceiling-fan.webp', alt: 'Bedroom with wood-look flooring, a ceiling fan, recessed lights and two windows' },
      { file: '11-bedroom-closet.webp', alt: 'Bedroom with a double-door closet, a ceiling fan and wood-look flooring' },
    ],
    featured: true,
    services: ['new-home-construction'],
    seoTitle: 'New Home in Ararat, NC | Brewster Construction',
    seoDescription:
      'A 1,800+ sq ft, 3 bed / 2 bath home in Ararat, NC with 2×6 walls, an insulated garage and a navy kitchen island. Get a free estimate.',
    cardLine: '3 bed / 2 bath with a vaulted great room and navy details.',
  },
  {
    slug: 'custom-home-mount-airy',
    title: 'Custom Home',
    typeLabel: 'Custom Home',
    type: ['new-home'],
    town: 'Mount Airy',
    county: 'Surry',
    status: 'completed',
    completedLabel: 'Completed November 2026',
    completedDate: '2026-11-14',
    bedBath: '3 bed / 2 bath · single story · attached 2-car garage',
    summary:
      'A single-story, three-bedroom custom home on a rural lot in Mount Airy. Sage-gray board-and-batten outside, and inside a great room with a tray ceiling built with custom millwork, plus oak cabinetry and an oak front door.',
    scope: [
      'Single-story new home, 3 bedrooms and 2 bathrooms',
      'Attached two-car garage',
      'Covered front porch with stained posts and a wood-plank ceiling',
      'Interior and exterior wood accents',
    ],
    highlights: [
      'Great-room tray ceiling built with custom millwork',
      'Exposed dark beams in the great room',
      'Oak front door and oak cabinetry',
      'Custom tile work',
    ],
    features: ['Sage-gray board-and-batten with black shutters', 'Double front door with frosted glass', 'Dark LVP flooring', 'Kitchen island with pendant lights', 'Pot filler over the range', 'Double vanity with brass faucets', 'Mudroom bench with hooks and cubbies'],
    materials: ['Oak', 'Board-and-batten siding', 'LVP flooring'],
    images: [
      { file: '01-exterior-front.jpg', alt: 'Single-story custom home in Mount Airy, NC with sage-gray board-and-batten siding and black shutters' },
      { file: '02-porch-oak-door.jpg', alt: 'Covered front porch with stained posts, a wood-plank ceiling and an oak double front door with frosted glass' },
      { file: '03-great-room-beams.jpg', alt: 'Great room with exposed dark beams, a tray ceiling with custom millwork and dark LVP flooring' },
      { file: '04-exterior-garage.jpg', alt: 'Attached two-car garage with a white carriage-style door, black shutters and a new concrete driveway' },
      { file: '05-kitchen-island.jpg', alt: 'Kitchen with wood cabinets, a white veined island, glass pendant lights, a subway tile backsplash and stainless appliances' },
      { file: '06-kitchen-open-plan.jpg', alt: 'Kitchen opening into the beamed great room, with a black faucet, pot filler and a glass-panel pantry door' },
      { file: '07-bathroom-double-vanity.jpg', alt: 'Bathroom with a dark wood double vanity, brass faucets, black-framed mirrors and black tile floor' },
      { file: '08-mudroom-bench.jpg', alt: 'Green mudroom bench with coat hooks, a wood seat and cubbies beside a white door' },
      { file: '09-bedroom.jpg', alt: 'Carpeted bedroom with blue-gray walls, a ceiling fan and a window over the fields' },
    ],
    featured: true,
    services: ['new-home-construction'],
    seoTitle: 'Custom Home in Mount Airy, NC | Brewster Construction',
    seoDescription:
      'A 3 bed / 2 bath single-story home in Mount Airy, NC with a millwork tray ceiling, oak cabinetry and an oak front door. Get a free estimate.',
    cardLine: 'Single-story home with a millwork tray ceiling and oak details.',
  },
  {
    slug: 'covered-deck-pilot-mountain',
    title: 'Covered Deck Rebuild & Porch Addition',
    typeLabel: 'Covered Deck Rebuild',
    type: ['deck-porch', 'addition'],
    town: 'Pilot Mountain',
    county: 'Surry',
    status: 'completed',
    completedLabel: 'Completed Summer 2026',
    completedDate: '2026-08',
    summary:
      'We removed an existing deck on a brick home in Pilot Mountain and rebuilt it bigger, with more room to entertain and a covered roof finished in a vaulted tongue-and-groove ceiling. Trex decking and Westbury aluminum railing keep upkeep low.',
    scope: [
      'Removed the existing deck',
      'Rebuilt a larger deck with extra entertaining space',
      'Covered roof with a vaulted ceiling finished in tongue-and-groove wood',
      'Board-and-batten siding, electrical and gutters',
      'Wide composite staircase with a landing down to a lower covered patio',
    ],
    highlights: [
      'Trex composite decking (Trex Signature in Ocracoke)',
      'Westbury black aluminum railing',
      'Stained wood-plank vaulted ceiling with recessed lights and a ceiling fan',
      'Lower-level covered patio',
    ],
    features: ['Recessed lighting', 'Ceiling fan', 'TV wall', 'Gutters'],
    materials: ['Trex Signature decking', 'Westbury aluminum railing', 'Tongue-and-groove wood', 'Board-and-batten siding'],
    images: [
      { file: '01-exterior-deck-stairs.jpg', alt: 'Elevated covered deck on a brick home in Pilot Mountain, NC with black aluminum railing and a wide staircase' },
      { file: '02-covered-deck-seating.jpg', alt: 'Covered deck seating area under a stained tongue-and-groove vaulted ceiling with a ceiling fan' },
      { file: '03-deck-surface-tv-wall.jpg', alt: 'Composite deck surface and a board-and-batten TV wall with recessed lighting above' },
      { file: '04-staircase-lower-patio.jpg', alt: 'Wide composite staircase with a landing leading to a lower covered patio' },
      { file: '05-exterior-side-view.webp', alt: 'Covered deck seen from the yard, with a gabled roof, timber posts with knee braces and stairs down to a paver patio' },
      { file: '06-deck-seating-yard-view.webp', alt: 'Covered deck with wicker swivel chairs and a sofa seating area behind black aluminum railing, overlooking the yard' },
      { file: '07-vaulted-ceiling-fan.webp', alt: 'Vaulted wood-plank ceiling with a ceiling fan and recessed lights over the deck, with a wall-mounted TV and a dining area beyond' },
      { file: '08-composite-staircase.webp', alt: 'Composite deck staircase with black aluminum railing, seen from the bottom step' },
    ],
    featured: true,
    services: ['decks-porches', 'home-additions'],
    progressNote: 'Build progress: framing and decking were underway in June 2026.',
    seoTitle: 'Covered Deck Rebuild in Pilot Mountain, NC | Brewster',
    seoDescription:
      'A deck rebuilt bigger in Pilot Mountain, NC with a covered tongue-and-groove roof, Trex decking and Westbury railing. Get a free estimate.',
    cardLine: 'Bigger deck, covered roof, Trex decking and aluminum railing.',
  },
  {
    slug: 'garage-conversion-mount-airy',
    title: 'Garage-to-Living-Space Conversion',
    typeLabel: 'Garage Conversion',
    type: ['garage-conversion', 'renovation'],
    town: 'Mount Airy',
    county: 'Surry',
    status: 'completed',
    completedLabel: 'Recent project', // TODO: completion date unknown
    sqft: 'About 400 sq ft',
    summary:
      'An open 400 square foot garage in Mount Airy, converted into finished living space with a full bathroom, a wet bar and its own heating and cooling. The original wood siding was salvaged and reinstalled on the new exterior wall so the addition still looks like it belongs.',
    scope: [
      'New floor system framed to accommodate plumbing',
      'Sink and full bathroom added',
      'Existing wood siding salvaged and reinstalled on the newly framed exterior wall',
      'New mini-split for heating and cooling',
      '5" pine hardwood flooring throughout, tile in the bathroom',
      'Oak cabinetry for storage',
    ],
    highlights: [
      'Natural stone accent wall with a wall-mounted TV',
      'Wet-bar kitchenette with a light countertop',
      'Stained oak window trim',
      'Oak vanity with a matching wall cabinet and mirror',
    ],
    features: ['One-piece shower with a built-in seat', 'Grab bar beside the toilet', 'Brick-pattern gray tile floor in the bathroom', 'Mini-split heating and cooling'],
    materials: ['5" pine hardwood', 'Oak cabinetry', 'Natural stone', 'Salvaged wood siding'],
    images: [
      { file: '01-living-area-stone-wall.jpg', alt: 'Converted garage living area with a natural stone accent wall, wall-mounted TV and pine hardwood floors' },
      { file: '02-bathroom-oak-vanity.jpg', alt: 'New bathroom with an oak vanity, matching wall cabinet and mirror, one-piece shower and gray brick-pattern tile' },
      { file: '03-living-area-entry.jpg', alt: 'Living area entry with a wet-bar kitchenette and stained oak window trim' },
      { file: '04-kitchenette-oak-cabinets.jpg', alt: 'Kitchenette with oak shaker cabinets, a tall pantry cabinet, black pulls and a double stainless sink' },
      { file: '05-bathroom-grab-bar.jpg', alt: 'Converted garage bathroom with a grab bar beside the toilet, oak vanity and wall cabinet' },
      { file: '06-living-area-doors-mini-split.jpg', alt: 'Converted garage living area with an exterior door, closet doors, stained oak trim and a mini-split unit' },
    ],
    featured: false,
    services: ['garage-conversions', 'renovations'],
    seoTitle: 'Garage Conversion Project in Mount Airy, NC | Brewster',
    seoDescription:
      'A 400 sq ft Mount Airy, NC garage turned into living space with a full bath, mini-split, pine floors and salvaged siding. Get a free estimate.',
    cardLine: '400 sq ft garage turned into living space with a full bath.',
  },
  {
    slug: 'custom-home-pinnacle-in-progress',
    title: 'Custom Home',
    typeLabel: 'Custom Home',
    type: ['new-home'],
    town: 'Pinnacle',
    county: 'Stokes',
    status: 'confirm', // TODO: confirm whether completed; request details/photos
    completedLabel: 'July 2026 progress',
    summary:
      'A custom home in Pinnacle that was in its final stages in July 2026. In Brewster’s words, it is “the definition of custom,” with unique details throughout, built specifically for our clients. More details are on the way.',
    scope: [],
    highlights: [],
    features: [],
    materials: [],
    images: [
      { file: '01-kitchen-island.webp', alt: 'Kitchen with black cabinets, a large black island, veined stone countertops and backsplash, and geometric pendant lights' },
      { file: '02-foyer-double-doors.webp', alt: 'Foyer with wood double front doors with textured glass and a geometric chandelier' },
      { file: '03-fireplace-floating-shelves.webp', alt: 'Black paneled fireplace with a herringbone firebox and wood mantel, floating shelves and built-in cabinets under a beamed vaulted ceiling' },
      { file: '04-bathroom-double-vanity.webp', alt: 'Bathroom with two stained wood vanities, stone countertops and black faucets, with a walk-in closet beyond' },
      { file: '05-bathroom-shower-tub.webp', alt: 'Tiled bathroom with a glass-enclosed shower and a soaking tub under a window' },
      { file: '06-vaulted-room-wainscoting.webp', alt: 'Vaulted room with black wainscoting, patterned wallpaper, black-framed windows and a ceiling fan' },
      { file: '07-covered-porch-fireplace.webp', alt: 'Covered porch with an outdoor fireplace, wood mantel, stained wood ceiling, ceiling fan and composite decking' },
      { file: '08-bathroom-arched-mirrors.webp', alt: 'Bathroom with a double-sink wood vanity, stone countertop and arched black mirrors' },
    ],
    featured: false,
    services: ['new-home-construction'],
    seoTitle: 'Custom Home Build in Pinnacle, NC | Brewster Construction',
    seoDescription:
      'A one-of-a-kind custom home by Brewster Construction in Pinnacle, NC, our home base. See the photos. Planning your own build? Get a free estimate.',
    cardLine: 'A one-of-a-kind custom home in our hometown.',
  },
  {
    slug: 'custom-home-king-in-progress',
    title: 'Custom Home',
    typeLabel: 'Custom Home',
    type: ['new-home'],
    town: 'King',
    county: 'Stokes',
    status: 'confirm', // TODO: confirm whether completed; request details/photos
    completedLabel: 'March 2026 progress',
    summary:
      'A custom home in King that was getting its final touches in March 2026. Project details are on the way.',
    scope: [],
    highlights: [],
    features: [],
    materials: [],
    images: [
      { file: '01-exterior-front.webp', alt: 'Craftsman-style home in King, NC with green vertical and shake siding, stone accents, cedar porch posts and a standing-seam metal porch roof' },
      { file: '02-exterior-corner.webp', alt: 'Corner view of the home with a covered front porch, stone skirting and black aluminum fencing' },
      { file: '03-stone-fireplace.webp', alt: 'Stacked stone fireplace with a wood mantel and stone hearth, between a window and a glass door to the back porch' },
      { file: '04-kitchen-island.webp', alt: 'Kitchen with stained shaker cabinets, a white veined island with a black sink, subway tile backsplash and glass pendants' },
      { file: '05-arched-openings.webp', alt: 'Arched openings leading to the entry, a dining room with wainscoting and glass French doors' },
      { file: '06-entry-french-doors.webp', alt: 'Entry with a dark wood front door, wainscoting, crown molding, a lantern pendant and glass French doors' },
      { file: '07-laundry-room.webp', alt: 'Laundry room with stained cabinets, a utility sink, white countertop and dark tile floor' },
      { file: '08-bedroom-tray-ceiling.webp', alt: 'Bedroom with a tray ceiling, ceiling fan, recessed lights and two windows' },
      { file: '09-bathroom-double-vanity.webp', alt: 'Bathroom with a stained double vanity, a tall center cabinet, a makeup counter and dark tile floor' },
    ],
    featured: false,
    services: ['new-home-construction'],
    seoTitle: 'Custom Home Build in King, NC | Brewster Construction',
    seoDescription:
      'A custom home by Brewster Construction in King, NC in Stokes County. See the photos. Thinking about building? Get a free estimate today.',
    cardLine: 'Custom home in King, final touches in spring 2026.',
  },
];

export const typeLabels: Record<ProjectType, string> = {
  'new-home': 'New Homes',
  addition: 'Additions',
  renovation: 'Renovations',
  'garage-conversion': 'Garage Conversions',
  'deck-porch': 'Decks & Porches',
};

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const isLight = (p: Project) => p.status !== 'completed';
