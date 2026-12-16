import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const args = process.argv.slice(2);
const useHost = args.includes('--host') || args.includes('-H');
const host = useHost ? '0.0.0.0' : '127.0.0.1';
const port = Number(process.env.PORT || 3000);
const basePath = '/prototype-pour-agence-immobili-re';
const outDir = path.resolve(process.cwd(), 'out');

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.ico': 'image/x-icon',
};

const compressible = new Set(['.html', '.js', '.css', '.json', '.svg', '.txt']);

function resolveStaticFile(urlPath) {
  let clean = decodeURIComponent(urlPath.split('?')[0]);
  if (clean === '/' || clean === '') {
    return { redirect: `${basePath}/` };
  }
  if (clean === `${basePath}.txt`) {
    const rootTxt = path.join(outDir, 'index.txt');
    if (fs.existsSync(rootTxt)) return { filePath: rootTxt };
  }
  if (!clean.startsWith(basePath)) {
    return null;
  }
  let rel = clean.slice(basePath.length);
  if (rel.length > 1 && rel.endsWith('/')) {
    return { redirect: `${basePath}${rel.replace(/\/+$/, '')}` };
  }
  if (!rel || rel === '/') rel = '/index.html';
  const relTrimmed = rel.replace(/\/+$/, '');

  const candidates = [
    path.join(outDir, rel),
    path.join(outDir, `${relTrimmed}.html`),
    path.join(outDir, relTrimmed, 'index.html'),
  ];

  for (const candidate of candidates) {
    const resolved = path.resolve(candidate);
    if (!resolved.startsWith(outDir)) continue;
    if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
      return { filePath: resolved };
    }
  }
  return null;
}

const server = http.createServer((req, res) => {
  const result = resolveStaticFile(req.url || '/');
  if (result?.redirect) {
    res.writeHead(302, { Location: result.redirect });
    res.end();
    return;
  }
  if (!result?.filePath) {
    const notFound = path.join(outDir, '404.html');
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    if (fs.existsSync(notFound)) {
      fs.createReadStream(notFound).pipe(res);
    } else {
      res.end('Not found');
    }
    return;
  }

  const ext = path.extname(result.filePath).toLowerCase();
  const contentType = mimeTypes[ext] || 'application/octet-stream';
  const isImmutable =
    result.filePath.includes(`${path.sep}_next${path.sep}static${path.sep}`) ||
    ['.webp', '.jpg', '.jpeg', '.png', '.svg', '.woff2', '.ico'].includes(ext);
  const headers = {
    'Content-Type': contentType,
    'Cache-Control': isImmutable ? 'public, max-age=31536000, immutable' : 'public, max-age=3600',
  };

  const acceptEncoding = req.headers['accept-encoding'] || '';
  if (compressible.has(ext) && acceptEncoding.includes('gzip')) {
    headers['Content-Encoding'] = 'gzip';
    res.writeHead(200, headers);
    fs.createReadStream(result.filePath).pipe(zlib.createGzip()).pipe(res);
  } else {
    res.writeHead(200, headers);
    fs.createReadStream(result.filePath).pipe(res);
  }
});

server.listen(port, host, () => {
  console.log(`Production export server listening on http://${host}:${port}${basePath}`);
});
