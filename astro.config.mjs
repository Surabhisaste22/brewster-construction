// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
// Placeholder domain until the owner confirms the real one (see TODO.md).
// The SEO audit fails the production build while this placeholder is in use.
export const PLACEHOLDER_SITE = 'https://brewsterconstruction.example';
const site = (env.PUBLIC_SITE_URL || process.env.PUBLIC_SITE_URL || PLACEHOLDER_SITE).replace(/\/$/, '');

const EXCLUDE = ['/thank-you/', '/404/', '/_images/'];

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  // CSS is inlined: ~13 KB per page beats 4 render-blocking requests on mobile (CSP allows inline styles;
  // 'auto' would inline nothing because assetsInlineLimit is 0 for scripts).
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      filter: (page) => !EXCLUDE.some((p) => new URL(page).pathname.startsWith(p)),
    }),
  ],
  image: {
    responsiveStyles: false,
  },
  vite: {
    // @ts-ignore: @tailwindcss/vite ships Vite 7 types; Astro 5 bundles Vite 6 (works at runtime)
    plugins: [tailwindcss()],
    build: {
      // Keep every script external so the CSP can forbid inline scripts.
      assetsInlineLimit: 0,
    },
  },
});
