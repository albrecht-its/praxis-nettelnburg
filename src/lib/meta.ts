/** Titel und Description je Route (Prerendering + Client-Navigation). */
export const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Hausarztpraxis Nettelnburg – Fachärzte für Allgemeinmedizin in Hamburg',
    description: 'Hausarztpraxis Nettelnburg, Ameisweg 6, 21035 Hamburg: ehrliche und sichere Hausarztmedizin, Palliativmedizin, McKenzie-Therapie, Chirotherapie. Sprechzeiten, Leistungen und Anfahrt.',
  },
  '/impressum': {
    title: 'Impressum – Hausarztpraxis Nettelnburg',
    description: 'Impressum der Hausarztpraxis Nettelnburg, Ameisweg 6, 21035 Hamburg: Verantwortliche, Ärztekammer, Kassenärztliche Vereinigung und Berufsrecht.',
  },
  '/datenschutz': {
    title: 'Datenschutz – Hausarztpraxis Nettelnburg',
    description: 'Datenschutzhinweise der Hausarztpraxis Nettelnburg in Hamburg. Die Datenschutzerklärung wird von der Praxis ergänzt.',
  },
  '/404': {
    title: 'Seite nicht gefunden – Hausarztpraxis Nettelnburg',
    description: 'Diese Seite gibt es leider nicht. Zur Startseite der Hausarztpraxis Nettelnburg.',
  },
};

export const PRERENDER_ROUTES = ['/', '/impressum', '/datenschutz'];
