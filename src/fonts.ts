/**
 * Fonts, self-hosted through Fontsource. Instrument Sans only: Playfair Display
 * was imported here originally but is referenced by no stylesheet or component
 * in this project, so its @font-face rules only added parse cost to every page.
 * fontPreloads: the files the first screen needs, preloaded by the layout
 * (400 body, 500 nav/buttons, 600 headings).
 */
import "@fontsource/instrument-sans/latin-400.css";
import "@fontsource/instrument-sans/latin-500.css";
import "@fontsource/instrument-sans/latin-600.css";
import "@fontsource/instrument-sans/latin-700.css";
import "@fontsource/instrument-sans/latin-400-italic.css";
import "@fontsource/instrument-sans/latin-500-italic.css";
import "@fontsource/instrument-sans/latin-600-italic.css";
import "@fontsource/instrument-sans/latin-700-italic.css";
import instrumentsans400 from "@fontsource/instrument-sans/files/instrument-sans-latin-400-normal.woff2?url";
import instrumentsans500 from "@fontsource/instrument-sans/files/instrument-sans-latin-500-normal.woff2?url";
import instrumentsans600 from "@fontsource/instrument-sans/files/instrument-sans-latin-600-normal.woff2?url";
export const fontPreloads: string[] = [instrumentsans400, instrumentsans500, instrumentsans600];
