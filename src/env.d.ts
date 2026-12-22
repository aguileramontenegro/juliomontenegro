// The section components keep the original Webflow markup as is, including a few non-standard attributes
// (e.g. `for` on a div, custom data hooks). This lets `astro check` accept them.
declare namespace astroHTML.JSX {
  interface HTMLAttributes { [key: string]: any }
  interface SVGAttributes { [key: string]: any }
  interface AnchorHTMLAttributes { [key: string]: any }
}

interface ImportMetaEnv {
  /** ID del contenedor de Google Tag Manager, p. ej. `GTM-XXXXXXX`. */
  readonly PUBLIC_GTM_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

interface Window {
  /** API pública de Consent Mode v2 (ver `src/components/ConsentMode.astro`). */
  siteConsent?: import('./data/consent').ConsentApi
}
