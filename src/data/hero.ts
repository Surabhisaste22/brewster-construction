/**
 * Home hero slideshow. Order = display order; slide 1 is the LCP image.
 * Only slides whose file exists in src/assets/images/ are rendered:
 *   0 found  → illustrated blueprint fallback (no photo requests)
 *   1 found  → single static photo
 *   2+ found → crossfading slideshow with pause/play and dots
 *
 * focal / mobileFocal = CSS object-position for the desktop 16:9 and mobile 4:5 crops.
 * privacyCheck = the photo may show a house number, plate or similar. The build still uses it,
 * but `npm run images:report` and the dev console warn until the flag is removed after review.
 *
 * Never add new-home-ararat/01-exterior-front.jpg here: a house number is visible until it is blurred.
 */
export interface HeroSlide {
  file: string;
  caption: string;
  town: string;
  href: string;
  alt: string;
  focal: string;
  mobileFocal: string;
  privacyCheck?: boolean;
}

export const heroSlides: HeroSlide[] = [
  { file: 'projects/custom-estate-pinnacle/02-aerial-view.jpg', caption: 'Custom estate', town: 'Pinnacle, NC', href: '/projects/custom-estate-pinnacle/', alt: 'Aerial view of a black board-and-batten custom estate with a circular concrete drive and mountain in the distance', focal: '50% 45%', mobileFocal: '50% 50%' },
  { file: 'projects/custom-home-mount-airy/01-exterior-front.jpg', caption: 'Custom home', town: 'Mount Airy, NC', href: '/projects/custom-home-mount-airy/', alt: 'Sage-gray board-and-batten custom home with a covered porch and stained oak double doors', focal: '50% 55%', mobileFocal: '45% 55%' },
  { file: 'projects/custom-estate-pinnacle/03-great-room-vaulted-beams.jpg', caption: 'Vaulted great room', town: 'Pinnacle, NC', href: '/projects/custom-estate-pinnacle/', alt: 'Vaulted great room with walnut beams and a floor-to-ceiling black paneled fireplace', focal: '50% 40%', mobileFocal: '50% 40%' },
  { file: 'projects/covered-deck-pilot-mountain/01-exterior-deck-stairs.jpg', caption: 'Covered deck rebuild', town: 'Pilot Mountain, NC', href: '/projects/covered-deck-pilot-mountain/', alt: 'Elevated covered composite deck with black aluminum railing and a wide staircase on a brick home', focal: '50% 50%', mobileFocal: '50% 50%' },
];

/** Files that must never appear in the hero, whatever the array above says. */
export const heroBlocked = ['projects/new-home-ararat/01-exterior-front.jpg'];
