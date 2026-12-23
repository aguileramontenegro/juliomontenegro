/**
 * Theme settings. Site name, SEO defaults and switches live here; page copy lives in the section components
 * (src/components/sections/<page>/) and in the content collections (src/content/).
 */
export interface ThemeConfig {
  /** Your live URL, no trailing slash. Used for canonical links, Open Graph and the sitemap. */
  siteUrl: string;
  /** Shown in the browser tab after each page title. */
  siteName: string;
  /** Browser-tab title of the home page. */
  homeTitle: string;
  /** Default meta description. */
  description: string;
  /**
   * Smooth wheel scrolling with Lenis, set like the original design.
   * Touch screens and reduced motion always scroll natively. Set to false for plain browser scrolling.
   */
  smoothScroll: boolean;
  /** Lenis settings: lower lerp = smoother, slower catch-up. */
  lenis: { lerp: number; wheelMultiplier: number };
  /** Link of a "Get Template" / purchase button (optional, used by the demo only). Leave "" for none. */
  buyUrl: string;
  /** WhatsApp number in international format, digits only (country + area + number). Used for every WhatsApp CTA. */
  whatsappNumber: string;
  /** Pre-filled message the visitor sends when opening the main WhatsApp CTA. */
  whatsappMessage: string;
}

export const theme: ThemeConfig = {
  siteUrl: "https://juliomontenegro.dev",
  siteName: "Julio Montenegro",
  homeTitle: "Julio Montenegro en Mexicali | Sistemas, CRM y Automatización",
  description:
    "Si las fallas terminan en tu escritorio, ordeno servidores, telefonía VoIP, CRM y proveedores para clínicas y grupos médicos en Mexicali, sin otro sueldo fijo.",
  smoothScroll: false,
  lenis: { lerp: 0.1, wheelMultiplier: 1 },
  buyUrl: "",
  whatsappNumber: "526862101600",
  whatsappMessage: "Hola Julio, vi tu sitio y quiero agendar una llamada para contarte qué está fallando o se está estancando en mi operación y saber si puedes ayudar. ¿Qué días y horarios tienes?",
};

/** Main WhatsApp link (every CTA points here): wa.me/<number>?text=<pre-filled message>. */
export const whatsappUrl = `https://wa.me/${theme.whatsappNumber}?text=${encodeURIComponent(theme.whatsappMessage)}`;
