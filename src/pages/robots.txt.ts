import type { APIRoute } from 'astro';
import { NOINDEX_SITE } from '../lib/config';

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? '/').replace(/\/$/, '');
  // Test site (see NOINDEX_SITE in src/lib/config.ts): block all crawling.
  const body = NOINDEX_SITE
    ? ['# Test site: not for search engines.', 'User-agent: *', 'Disallow: /', ''].join('\n')
    : [
        'User-agent: *',
        'Allow: /',
        'Disallow: /thank-you/',
        'Disallow: /_images/',
        '',
        `Sitemap: ${base}/sitemap-index.xml`,
        '',
      ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
