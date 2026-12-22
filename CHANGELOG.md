# Changelog

## 1.0.3 (2026-11-14)
- Adds the 404 page (`src/pages/404.astro`) from the original template's own /404 page: same markup, classes and interactions. Unknown URLs now show it instead of the host's plain "not found" page. The original's warning icon (an Icons8 file) is replaced by our own drawing with a Lucide (ISC) warning glyph, same colours and box (`public/assets/images/error.svg`). Lighthouse on the 404: phone 100 / 100 / 100 / 100, desktop 100 / 100 / 100 / 100.

## 1.0.2 (2026-11-14)
- Two leftover backup files (`src/scripts/*.bak-1114`) removed from the package. No change to the site.

## 1.0.1 (2026-11-14)
- The paper-plane icon in the footer newsletter field (an Icons8 image set as a CSS background) is replaced by a Lucide (ISC) glyph in the same box and colour.

## 1.0.0 (2026-11-14)
- First release of Vānguard for Astro 7: 20 pages built from the original design, same layout, animations and timing.
- The Webflow Ecommerce checkout is not included (static site): the cart opens empty and "Add to Cart" / "Buy Now" lead to the Contact page.
- "Webflow" wording in the sample posts replaced by a neutral product name; credit links point to example.com.
- Icons8 service and social icons replaced by open-licence glyphs (Lucide ISC, Simple Icons CC0, own LinkedIn), same size, colour and box.
- Images get measured sizes, lighter copies for phones and lazy loading, the stylesheet is inlined: Lighthouse 95+ on every page type.
