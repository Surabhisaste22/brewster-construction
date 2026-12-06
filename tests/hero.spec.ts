import { test, expect, type Page } from '@playwright/test';
import sharp from 'sharp';

// Runs against whichever mode the current build produced (art = no hero photos, photo = 1+).
// Set HERO_MODE=art|photo to assert the expected one.
const mode = (page: Page) => page.locator('#hero').getAttribute('data-mode');
const width = (page: Page) => page.viewportSize()?.width ?? 1200;

test.describe('home hero', () => {
  test('renders the expected mode', async ({ page }) => {
    await page.goto('/');
    const m = await mode(page);
    if (process.env.HERO_MODE) expect(m).toBe(process.env.HERO_MODE);
    if (m === 'art') {
      const svg = page.getByRole('img', { name: 'Illustration of a custom home elevation drawing' });
      await expect(svg).toBeVisible();
      expect(await page.locator('#hero picture').count()).toBe(0);
    } else {
      const img = page.locator('#hero .hero-slide.is-active img');
      await expect(img).toBeVisible();
      await expect(img).toHaveAttribute('fetchpriority', 'high');
      await expect(img).toHaveAttribute('loading', 'eager');
      expect(await page.locator('link[rel="preload"][as="image"]').count()).toBe(2);
      expect(await page.locator('#hero img[src*="new-home-ararat"], #hero source[srcset*="new-home-ararat"]').count()).toBe(0);
    }
  });

  test('H1 is fully opaque at first paint', async ({ page }) => {
    await page.goto('/', { waitUntil: 'commit' });
    const h1 = page.locator('#hero-heading');
    await h1.waitFor({ state: 'attached' });
    const opacities = await h1.evaluate((el) => {
      const out: number[] = [];
      for (let n: Element | null = el; n; n = n.parentElement) out.push(parseFloat(getComputedStyle(n).opacity));
      return out;
    });
    expect(Math.min(...opacities)).toBe(1);
    // The H1 keyframes must never animate opacity
    const animatesOpacity = await h1.evaluate((el) =>
      el.getAnimations().some((a) => (a.effect as KeyframeEffect).getKeyframes().some((k) => 'opacity' in k)));
    expect(animatesOpacity).toBe(false);
  });

  test('pause button toggles the slideshow', async ({ page }) => {
    await page.goto('/');
    const btn = page.locator('[data-pause]');
    test.skip((await btn.count()) === 0, 'single photo or fallback mode: no slideshow controls');
    await expect(btn).toBeVisible();
    await expect(btn).toHaveAttribute('aria-pressed', 'false');
    await btn.click();
    await expect(btn).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#hero')).not.toHaveAttribute('data-playing', '');
    await btn.click();
    await expect(btn).toHaveAttribute('aria-pressed', 'false');
    // Moving away and blurring resumes playback (hover/focus pauses are temporary)
    await page.mouse.move(5, 5, { steps: 5 }); // over the header, outside the hero
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
    await expect(page.locator('#hero')).toHaveAttribute('data-playing', '');
    // Dots announce politely and switch slides
    await page.locator('[data-dot]').nth(1).click();
    await expect(page.locator('[data-dot]').nth(1)).toHaveAttribute('aria-current', 'true');
    await expect(page.locator('[data-live]')).toContainText('Slide 2 of');
  });

  test('reduced motion: no animation and no autoplay', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto('http://localhost:4330/');
    await page.waitForLoadState('load');
    const running = await page.locator('#hero').evaluate((el) =>
      el.getAnimations({ subtree: true }).filter((a) => a.playState === 'running').length);
    expect(running).toBe(0);
    if (await page.locator('[data-pause]').count()) {
      await expect(page.locator('[data-pause]')).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('#hero')).not.toHaveAttribute('data-playing', '');
    }
    await ctx.close();
  });

  test('no horizontal scroll and hero CTAs clear the sticky bar', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    if (width(page) >= 768) return;
    const sticky = await page.locator('#sticky-cta').boundingBox();
    const ctas = page.locator('#hero a[data-track]').filter({ hasNot: page.locator('[data-cap]') });
    for (const box of await Promise.all((await ctas.all()).map((c) => c.boundingBox()))) {
      expect(box!.y + box!.height).toBeLessThanOrEqual(sticky!.y);
    }
  });

  test('text contrast ≥ 4.5:1 over the lightest pixel behind it (photo mode)', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    test.skip((await mode(page)) !== 'photo', 'fallback mode: text sits on solid navy');
    await page.waitForLoadState('load');
    const targets = ['#hero .eyebrow', '#hero-heading', '#hero p.hero-copy:not(.eyebrow)', '#hero ul.hero-copy', '#hero [data-cap]'];
    const boxes = [];
    for (const sel of targets) {
      const b = await page.locator(sel).first().boundingBox();
      if (b && b.width) boxes.push({ sel, b });
    }
    // Hide the text itself, keep everything that sits behind it
    await page.addStyleTag({ content: '#hero .container-x * { color: transparent !important; -webkit-text-fill-color: transparent !important; text-shadow: none !important } #hero .container-x svg { visibility: hidden }' });
    const lum = (r: number, g: number, b: number) => {
      const c = [r, g, b].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
      return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    };
    const cream = lum(247, 242, 233);
    const results: Record<string, number> = {};
    // Only what is on screen above the sticky mobile bar (that bar is white, not part of the hero)
    const bottom = (await page.locator('#sticky-cta').boundingBox())?.y ?? page.viewportSize()!.height;
    for (const { sel, b } of boxes) {
      const h = Math.min(b.y + b.height, bottom) - b.y;
      if (h <= 0) continue;
      const png = await page.screenshot({ clip: { x: b.x, y: b.y, width: Math.min(b.width, width(page) - b.x), height: h } });
      const { data, info } = await sharp(png).raw().toBuffer({ resolveWithObject: true });
      let max = 0;
      for (let i = 0; i < data.length; i += info.channels) max = Math.max(max, lum(data[i], data[i + 1], data[i + 2]));
      results[sel] = Math.round(((cream + 0.05) / (max + 0.05)) * 100) / 100;
    }
    console.log(`contrast @${width(page)}px`, JSON.stringify(results));
    for (const v of Object.values(results)) expect(v).toBeGreaterThanOrEqual(4.5);
  });
});
