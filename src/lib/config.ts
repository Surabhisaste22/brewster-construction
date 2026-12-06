/** Environment-driven configuration. Server-side (build time) only. */
const env = import.meta.env;

const clean = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : '');

export const SITE_URL = (clean(env.SITE) || 'https://brewsterconstruction.example').replace(/\/$/, '');
export const FORM_ENDPOINT = clean(env.PUBLIC_FORM_ENDPOINT);
export const CAL_URL = clean(env.PUBLIC_CAL_URL);
export const GA_ID = clean(env.PUBLIC_GA_ID);
export const GBP_REVIEW_URL = clean(env.PUBLIC_GBP_REVIEW_URL);
export const GBP_URL = clean(env.PUBLIC_GBP_URL);
export const TURNSTILE_SITE_KEY = clean(env.PUBLIC_TURNSTILE_SITE_KEY);

export const IS_DEV = env.DEV;
export const ALLOW_TODOS =
  String(env.ALLOW_TODOS ?? process.env.ALLOW_TODOS ?? '').toLowerCase() === 'true';

/**
 * Test site: the whole site is hidden from search engines (noindex on every page, robots.txt
 * blocks all crawling). On when PUBLIC_NOINDEX=true, and always on for a *.netlify.app address or
 * the placeholder domain, so a test copy can never be indexed by accident.
 * Turn it off at launch by connecting the real domain and removing PUBLIC_NOINDEX (see README).
 */
export const NOINDEX_SITE =
  String(env.PUBLIC_NOINDEX ?? process.env.PUBLIC_NOINDEX ?? '').toLowerCase() === 'true' ||
  /\.netlify\.app$|^brewsterconstruction\.example$/.test(new URL(SITE_URL).hostname);

export const absUrl = (path: string) => new URL(path, SITE_URL + '/').toString();
