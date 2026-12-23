// Regenera src/styles/template-landing.css desde src/styles/template.css,
// conservando solo los selectores que usa la landing (CWV: el CSS del template
// completo son ~121 KB inline en cada visita; la landing usa una fracción).
//
// Uso: node scripts/purge-landing-css.mjs   (después de npm run build o sin él;
// el contenido escaneado son los .astro/.ts fuente, no el dist).
//
// El CSS original del template se conserva intacto: si se reactivan otras
// páginas, Layout debe volver a importar template.css para esas rutas.
// No editar template-landing.css a mano: se sobrescribe al regenerar.
import { PurgeCSS } from "purgecss";
import { readFileSync, writeFileSync } from "node:fs";

const header = `/* GENERADO por scripts/purge-landing-css.mjs desde template.css — no editar a mano.
   Solo los selectores que usa la landing actual. Regenerar tras cambiar clases
   en los componentes de la landing o en src/scripts/*.ts.
   El template completo sigue en template.css para el resto de páginas. */\n`;

const purgecss = new PurgeCSS();
const result = await purgecss.purge({
  // Solo lo que se renderiza en la landing (Layout + nav + hero + about + footer
  // + scripts del runtime). Los componentes de las demás páginas del template
  // quedan fuera a propósito: sus selectores no deben inflar este CSS.
  content: [
    "src/layouts/Layout.astro",
    "src/pages/index.astro",
    "src/components/sections/home/S01TopContentLanding.astro",
    "src/components/sections/home/S02SectionLanding.astro",
    "src/components/shared/NavigationLanding.astro",
    "src/components/shared/FooterLanding.astro",
    "src/components/ConsentMode.astro",
    "src/components/TagManager.astro",
    "src/scripts/main.ts",
    "src/scripts/ix2.ts",
    "src/scripts/ix3.ts",
    "src/theme.config.ts",
    "src/data/site.json",
    "src/data/head/home.html",
  ],
  css: ["src/styles/template.css"],
  safelist: {
    // Clases que pone JS en tiempo de ejecución y no siempre aparecen literales
    // en el HTML: estados Webflow (w--*), clases del runtime (w-mod-*, lenis,
    // mono-*) y piezas creadas por main.ts (lightbox, dots del slider, overlay).
    standard: [
      "w-mod-js",
      "w-mod-touch",
      "w-mod-ix",
      "w-mod-ix3",
      "w--current",
      "w--open",
      "w--nav-dropdown-open",
      "w--nav-dropdown-toggle-open",
      "w--nav-dropdown-list-open",
      "w--nav-link-open",
      "w--tab-active",
      "w--tab-link-active",
      "w-active",
      "mono-bg",
      "mono-lazy-bg",
      "mono-lightbox",
      "lenis",
      "lenis-smooth",
      "lenis-stopped",
      "lenis-scrolling",
      "w-nav-overlay",
      "w-slider-dot",
    ],
    greedy: [/^w--/, /^mono-/, /^lenis/],
    variables: true,
    keyframes: true,
  },
  fontFace: true,
});

if (!result.length || !result[0].css) {
  throw new Error("PurgeCSS no devolvió CSS");
}
writeFileSync("src/styles/template-landing.css", header + result[0].css);
const before = readFileSync("src/styles/template.css", "utf8").length;
console.log(
  `template.css ${before} -> template-landing.css ${result[0].css.length} bytes (-${Math.round((1 - result[0].css.length / before) * 100)}%)`
);
