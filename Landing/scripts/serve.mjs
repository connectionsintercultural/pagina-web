import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../apps/web/out/', import.meta.url));
const prefix = resolve(root) + sep;
const port = Number(process.env.FIC_PORT ?? 4173);
const types = {
  '.html': 'text/html; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.xml': 'application/xml; charset=utf-8',
  '.woff2': 'font/woff2', '.avif': 'image/avif', '.webp': 'image/webp',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
};

async function fileInfo(file) {
  try { return await stat(file); } catch (error) {
    if (error.code !== 'ENOENT' && error.code !== 'ENOTDIR') throw error;
    return undefined;
  }
}

createServer(async (request, response) => {
  try {
    const url = new URL(request.url ?? '/', 'http://127.0.0.1');
    const path = decodeURIComponent(url.pathname);
    let file = resolve(root, '.' + path);
    if (!(file + sep).startsWith(prefix) || path.includes('\\')) {
      response.writeHead(400).end();
      return;
    }
    const result = await fileInfo(file);
    if (result?.isDirectory() && !url.pathname.endsWith('/')) {
      response.writeHead(308, { location: url.pathname + '/' + url.search }).end();
      return;
    }
    if (result?.isDirectory()) file = resolve(file, 'index.html');
    let info = await fileInfo(file);
    let status = 200;
    if (!info?.isFile()) {
      file = resolve(root, '404.html');
      info = await fileInfo(file);
      status = 404;
    }
    if (!info?.isFile()) {
      response.writeHead(status).end();
      return;
    }
    response.writeHead(status, {
      'content-type': types[extname(file)] ?? 'application/octet-stream',
      'content-length': info.size,
      'cache-control': path.startsWith('/_next/static/') ? 'public, max-age=31536000, immutable' : 'no-cache',
      'x-content-type-options': 'nosniff',
    });
    if (request.method === 'HEAD') response.end();
    else createReadStream(file).pipe(response);
  } catch (error) {
    response.writeHead(error instanceof URIError ? 400 : 500).end();
  }
}).listen(port, '127.0.0.1', () => console.log('Serving export at http://127.0.0.1:' + port + '/'));
