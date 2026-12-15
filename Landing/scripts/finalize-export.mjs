import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';

const output = fileURLToPath(new URL('../apps/web/out/', import.meta.url));
let pages = 0;
let removals = 0;

function attr(node, name) {
  return node.attrs?.find(item => item.name === name)?.value;
}

function frameworkBoot(node) {
  if (node.tagName === 'script') {
    const source = attr(node, 'src');
    if (source?.startsWith('/_next/static/')) return true;
    if (source || attr(node, 'type')) return false;
    const code = node.childNodes?.[0]?.value?.trimStart() ?? '';
    return code.startsWith('self.__next_f')
      || code.startsWith('(self.__next_f')
      || (attr(node, 'id') === '_R_' && code.startsWith('(globalThis["TURBOPACK"]'));
  }
  return node.tagName === 'link'
    && attr(node, 'rel') === 'preload'
    && attr(node, 'as') === 'script'
    && attr(node, 'href')?.startsWith('/_next/static/');
}

function collectRanges(node, ranges) {
  if (frameworkBoot(node)) {
    const location = node.sourceCodeLocation;
    if (!location) throw new Error('Next.js bootstrap without a source location');
    ranges.push([location.startOffset, location.endOffset]);
    return;
  }
  for (const child of node.childNodes ?? []) collectRanges(child, ranges);
}

for (const file of await readdir(output, { recursive: true, withFileTypes: true })) {
  if (!file.isFile() || !file.name.endsWith('.html')) continue;
  const path = join(file.parentPath, file.name);
  let html = await readFile(path, 'utf8');
  const ranges = [];
  collectRanges(parse(html, { sourceCodeLocationInfo: true }), ranges);
  for (const [start, end] of ranges.sort((a, b) => b[0] - a[0])) {
    html = html.slice(0, start) + html.slice(end);
  }
  if (/self\.__next_f|<script\b[^>]+src="\/_next\/static\//.test(html)) {
    throw new Error('Unexpected framework bootstrap in ' + path);
  }
  await writeFile(path, html);
  pages++;
  removals += ranges.length;
}

if (pages < 25 || removals === 0) throw new Error('Incomplete Next.js export');
console.log('Static HTML ready: ' + pages + ' documents, ' + removals + ' framework bootstrap elements removed.');
