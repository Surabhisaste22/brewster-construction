/**
 * Genuine client reviews only, copied with the reviewer's permission.
 * The site ships in an honest empty state while this array is empty:
 * no stars, no counts, no carousel. aggregateRating JSON-LD is emitted
 * only once 5 or more reviews exist here.
 *
 * Example entry:
 * {
 *   name: 'Jane D.',            // first name + last initial
 *   town: 'Mount Airy',
 *   project: 'Garage conversion',
 *   rating: 5,
 *   text: 'Exact words from the review…',
 *   date: '2027-01-15',         // ISO date the review was posted
 *   source: 'google',
 *   url: 'https://g.page/…',    // optional link to the original
 * }
 */
export interface Review {
  name: string;
  town: string;
  project: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  date: string;
  source: 'google' | 'facebook' | 'direct';
  url?: string;
}

export const reviews: Review[] = [];

export const AGGREGATE_MIN = 5;
