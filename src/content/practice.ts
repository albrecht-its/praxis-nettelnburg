export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const img = (f: string) => `${BASE}/images/${f}`;

export const PRACTICE = {
  name: 'Hausarztpraxis Nettelnburg',
  tagline: 'Fachärzte für Allgemeinmedizin',
  street: 'Ameisweg 6',
  city: '21035 Hamburg',
  phone: '040 735 55 66',
  phoneHref: 'tel:+49407355566',
  fax: '040 735 98 775',
  email: 'info@praxis-nettelnburg.de',
  quote: 'Wir machen ehrliche und sichere Medizin und sind dabei freundlich und effizient!',
  hvv: 'https://www.hvv.de/linking-service/show/071a1d3d10d7466caab87695b7e6cae8',
  maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Ameisweg 6, 21035 Hamburg'),
  newsletter: 'https://praxis-nettelnburg.de/newsletter-2/',
};

export const DOCTORS = [
  { name: 'Dr. med. Frank Stüven', role: 'Facharzt für Allgemeinmedizin', note: 'Chirotherapie', initials: 'FS' },
  { name: 'Dr. med. Anne-Marie Stüven', role: 'Fachärztin für Allgemeinmedizin', initials: 'AS' },
  { name: 'Andrea Lutter', role: 'Angestellte Ärztin', initials: 'AL' },
];

export const NAV = [
  { id: 'start', label: 'Start' },
  { id: 'praxis', label: 'Praxis & Team' },
  { id: 'leistungen', label: 'Leistungen' },
  { id: 'nachhaltigkeit', label: 'Nachhaltigkeit' },
  { id: 'aktuelles', label: 'Aktuelles' },
  { id: 'kontakt', label: 'Kontakt & Anfahrt' },
];

/** Fotos liegen als <name>-<breite>.(avif|webp|jpg) in public/images
 *  (erzeugt von scripts/images.mjs). Querformat: 800/1600, Hochformat: 600/1200. */
export type Photo = { name: string; w: number; h: number; alt: string };
export const HERO: Photo = { name: 'Gruppenbild-h', w: 1800, h: 856, alt: 'Das Team der Hausarztpraxis Nettelnburg gemeinsam hinter dem Empfangstresen' };
export const PHOTOS: Photo[] = [
  { name: 'DSC07604', w: 1600, h: 1067, alt: 'Heller Arbeitsplatz in der Praxis: eine Mitarbeiterin in blauer Praxiskleidung am Schreibtisch vor großen Fenstern' },
  { name: 'IMG_3725', w: 1600, h: 1067, alt: 'Mitarbeiterin in blauer Praxiskleidung schreibt am Empfangsarbeitsplatz' },
  { name: 'IMG_3822', w: 1200, h: 1800, alt: 'Mitarbeiterin in blauer Praxiskleidung telefoniert am Schreibtisch' },
  { name: 'DSC07594', w: 1200, h: 1800, alt: 'Lächelnde Mitarbeiterin mit Brille sortiert Unterlagen am Empfang' },
  { name: 'IMG_6133-Meyer-2', w: 1200, h: 1800, alt: 'Mitarbeiterin mit Headset lächelt am Empfangstresen' },
  { name: 'IMG_3859', w: 1600, h: 1067, alt: 'Arzt in blauer Praxiskleidung mit Arzttasche auf dem Flur, unterwegs zum Hausbesuch' },
  { name: 'IMG_55971', w: 1200, h: 1800, alt: 'Mitarbeiterin mit Stethoskop misst einem Patienten den Blutdruck' },
  { name: 'IMG_3821', w: 1200, h: 1800, alt: 'Zwei Mitarbeiterinnen besprechen Unterlagen am Arbeitsplatz' },
  { name: 'IMG_3739', w: 1600, h: 1067, alt: 'Zwei Mitarbeiterinnen am Empfang, eine telefoniert' },
];

export const sizesFor = (p: Photo) => (p.name === 'Gruppenbild-h' ? [900, 1800] : p.w > p.h ? [800, 1600] : [600, 1200]);
