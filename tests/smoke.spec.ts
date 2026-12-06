import { test, expect, type Page } from '@playwright/test';

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1200) < 768;
const isDesktopNav = (page: Page) => (page.viewportSize()?.width ?? 1200) >= 1024;

test.describe('smoke', () => {
  test('home renders with one H1, call links and no console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('/');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText('Custom Home Builder');
    expect(await page.locator('a[href="tel:+13364060013"]').count()).toBeGreaterThan(3);
    // No horizontal overflow at any tested width
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });

  test('navigation works', async ({ page }) => {
    await page.goto('/');
    if (isDesktopNav(page)) {
      await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Projects' }).click();
    } else {
      await page.locator('#mobile-nav summary').click();
      await expect(page.locator('#mobile-nav')).toHaveAttribute('open', '');
      await page.getByRole('navigation', { name: 'Mobile' }).getByRole('link', { name: 'Projects' }).click();
    }
    await expect(page).toHaveURL(/\/projects\/$/);
    await expect(page.locator('h1')).toContainText('Projects');
  });

  test('sticky mobile CTA is visible on small screens only', async ({ page }) => {
    await page.goto('/services/');
    const bar = page.locator('#sticky-cta');
    if (isMobile(page)) {
      await expect(bar).toBeVisible();
      await expect(bar.getByRole('link', { name: /Call/ })).toHaveAttribute('href', 'tel:+13364060013');
      await expect(bar.getByRole('link', { name: 'Free Estimate' })).toBeVisible();
    } else {
      await expect(bar).toBeHidden();
    }
  });

  test('form validation shows accessible errors', async ({ page }) => {
    await page.goto('/contact/');
    const form = page.locator('form.estimate-form').first();
    await form.getByRole('button', { name: /Get a Free Estimate/ }).click();
    await expect(form.locator('[name="name"]')).toHaveAttribute('aria-invalid', 'true');
    await expect(form.locator('[name="phone"]')).toHaveAttribute('aria-invalid', 'true');
    await expect(form.getByText('Please enter a 10-digit phone number.')).toBeVisible();
  });

  test('form submits to endpoint (mocked) and redirects to thank-you', async ({ page }) => {
    await page.goto('/contact/');
    const form = page.locator('form.estimate-form').first();
    let body = '';
    await page.route('https://script.google.com/**', async (route) => {
      body = route.request().postData() ?? '';
      await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}', headers: { 'access-control-allow-origin': '*' } });
    });
    // Point the form at a mocked endpoint (real builds take it from PUBLIC_FORM_ENDPOINT)
    await page.evaluate(() => {
      const f = document.querySelector<HTMLFormElement>('form.estimate-form')!;
      f.dataset.endpoint = 'https://script.google.com/macros/s/test/exec';
      (f.querySelector('[name="timestamp_rendered"]') as HTMLInputElement).value = String(Date.now() - 10_000);
    });
    await form.locator('[name="name"]').fill('Test Person');
    await form.locator('[name="phone"]').fill('3365550123');
    await form.locator('[name="consent"]').check();
    await form.getByRole('button', { name: /Get a Free Estimate/ }).click();
    await expect(page).toHaveURL(/\/thank-you\/$/, { timeout: 10_000 });
    const payload = JSON.parse(body);
    expect(payload.name).toBe('Test Person');
    expect(payload.phone).toBe('(336) 555-0123');
    expect(payload.website).toBe('');
  });

  test('FAQ accordion opens', async ({ page }) => {
    await page.goto('/faq/');
    const first = page.locator('details.faq').first();
    await expect(first).not.toHaveAttribute('open', '');
    await first.locator('summary').click();
    await expect(first).toHaveAttribute('open', '');
  });

  test('project filter narrows the grid', async ({ page }) => {
    await page.goto('/projects/');
    const items = page.locator('[data-project-grid] > li');
    const total = await items.count();
    await page.getByRole('button', { name: 'Decks & Porches' }).click();
    await expect(page.locator('[data-project-grid] > li:visible')).toHaveCount(1);
    await page.getByRole('button', { name: 'All' }).click();
    await expect(page.locator('[data-project-grid] > li:visible')).toHaveCount(total);
  });

  test('area page pre-selects the town in the form', async ({ page }) => {
    await page.goto('/service-areas/pilot-mountain-nc/');
    await expect(page.locator('h1')).toContainText('Pilot Mountain, NC');
    await expect(page.locator('form.estimate-form select[name="town"]').first()).toHaveValue('Pilot Mountain');
  });
});

test('content works without JavaScript', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('.reveal').first()).toHaveCSS('opacity', '1');
  await page.goto('/faq/');
  await page.locator('details.faq summary').first().click();
  await expect(page.locator('details.faq').first()).toHaveAttribute('open', '');
  await ctx.close();
});
