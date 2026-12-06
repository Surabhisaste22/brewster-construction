Expected: logo.svg (horizontal, for light-on-navy header), logo-mark.svg (square icon), logo.png (≥512px, used in JSON-LD).
After adding logo-mark, regenerate favicons: update scripts/make-static-assets.mjs and run npm run assets:static.

Rules:
- Use these exact filenames (.jpg, .jpeg, .png, .webp or .avif all work).
- JPG, at least 2000px on the long edge. Astro resizes and compresses automatically.
- Blur house numbers and license plates BEFORE adding. No homeowner names.
- Rebuild the site (npm run build) and the photo replaces the placeholder. No code changes.
- Check status anytime: npm run images:report
