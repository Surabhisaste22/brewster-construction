/**
 * Image registry. Any file dropped into src/assets/images/** is picked up on the next build.
 * Components ask for a key like "projects/new-home-ararat/01-exterior-front.jpg";
 * if the file is missing they render a branded placeholder instead.
 */
import type { ImageMetadata } from 'astro';
import { heroSlides } from '../data/hero';
import { projects, type Project } from '../data/projects';

const modules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true },
);

const PREFIX = '/src/assets/images/';
const registry = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(modules)) {
  registry.set(path.slice(PREFIX.length), mod.default);
}

/** Look up an image by key; tolerates .jpg/.jpeg/.png/.webp swaps and case. */
export function findImage(key: string): ImageMetadata | undefined {
  if (registry.has(key)) return registry.get(key);
  const base = key.replace(/\.[a-z0-9]+$/i, '').toLowerCase();
  for (const [k, v] of registry) {
    if (k.replace(/\.[a-z0-9]+$/i, '').toLowerCase() === base) return v;
  }
  return undefined;
}

export const projectImageKey = (slug: string, file: string) => `projects/${slug}/${file}`;

export interface GalleryItem {
  key: string;
  alt: string;
  image?: ImageMetadata;
}

/** Declared images first (found or placeholder), then any extra files in the folder. */
export function projectGallery(p: Project): GalleryItem[] {
  const items: GalleryItem[] = p.images.map((img) => {
    const key = projectImageKey(p.slug, img.file);
    return { key, alt: img.alt, image: findImage(key) };
  });
  const declared = new Set(items.filter((i) => i.image).map((i) => i.image!.src));
  const extras = [...registry.entries()]
    .filter(([k, v]) => k.startsWith(`projects/${p.slug}/`) && !declared.has(v.src))
    .sort(([a], [b]) => a.localeCompare(b));
  extras.forEach(([k, v], i) => {
    items.push({ key: k, alt: `${p.typeLabel} in ${p.town}, NC, photo ${items.length + 1}`, image: v });
    void i;
  });
  return items;
}

/** First real image for a project, if any. */
export function projectCover(p: Project): GalleryItem {
  const gallery = projectGallery(p);
  return gallery.find((g) => g.image) ?? gallery[0] ?? { key: `projects/${p.slug}/01-cover.jpg`, alt: `${p.typeLabel} in ${p.town}, NC` };
}

export const OG_KEY = 'og/og-default.jpg';

/** Every expected slot, for the dev image report. */
export function expectedSlots(): { key: string; found: boolean; note?: string }[] {
  const slots: { key: string; found: boolean; note?: string }[] = [
    ...heroSlides.map((h, i) => ({ key: h.file, found: !!findImage(h.file), note: `Hero slide ${i + 1}${h.privacyCheck ? ' · privacy check needed' : ''}` })),
    { key: 'og/og-default.jpg', found: !!findImage('og/og-default.jpg'), note: '1200×630 social share image' },
  ];
  for (const p of projects) {
    if (!p.images.length) {
      const any = [...registry.keys()].some((k) => k.startsWith(`projects/${p.slug}/`));
      slots.push({ key: `projects/${p.slug}/(any photos)`, found: any, note: 'No photos yet: any files added here show up' });
    }
    for (const img of p.images) {
      const key = projectImageKey(p.slug, img.file);
      slots.push({ key, found: !!findImage(key) });
    }
  }
  return slots;
}
