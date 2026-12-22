# Vānguard: Astro theme

A premium business consulting theme with services, consulting packages, news, client logos, team and testimonials. Built with Astro 7, static output, no UI framework at runtime.

- **Live demo:** https://vanguard-astro.flowmance.com
- **Made by:** Flowmance

## What's inside

- **Astro 7** (static output) with **TypeScript** and content collections (services, posts, products).
- **GSAP 3** (ScrollTrigger, SplitText, CustomEase) replays every animation of the original design: scrolling service tickers, a looping client-logo carousel, image parallax, hover arrows on service cards, testimonial slides, split-text hovers and the animated menu icon.
- **lottie-web** for the small animated icons (our own Lottie files).
- **Instrument Sans** and **Playfair Display**, self-hosted through `@fontsource` (Open Font License).
- Lighthouse 95+ in performance, best practices and SEO on every page type, on phones and desktops.

## Requirements

- Node.js **22** (LTS): https://nodejs.org
- npm (comes with Node)

## Get started

1. Unzip the download and open a terminal in the `theme` folder.
2. Install the packages:
   ```
   npm install
   ```
3. Start the dev server and open http://localhost:4321:
   ```
   npm run dev
   ```

On a Mac you can instead double-click `START.command` (the first time: right-click > Open). It installs the packages if needed and starts the dev server.

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with live reload |
| `npm run build` | Builds the static site into `dist/` |
| `npm run preview` | Serves `dist/` locally to check the build |
| `npm run check` | Type-checks the project (`astro check`) |

## First things to change

1. **Your URL and name:** `src/theme.config.ts`
   - `siteUrl`: your live address, no trailing slash. Used for canonical links, Open Graph tags, `sitemap-index.xml` and `robots.txt`.
   - `siteName`: shown after each page title. `homeTitle`: the home page's browser-tab title.
   - `description`: default meta description.
   - `smoothScroll`: off, like the original design (it uses the browser's own scrolling). `true` turns on Lenis.
   - `buyUrl`: optional purchase/"Get template" link used by demos. Leave it `""`.
2. **Contact details and social links:** the navigation (`src/components/shared/Navigation.astro`) and the footer (`src/components/shared/Footer.astro`), plus the Contact page (`src/components/sections/contact/`). The demo uses `example.com` addresses and root-domain social links.
3. **Logo and favicon:** the logo is an image in the navigation and footer (`public/assets/images/`); the favicon and touch icon are set in `src/data/site.json`.
4. **Forms:** forms show their success message without a server. To receive submissions, set the form's `action` to your form service's endpoint (Formspree, Basin, Netlify Forms or similar); the theme posts the form data there and shows the original success or error message.

## Pages

| Page | URL | File |
|---|---|---|
| Home | `/` | `src/pages/index.astro` |
| About | `/about` | `src/pages/about.astro` |
| Changelog | `/changelog` | `src/pages/changelog.astro` |
| Contact | `/contact` | `src/pages/contact.astro` |
| Licensing | `/licensing` | `src/pages/licensing.astro` |
| News | `/news` | `src/pages/news.astro` |
| Packages | `/packages` | `src/pages/packages.astro` |
| Style Guide | `/style-guide` | `src/pages/style-guide.astro` |
| News posts | `/post/<file name>` | `src/pages/post/[slug].astro` + `src/content/posts/` |
| Packages | `/product/<file name>` | `src/pages/product/[slug].astro` + `src/content/products/` |
| Services | `/service/<file name>` | `src/pages/service/[slug].astro` + `src/content/services/` |

**Shop parts:** the original is a Webflow Ecommerce template. A static Astro site has no shop backend, so the cart opens as an empty cart and "Add to Cart" / "Buy Now" lead to the Contact page. To sell packages online, point those buttons at your checkout (LemonSqueezy, Stripe Payment Links, Snipcart or similar) in `src/content/products/*.md` (`options`) and remove the cart from `src/components/shared/Navigation.astro` if you don't need it.

## Editing content

### Services
One Markdown file per entry in `src/content/services/`. The file name is the URL (`strategic-planning.md` → `/service/strategic-planning`).

- `title`
- `summary`: Statement under the title; also the meta description.
- `hero`: Background image of the page header.
- The Markdown/HTML body below the front matter is the article text.
- `excerpt`: Text on the service cards.
- `order`: position in lists (lower comes first).
- `related`: file names listed at the bottom of the page (empty = the next ones in order).
- `cards`: the crop each list shows (lists use their own image sizes); a new entry falls back to its main image.
- `draft: true` hides an entry.

To add one, copy an existing file, rename it and change the values. Images are paths in `public/`.

### News posts
One Markdown file per entry in `src/content/posts/`. The file name is the URL (`proven-strategies-to-drive-business-growth.md` → `/post/proven-strategies-to-drive-business-growth`).

- `date`
- `title`
- `hero`: Background image of the page header.
- The Markdown/HTML body below the front matter is the article text.
- `order`: position in lists (lower comes first).
- `related`: file names listed at the bottom of the page (empty = the next ones in order).
- `cards`: the crop each list shows (lists use their own image sizes); a new entry falls back to its main image.
- `draft: true` hides an entry.

To add one, copy an existing file, rename it and change the values. Images are paths in `public/`.

### Packages
One Markdown file per entry in `src/content/products/`. The file name is the URL (`starter-package.md` → `/product/starter-package`).

- `title`
- `summary`
- `price`: Price shown on the card and the page.
- `options`: The plan picker and buttons (HTML).
- `features`: "What's included" list on the Packages cards (HTML).
- `cardSummary`: Text on the Packages cards.
- `order`: position in lists (lower comes first).
- `related`: file names listed at the bottom of the page (empty = the next ones in order).
- `cards`: the crop each list shows (lists use their own image sizes); a new entry falls back to its main image.
- `draft: true` hides an entry.

To add one, copy an existing file, rename it and change the values. Images are paths in `public/`.

### Page text
Every page is split into small section components with the original HTML inside: `src/components/sections/<page>/`. Parts shared by every page are in `src/components/shared/`. Lists of entries are in `src/components/cms/` (the first card is the template for every entry).

## Animations and accessibility

- The animations replay the original Webflow interaction data (`src/data/ix/<page>.json`) with two small engines (`src/scripts/ix2.ts`, `src/scripts/ix3.ts`) on GSAP. Timing, easing, distances and trigger points are the original's. Each page loads only its own data.
- Elements that animate in stay hidden until their first frame is ready (`src/data/head/`), so nothing flashes on load. If a script fails, everything shows after 4 seconds.
- Visitors who prefer reduced motion get native scrolling.
- Styles: the original stylesheet is `src/styles/template.css` (colours and sizes as CSS variables near the top); additions are in `src/styles/theme.css`.

## Deploy

The build is a static folder (`dist/`). Any static host works.

- **Vercel:** import the repository, framework preset "Astro", build command `npm run build`, output `dist`, Node 22.
- **Netlify:** build command `npm run build`, publish directory `dist`.
- **Cloudflare Pages:** framework preset "Astro", build command `npm run build`, output `dist`.
- **Any host:** run `npm run build` and upload the contents of `dist/`.

Set `siteUrl` in `src/theme.config.ts` to your domain before the build.

## Credits

- Design: Flowmance (Vānguard template).
- Photos: as listed on the Licensing page of the theme (`/licensing`).
- Fonts: Instrument Sans and Playfair Display, both SIL Open Font License 1.1.
- Menu icon: our own Lottie file (`public/assets/files/vg-menu.json`); service icons, social icons and the footer paper-plane icon: Lucide (ISC) and Simple Icons (CC0) glyphs.
- GSAP (Standard "no charge" licence), Lenis (MIT), lottie-web (MIT), Astro (MIT), installed from npm.

## Licence

See `LICENSE` (Flowmance License Agreement).
