/**
 * Business facts. ONLY confirmed facts live here.
 * Unknown values are `null` (or empty) and render through <Todo> until the owner supplies them.
 * Keep this file free of import.meta.env so build scripts (tsx) can import it.
 */

export interface Hours {
  /** schema.org day names, e.g. ["Monday","Tuesday"] */
  days: string[];
  /** 24h "07:00" */
  opens: string;
  closes: string;
  label: string; // e.g. "Mon–Fri, 7am–5pm"
}

export interface Commitment {
  title: string;
  text: string;
}

export const business = {
  legalName: 'Brewster Construction LLC',
  name: 'Brewster Construction',
  phone: '(336) 406-0013',
  phoneE164: '+13364060013',
  phoneHref: 'tel:+13364060013',
  smsHref: 'sms:+13364060013',
  email: 'brewsterconstructionco@gmail.com',
  instagram: 'https://www.instagram.com/brewsterconstructionllc',
  facebook: 'https://www.facebook.com/profile.php?id=61582221544857',

  // Service-area business: no public street address.
  locality: 'Pinnacle',
  region: 'NC',
  regionName: 'North Carolina',
  postalCode: '27043',
  country: 'US',

  counties: ['Surry', 'Stokes', 'Forsyth', 'Yadkin'],
  specialties: ['New Construction', 'Additions', 'Renovations'],

  // ---- Owner-supplied facts (all unknown today; see TODO.md) ----
  /** NC general contractor license number, e.g. "12345". */
  licenseNumber: null as string | null,
  /** Set true only once the license number above is confirmed. Unlocks "licensed" wording. */
  licensed: false,
  /** true / false once owner confirms insured status; null = unknown. */
  insured: null as boolean | null,
  bonded: null as boolean | null,
  yearsInBusiness: null as number | null,
  ownerName: null as string | null,
  ownerBio: null as string | null,
  hours: null as Hours | null,
  /** e.g. "We reply within one business day." */
  responseTime: null as string | null,
  /** Owner's warranty terms in plain words. */
  warranty: null as string | null,
  /** How the owner actually keeps clients updated (texts, weekly calls, shared photos...). */
  communicationMethod: null as string | null,
  /** "What homeowners can expect" commitments. Leave empty until the owner confirms each one. */
  commitments: [] as Commitment[],

  /** Build standards Brewster states are standard, not upgrades. */
  standards: [
    {
      key: '2x6',
      title: '2×6 exterior walls',
      short: '2×6 exterior walls, standard',
      text: 'Exterior walls framed with 2×6 lumber instead of 2×4, which leaves a deeper wall cavity for more insulation.',
    },
    {
      key: 'sound',
      title: 'Sound insulation where it matters most',
      short: 'Sound insulation, standard',
      text: 'Sound insulation in the walls where quiet matters most, so rooms feel more private and settled.',
    },
    {
      key: 'garage',
      title: 'Insulated garages',
      short: 'Insulated garages, standard',
      text: 'Garages are insulated, not left as bare studs, so the space next to your living area stays more comfortable.',
    },
  ],

  /** Craftsmanship details Brewster has stated in their own posts. */
  details: [
    'Oak cabinetry and custom millwork',
    'Tongue-and-groove porch ceilings',
    'Delta plumbing fixtures',
    'Custom tile work',
    'Built-in shelving',
    'Trim accents',
  ],
} as const;

export type Business = typeof business;
