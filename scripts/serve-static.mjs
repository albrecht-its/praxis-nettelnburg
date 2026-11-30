// Lokaler Testserver für den fertigen Build (dist/public), verhält sich wie der
// spätere Webserver: Datei → {pfad}/index.html → sonst 404.html mit Status 404.
// Kein SPA-Fallback (anders als `vite preview`). Aufruf: npm run serve
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist', 'public');
const port = Number(process.env.PORT ?? 4174);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.avif': 'image/avif', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json' };

function resolve(urlPath) {
  const clean = path.normalize(decodeURIComponent(urlPath)).replace(/^([/\\])+/, '');
  for (const candidate of [clean, path.join(clean, 'index.html')]) {
    const file = path.join(root, candidate);
    if (file.startsWith(root) && fs.existsSync(file) && fs.statSync(file).isFile()) return file;
  }
  return null;
}

http.createServer((req, res) => {
  const urlPath = new URL(req.url ?? '/', 'http://x').pathname;
  const file = resolve(urlPath);
  const status = file ? 200 : 404;
  const target = file ?? path.join(root, '404.html');
  res.writeHead(status, { 'Content-Type': types[path.extname(target)] ?? 'application/octet-stream', 'Cache-Control': 'no-cache' });
  fs.createReadStream(target).pipe(res);
}).listen(port, '127.0.0.1', () => console.log(`Build unter http://localhost:${port} (wie Webserver, ohne SPA-Fallback)`));
