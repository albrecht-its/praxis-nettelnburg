// Erzeugt die ausgelieferten Bilder aus den Originalen in assets-src/.
// Je Foto: AVIF + WebP + JPEG (Fallback) in zwei Breiten; dazu Logo-Varianten,
// Favicons und das Open-Graph-Bild. Aufruf: npm run images
// assets-src/ ist nicht im Repo (Originale ~90 MB, Quelle: praxis-nettelnburg.de).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'assets-src');
const out = path.join(root, 'public', 'images');
fs.mkdirSync(out, { recursive: true });

const PHOTOS = ['DSC07604', 'IMG_3822', 'IMG_3821', 'IMG_3725', 'DSC07594', 'IMG_6133-Meyer-2', 'IMG_3859', 'IMG_55971', 'IMG_3739'];
const WIDTHS = { landscape: [800, 1600], portrait: [600, 1200] };

for (const name of PHOTOS) {
  const input = path.join(src, `${name}.jpg`);
  const base = sharp(input).rotate();
  const { width, height } = await base.metadata();
  const portrait = height > width;
  for (const w of WIDTHS[portrait ? 'portrait' : 'landscape']) {
    const img = sharp(input).rotate().resize({ width: w, withoutEnlargement: true });
    await img.clone().avif({ quality: 55, effort: 6 }).toFile(path.join(out, `${name}-${w}.avif`));
    await img.clone().webp({ quality: 74 }).toFile(path.join(out, `${name}-${w}.webp`));
    await img.clone().jpeg({ quality: 76, progressive: true, mozjpeg: true }).toFile(path.join(out, `${name}-${w}.jpg`));
  }
  console.log(`${name} (${portrait ? 'hoch' : 'quer'})`);
}

// Teamfoto (Hero), Original 2560x1217 PNG von praxis-nettelnburg.de.
const team = path.join(src, 'Gruppenbild-h.png');
for (const w of [900, 1800]) {
  const img = sharp(team).resize({ width: w });
  await img.clone().avif({ quality: 55, effort: 6 }).toFile(path.join(out, `Gruppenbild-h-${w}.avif`));
  await img.clone().webp({ quality: 76 }).toFile(path.join(out, `Gruppenbild-h-${w}.webp`));
  await img.clone().jpeg({ quality: 78, progressive: true, mozjpeg: true }).toFile(path.join(out, `Gruppenbild-h-${w}.jpg`));
}
console.log('Gruppenbild-h (Hero)');

// Open-Graph-Bild: Teamfoto der Praxis, 1200x630.
await sharp(team).resize(1200, 630, { fit: 'cover' })
  .jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(out, 'og-praxis.jpg'));

// Logo und Favicons.
const logo = path.join(src, 'logo.png');
await sharp(logo).resize(160).png({ compressionLevel: 9 }).toFile(path.join(out, 'logo-160.png'));
await sharp(logo).resize(160).webp({ quality: 90 }).toFile(path.join(out, 'logo-160.webp'));
await sharp(logo).resize(560).webp({ quality: 85 }).toFile(path.join(out, 'logo-560.webp'));
await sharp(logo).resize(512).png({ compressionLevel: 9 }).toFile(path.join(out, 'logo-512.png'));
await sharp(logo).resize(48).png().toFile(path.join(root, 'public', 'favicon.png'));
await sharp(logo).resize(180).flatten({ background: '#ffffff' }).png().toFile(path.join(root, 'public', 'apple-touch-icon.png'));
console.log('Logo, Favicons, OG-Bild');
