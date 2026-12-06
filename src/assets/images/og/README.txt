Expected: og-default.jpg  1200x630, used when a page is shared on Facebook/Text/LinkedIn.
Until it exists, public/og/brewster-default.png (branded, generated) is used.

Rules:
- Use these exact filenames (.jpg, .jpeg, .png, .webp or .avif all work).
- JPG, at least 2000px on the long edge. Astro resizes and compresses automatically.
- Blur house numbers and license plates BEFORE adding. No homeowner names.
- Rebuild the site (npm run build) and the photo replaces the placeholder. No code changes.
- Check status anytime: npm run images:report
