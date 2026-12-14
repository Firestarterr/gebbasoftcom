// Local preview on http://localhost:4173. Rebuilds on every page load,
// so edit a file in content/ and refresh the browser.
// Only this computer can reach it, unless HOST=0.0.0.0 opens it to the local network.

import { execFile } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const root = fileURLToPath(new URL('./', import.meta.url));
const dist = join(root, 'dist');
const port = Number(process.env.PORT ?? 4173);
const host = process.env.HOST ?? '127.0.0.1';
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.vcf': 'text/vcard; charset=utf-8',
};

const build = () => promisify(execFile)(process.execPath, [join(root, 'build.mjs')]);
await build();

// A build empties dist/, so builds and file reads take turns.
let queue = Promise.resolve();
const inTurn = (task) => {
  const result = queue.then(task);
  queue = result.catch(() => {});
  return result;
};

createServer(async (request, response) => {
  try {
    let path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (path.endsWith('/')) path += 'index.html';
    else if (!extname(path)) {
      response.writeHead(301, { location: `${path}/` }).end();
      return;
    }
    const file = normalize(join(dist, path));
    if (!file.startsWith(dist + sep)) throw new Error('outside dist');
    const body = await inTurn(async () => {
      if (path.endsWith('.html')) await build();
      return readFile(file);
    });
    response.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' }).end(body);
  } catch (error) {
    if (error.stderr) {
      response.writeHead(500, { 'content-type': types['.txt'] }).end(error.stderr);
      return;
    }
    const body = await inTurn(() => readFile(join(dist, '404.html'))).catch(() => 'Not found');
    response.writeHead(404, { 'content-type': types['.html'] }).end(body);
  }
}).listen(port, host, () => console.log(`Preview: http://localhost:${port}${host === '0.0.0.0' ? ' (also open to the local network)' : ''}`));
