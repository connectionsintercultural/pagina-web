import { mkdir, readFile, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const origin = process.env.FIC_BASE_URL ?? 'http://127.0.0.1:8080';
const get = path => fetch(new URL(path, origin), { redirect: 'manual' });
const results = [];

const sitemap = await get('/sitemap.xml');
assert.equal(sitemap.status, 200);
const paths = Array.from((await sitemap.text()).matchAll(/<loc>(https:\/\/www\.interculturalconnections\.org[^<]*)<\/loc>/g), ([, url]) => new URL(url).pathname);
assert.equal(paths.length, 26);
for (const path of paths) {
  const response = await get(path);
  assert.equal(response.status, 200, path);
  await response.body.cancel();
  results.push({ path, status: response.status });
}

const rules = await readFile('deploy/nginx/legacy-map.conf', 'utf8');
const redirects = Array.from(rules.matchAll(/^\s*~\^(\/[^?]+)\/\?\$ (\/[^;]+);$/gm));
assert.ok(redirects.length > 0);
for (const [, oldPath, newPath] of redirects) {
  for (const path of [oldPath + '?ref=prueba', oldPath + '/?ref=prueba']) {
    const response = await get(path);
    assert.equal(response.status, 302, path);
    const location = response.headers.get('location');
    assert.equal(location, newPath + '?ref=prueba', path);
    await response.body.cancel();
    const destination = await get(location);
    assert.equal(destination.status, 200, location);
    await destination.body.cancel();
    results.push({ path, status: response.status, location, targetStatus: destination.status });
  }
}

for (const path of ['/en/absent/', '/no-existe/', '/proyectos-detallados/', '/noticias/', '/404.html']) {
  const response = await get(path);
  assert.equal(response.status, 404, path);
  assert.match(await response.text(), /Página no encontrada/);
  results.push({ path, status: response.status });
}

for (const [path, type] of [
  ['/sitemap.xml', 'xml'], ['/robots.txt', 'text/plain'], ['/images/editorial/alianzas-territoriales-mobile-540.avif', 'image/avif'],
  ['/images/formacion/detalle-taller-colaborativo-480.webp', 'image/webp'],
]) {
  const response = await get(path);
  assert.equal(response.status, 200, path);
  const contentType = response.headers.get('content-type');
  assert.ok(contentType?.includes(type), path);
  await response.body.cancel();
  results.push({ path, status: response.status, contentType });
}

await mkdir('.technical', { recursive: true });
await writeFile('.technical/nginx-smoke.json', JSON.stringify(results, null, 2));
console.log(results.length + ' comprobaciones HTTP de Nginx correctas.');
