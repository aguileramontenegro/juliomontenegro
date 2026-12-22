/**
 * Configuración del consentimiento de cookies.
 *
 * El sitio corre Google Tag Manager con Consent Mode v2. Los defaults son por
 * región: quienes visitan el EEE, Reino Unido y Suiza empiezan con todas las
 * señales no esenciales denegadas (se requiere consentimiento previo), mientras
 * que el resto del mundo empieza con todo concedido (tracking completo) salvo
 * que el visitante lo rechace en el banner.
 *
 * La decisión guardada vive en `localStorage` bajo `storageKey`, versionada
 * para que un cambio futuro en las categorías vuelva a pedir consentimiento.
 */

/** Categorías no esenciales que expone el banner y el runtime. */
export type ConsentCategory = 'analytics' | 'marketing'

/** Forma persistida en localStorage una vez que el visitante decide. */
export interface StoredConsent {
  version: number
  timestamp: number
  analytics: boolean
  marketing: boolean
}

/** API pública expuesta en `window.siteConsent` por `ConsentMode.astro`. */
export interface ConsentApi {
  get: () => StoredConsent | null
  has: (category: ConsentCategory) => boolean
  save: (analytics: boolean, marketing: boolean) => StoredConsent
  acceptAll: () => StoredConsent
  rejectAll: () => StoredConsent
  open: () => void
  onChange: (callback: (state: StoredConsent) => void) => void
}

export const consentConfig = {
  /** Incrementar para volver a pedir consentimiento tras cambiar categorías o proveedores. */
  version: 1,
  /** Clave de localStorage que guarda la decisión del visitante. */
  storageKey: 'site_consent',
  /**
   * Regiones donde Google exige consentimiento previo: estados del EEE,
   * Reino Unido y Suiza (códigos ISO 3166-1 alpha-2).
   */
  restrictedRegions: [
    'AT',
    'BE',
    'BG',
    'HR',
    'CY',
    'CZ',
    'DK',
    'EE',
    'FI',
    'FR',
    'DE',
    'GR',
    'HU',
    'IS',
    'IE',
    'IT',
    'LV',
    'LI',
    'LT',
    'LU',
    'MT',
    'NL',
    'NO',
    'PL',
    'PT',
    'RO',
    'SK',
    'SI',
    'ES',
    'SE',
    'GB',
    'CH',
  ],
} as const
