// Prerendering nach `vite build` (Client) + `vite build --ssr` (Server).
// Rendert jede Route zu statischem HTML mit eigenem <title>/<meta>/<link canonical>
// und Open Graph, erzeugt JSON-LD (MedicalClinic/Physician), sitemap.xml, robots.txt, 404.html.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const clientDir = path.join(root, 'dist', 'public');
const serverEntry = pathToFileURL(path.join(root, 'dist', 'server', 'entry-server.js')).href;

const { render, ROUTE_META, PRERENDER_ROUTES, SITE_URL, DRAFT_MODE, PRACTICE, DOCTORS, HOURS } = await import(serverEntry);

const OG_IMAGE = `${SITE_URL}/images/og-praxis.jpg`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const urlFor = (route) => (route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`);

const template = fs.readFileSync(path.join(clientDir, 'index.html'), 'utf8');

function schema() {
  const [postalCode, ...cityParts] = PRACTICE.city.split(' ');
  const data = {
    '@context': 'https://schema.org',
    '@type': ['MedicalClinic', 'Physician'],
    name: PRACTICE.name,
    description: PRACTICE.tagline,
    url: `${SITE_URL}/`,
    image: OG_IMAGE,
    logo: `${SITE_URL}/images/logo-512.png`,
    telephone: '+49 40 735 55 66',
    faxNumber: '+49 40 735 98 775',
    email: PRACTICE.email,
    medicalSpecialty: 'PrimaryCare',
    address: { '@type': 'PostalAddress', streetAddress: PRACTICE.street, postalCode, addressLocality: cityParts.join(' '), addressCountry: 'DE' },
    openingHoursSpecification: HOURS.flatMap((h) => h.slots.map(([opens, closes]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.en, opens, closes }))),
    employee: DOCTORS.map((d) => ({ '@type': 'Person', name: d.name, jobTitle: d.role })),
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

function replaceTag(html, regex, value) {
  if (!regex.test(html)) throw new Error(`Prerender: Muster nicht gefunden: ${regex}`);
  return html.replace(regex, value);
}

function buildHead(html, { title, description, url, noindex }) {
  const robots = DRAFT_MODE || noindex ? 'noindex, nofollow' : 'index, follow';
  html = replaceTag(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  html = replaceTag(html, /<meta name="description" content="[\s\S]*?" \/>/, `<meta name="description" content="${esc(description)}" />`);
  html = replaceTag(html, /<meta name="robots" content="[\s\S]*?" \/>/, `<meta name="robots" content="${robots}" />`);
  html = replaceTag(html, /<link rel="canonical" href="[\s\S]*?" \/>/, `<link rel="canonical" href="${esc(url)}" />`);
  html = replaceTag(html, /<meta property="og:title" content="[\s\S]*?" \/>/, `<meta property="og:title" content="${esc(title)}" />`);
  html = replaceTag(html, /<meta property="og:description" content="[\s\S]*?" \/>/, `<meta property="og:description" content="${esc(description)}" />`);
  html = replaceTag(html, /<meta property="og:url" content="[\s\S]*?" \/>/, `<meta property="og:url" content="${esc(url)}" />`);
  html = replaceTag(html, /<meta property="og:image" content="[\s\S]*?" \/>/, `<meta property="og:image" content="${esc(OG_IMAGE)}" />`);
  html = replaceTag(html, /<!--SCHEMA-->/, schema());
  return html;
}

function writePage(route, outFile, { noindex = false } = {}) {
  const meta = ROUTE_META[route] ?? ROUTE_META['/404'];
  let html = buildHead(template, { title: meta.title, description: meta.description, url: urlFor(route), noindex });
  html = replaceTag(html, /<div id="root"><\/div>/, `<div id="root">${render(route)}</div>`);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, 'utf8');
  return path.relative(clientDir, outFile).replace(/\\/g, '/');
}

const written = [];
for (const route of PRERENDER_ROUTES) {
  const outFile = route === '/' ? path.join(clientDir, 'index.html') : path.join(clientDir, route.slice(1), 'index.html');
  written.push(writePage(route, outFile));
}
// 404 als eigene Datei (Webserver liefert sie bei unbekannten Pfaden aus), immer noindex.
written.push(writePage('/404', path.join(clientDir, '404.html'), { noindex: true }));

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PRERENDER_ROUTES.map((r) => `  <url>\n    <loc>${urlFor(r)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(clientDir, 'sitemap.xml'), sitemap, 'utf8');

const robots = DRAFT_MODE
  ? `# Entwurf/Vorschau – nicht indexieren. Zum Livegang mit VITE_DRAFT_MODE=false neu bauen.\nUser-agent: *\nDisallow: /\n`
  : `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
fs.writeFileSync(path.join(clientDir, 'robots.txt'), robots, 'utf8');

console.log(`Prerender fertig (${SITE_URL}, Entwurf: ${DRAFT_MODE}):`);
written.forEach((f) => console.log('  ' + f));
console.log('  sitemap.xml\n  robots.txt');
