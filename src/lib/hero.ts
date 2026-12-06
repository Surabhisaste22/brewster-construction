/**
 * Builds art-directed sources for the home hero from src/data/hero.ts.
 * Mobile (≤767px): 4:5 crop at 480/768w. Desktop (≥768px): 16:9 crop at 768/1200/1600/2200w.
 * AVIF + WebP sources, JPEG <img> fallback. Widths larger than the original are skipped (no upscaling).
 */
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { heroSlides, heroBlocked, type HeroSlide } from '../data/hero';
import { findImage } from './images';

export const HERO_MOBILE_MQ = '(max-width: 767px)';
export const HERO_DESKTOP_MQ = '(min-width: 768px)';

export interface HeroSrcset { avif: string; webp: string }
export interface BuiltHeroSlide extends HeroSlide {
  mobile: HeroSrcset;
  desktop: HeroSrcset;
  fallback: string;
  width: number;
  height: number;
}

/** Map a CSS focal point ("50% 45%") to the nearest sharp gravity for the server-side crop. */
function gravity(focal: string): string {
  const [x, y] = focal.split(/\s+/).map((v) => parseFloat(v));
  const h = x < 40 ? 'left' : x > 60 ? 'right' : '';
  const v = y < 40 ? 'top' : y > 60 ? 'bottom' : '';
  return [h, v].filter(Boolean).join(' ') || 'centre';
}

function widthsFor(img: ImageMetadata, list: number[], ratio: number): number[] {
  const ok = list.filter((w) => w <= img.width && Math.round(w * ratio) <= img.height);
  return ok.length ? ok : [Math.min(img.width, Math.floor(img.height / ratio))];
}

async function srcset(img: ImageMetadata, widths: number[], ratio: number, position: string, format: 'avif' | 'webp') {
  const parts = await Promise.all(
    widths.map(async (w) => {
      const out = await getImage({ src: img, width: w, height: Math.round(w * ratio), fit: 'cover', position, format, quality: format === 'avif' ? 55 : 70 });
      return `${out.src} ${w}w`;
    }),
  );
  return parts.join(', ');
}

/** Slides whose files exist (and are not blocked), with all sources built. Cached per build. */
let cache: Promise<BuiltHeroSlide[]> | undefined;
export function buildHeroSlides(): Promise<BuiltHeroSlide[]> {
  cache ??= (async () => {
    const out: BuiltHeroSlide[] = [];
    for (const s of heroSlides) {
      if (heroBlocked.includes(s.file)) continue;
      const img = findImage(s.file);
      if (!img) continue;
      if (s.privacyCheck && import.meta.env.DEV) {
        console.warn(`[hero] privacyCheck: review ${s.file} for house numbers, plates or names (blur first), then remove privacyCheck in src/data/hero.ts`);
      }
      const mW = widthsFor(img, [480, 768], 5 / 4);
      const dW = widthsFor(img, [768, 1200, 1600, 2200], 9 / 16);
      const mPos = gravity(s.mobileFocal);
      const dPos = gravity(s.focal);
      const [mA, mWp, dA, dWp, fb] = await Promise.all([
        srcset(img, mW, 5 / 4, mPos, 'avif'),
        srcset(img, mW, 5 / 4, mPos, 'webp'),
        srcset(img, dW, 9 / 16, dPos, 'avif'),
        srcset(img, dW, 9 / 16, dPos, 'webp'),
        getImage({ src: img, width: dW[Math.min(1, dW.length - 1)], height: Math.round(dW[Math.min(1, dW.length - 1)] * 9 / 16), fit: 'cover', position: dPos, format: 'jpg', quality: 72 }),
      ]);
      const fw = dW[Math.min(1, dW.length - 1)];
      out.push({ ...s, mobile: { avif: mA, webp: mWp }, desktop: { avif: dA, webp: dWp }, fallback: fb.src, width: fw, height: Math.round(fw * 9 / 16) });
    }
    return out;
  })();
  return cache;
}
