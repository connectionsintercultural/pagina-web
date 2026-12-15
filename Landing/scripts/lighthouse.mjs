import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import lighthouse from 'lighthouse';

const lighthouseRequire = createRequire(import.meta.resolve('lighthouse'));
const { launch } = await import(pathToFileURL(lighthouseRequire.resolve('chrome-launcher')).href);

const output = resolve('.technical/lighthouse');
const port = process.env.FIC_PORT ?? '4174';
const base = process.env.FIC_BASE_URL ?? 'http://127.0.0.1:' + port;
const routes = process.argv.slice(2);
if (!routes.length) routes.push('/', '/en/', '/servicios/', '/en/services/education-and-bilingual-learning/', '/contacto/', '/proyectos/');
const server = process.env.FIC_BASE_URL ? undefined : spawn(process.execPath, ['scripts/serve.mjs'], {
  stdio: 'inherit',
  env: { ...process.env, FIC_PORT: port },
});

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt++) {
    try { if ((await fetch(base)).ok) return; } catch { /* awaiting the preview */ }
    await delay(100);
  }
  throw new Error('Preview unreachable at ' + base);
}

let chrome;
try {
  await mkdir(output, { recursive: true });
  await waitForServer();
  chrome = await launch({ chromeFlags: ['--headless', '--disable-extensions'], chromePath: process.env.CHROME_PATH });
  const results = [];
  for (const path of routes) {
    const run = await lighthouse(new URL(path, base).href, {
      port: chrome.port, logLevel: 'error', output: 'html', formFactor: 'mobile',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    });
    if (!run || run.lhr.runtimeError) throw new Error(run?.lhr.runtimeError?.message ?? 'No Lighthouse result');
    const { audits, categories, environment, configSettings, lighthouseVersion } = run.lhr;
    const slug = path.replace(/^\/|\/$/g, '').replaceAll('/', '--') || 'inicio';
    const report = resolve(output, slug + '.html');
    await writeFile(report, run.report);
    results.push({
      path, report: slug + '.html', lighthouseVersion, environment,
      formFactor: configSettings.formFactor,
      throttling: configSettings.throttling,
      scores: Object.fromEntries(Object.entries(categories).map(([key, value]) => [key, Math.round(value.score * 100)])),
      lcp: audits['largest-contentful-paint'].numericValue,
      cls: audits['cumulative-layout-shift'].numericValue,
      tbt: audits['total-blocking-time'].numericValue,
      issues: Object.entries(audits).filter(([, audit]) => audit.score !== null && audit.score < 1 && audit.scoreDisplayMode === 'binary').map(([key]) => key),
    });
  }
  await writeFile(resolve(output, 'summary.json'), JSON.stringify(results, null, 2));
  console.table(results.map(({ path, scores, lcp, cls, tbt, issues }) => ({ path, ...scores, lcp: Math.round(lcp), cls, tbt: Math.round(tbt), issues: issues.join(', ') })));
} finally {
  await chrome?.kill();
  server?.kill();
}
