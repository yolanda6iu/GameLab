// Local portfolio review. Serve only the site, never the checkout or working folders.
import http from 'node:http';
import path from 'node:path';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const port = 8386;
const types = {
  html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8', vtt: 'text/vtt; charset=utf-8',
  mp4: 'video/mp4', mp3: 'audio/mpeg', woff2: 'font/woff2',
  jpg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml'
};

const server = http.createServer((req, res) => {
  const fail = code => { res.writeHead(code); res.end(); };
  if (!['localhost:' + port, '127.0.0.1:' + port].includes(req.headers.host)) return fail(403);
  if (!['GET', 'HEAD'].includes(req.method)) return fail(405);
  let url;
  try { url = decodeURIComponent(req.url.split('?')[0]); } catch { return fail(400); }
  if (url === '/') url = '/index.html';
  if (/[\\:\x00]/.test(url) || url.includes('..') || url.includes('/.')) return fail(404);
  if (!/^\/(index\.html|shaders\.html|projects\/\w+\.html|assets\/(css|js|audio|fonts|img)\/.+)$/.test(url)) return fail(404);
  const ext = path.extname(url).slice(1).toLowerCase();
  if (!Object.hasOwn(types, ext)) return fail(404);

  const file = path.join(root, url);
  const stat = fs.statSync(file, {throwIfNoEntry: false});
  if (!stat?.isFile()) return fail(404);
  res.setHeader('Content-Type', types[ext]);
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Accept-Ranges', 'bytes');
  const {size} = stat;
  let start = 0, end = size - 1;
  if (req.headers.range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
    if (!match || (!match[1] && !match[2])) return fail(416);
    start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
    if (match[1] && match[2]) end = Math.min(end, Number(match[2]));
    if (start > end) {
      res.setHeader('Content-Range', 'bytes */' + size);
      return fail(416);
    }
    res.setHeader('Content-Range', `bytes ${start}-${end}/${size}`);
  }
  res.setHeader('Content-Length', end - start + 1);
  res.writeHead(req.headers.range ? 206 : 200);
  if (req.method === 'HEAD' || !size) return res.end();
  const stream = fs.createReadStream(file, {start, end});
  res.on('close', () => stream.destroy());
  stream.on('error', () => res.destroy());
  stream.pipe(res);
});
server.listen(port, '127.0.0.1', () => console.log('Portfolio preview at http://localhost:' + port + '/'));
