import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const port = Number(process.env.PORT || 8765);
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml' };
const server = http.createServer(async (req, res) => {
  const headers = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer' };
  try {
    if (!['GET', 'HEAD'].includes(req.method)) { res.writeHead(405, headers); return res.end(); }
    // Static preview intentionally serves only frontend assets and index.html.
    const url = new URL(req.url, 'http://localhost');
    const path = decodeURIComponent(url.pathname);
    const relative = path === '/' ? 'index.html' : path.replace(/^\/+/, '');
    if (relative !== 'index.html' && !/^assets\/(?:css|js|icons)\/[a-zA-Z0-9._-]+$/.test(relative)) {
      res.writeHead(404, headers); return res.end('Not found');
    }
    const target = resolve(root, relative);
    if (!target.startsWith(root + sep) || !(await stat(target)).isFile()) throw new Error('Missing');
    const data = await readFile(target);
    res.writeHead(200, { ...headers, 'Content-Type': mime[extname(target)] || 'application/octet-stream' });
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch { res.writeHead(404, headers); res.end('Not found'); }
});
server.on('error', error => { console.error(error.message); process.exitCode = 1; });
server.listen(port, '127.0.0.1', () => console.log(`ACSJZ preview: http://127.0.0.1:${port}/ (local only)`));
