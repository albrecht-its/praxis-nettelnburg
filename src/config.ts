/**
 * Zentrale Konfiguration. Alles, was sich zwischen Entwurf und Livegang
 * ändert, steht hier.
 */

/**
 * Link zur Online-Rezeption (Termine, Rezepte, AU).
 * EINZIGE Stelle für diesen Link. Solange leer, öffnen alle
 * „Online-Rezeption“-Schaltflächen einen Hinweisdialog mit der Telefonnummer.
 * Sobald eine URL eingetragen ist, führen sie direkt dorthin (neues Fenster).
 * Beispiel: 'https://www.doctolib.de/...' oder der Link des Praxis-Systems.
 */
export const ONLINE_REZEPTION_URL = '';

/** Kanonische, öffentliche Basis-URL ohne abschließenden Slash
 *  (Canonical, Open Graph, sitemap.xml). Zum Livegang auf die echte Domain setzen. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL ?? 'https://nettelnburg.albrecht-its.de').replace(/\/$/, '');

/** Entwurfsmodus: noindex, robots.txt gesperrt, Entwurfshinweise.
 *  Mit VITE_DRAFT_MODE=false abschalten (Livegang). */
export const DRAFT_MODE = import.meta.env.VITE_DRAFT_MODE !== 'false';
