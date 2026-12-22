/**
 * Analytics / tag configuration.
 *
 * Astro inlinea las variables `PUBLIC_*` en el build estático en tiempo de
 * compilación, así que `PUBLIC_GTM_ID` debe existir cuando corre
 * `npm run build`: en Coolify se define como variable de la aplicación, y en
 * local vía `.env`. El valor es público por diseño.
 *
 * GA4 vive dentro del contenedor de Google Tag Manager; el sitio solo carga
 * el contenedor y entrega las señales de Consent Mode.
 */

const gtmId = import.meta.env.PUBLIC_GTM_ID ?? ''

export const analyticsConfig = {
  /** ID del contenedor de Google Tag Manager, p. ej. `GTM-XXXXXXX`. */
  gtmId,
  /** True cuando el contenedor debe renderizarse. */
  isConfigured: Boolean(gtmId),
  /**
   * Hostnames donde el contenedor puede cargarse.
   *
   * Dev y producción se construyen desde el mismo repositorio y comparten
   * `PUBLIC_GTM_ID`, así que el ID resuelve al mismo contenedor en ambos.
   * Gatear por hostname mantiene un solo artefacto y evita que las visitas
   * internas a dev y local entren a GA4 como tráfico real.
   *
   * La comprobación corre en el navegador al cargar la página
   * (`TagManager.astro`), por lo que esta lista solo contiene hosts de
   * producción.
   */
  allowedHosts: ['juliomontenegro.dev', 'www.juliomontenegro.dev'],
  /**
   * Parámetro de query que carga el contenedor en cualquier otro host, para
   * revisar Consent Mode y tags en dev (`?gtm_debug=1`).
   */
  debugQueryParam: 'gtm_debug',
} as const
