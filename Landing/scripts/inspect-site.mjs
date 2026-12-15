import { mkdir, writeFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium, devices } from '@playwright/test';

const baseURL = process.env.FIC_BASE_URL ?? 'http://127.0.0.1:4175';
const server = process.env.FIC_BASE_URL ? undefined : spawn(process.execPath, ['scripts/serve.mjs'], {
  stdio: 'inherit', env: { ...process.env, FIC_PORT: '4175' },
});
let browser;
try {
  await mkdir('.technical/screens', { recursive: true });
  for (let i = 0; i < 40; i++) {
    try { if ((await fetch(baseURL)).ok) break; } catch { /* awaiting the preview */ }
    await delay(100);
  }
  browser = await chromium.launch({ channel: process.env.FIC_CHROME_CHANNEL || undefined });
  const desktop = await browser.newPage({ baseURL, viewport: { width: 1440, height: 1050 } });
  for (const [path, label] of [['/', 'inicio-desktop'], ['/en/services/education-and-bilingual-learning/', 'ficha-en'], ['/soluciones/', 'soluciones'], ['/servicios/', 'servicios-bento'], ['/proyectos/', 'proyectos']]) {
    await desktop.goto(path);
    await desktop.evaluate(() => document.fonts.ready);
    await desktop.screenshot({ path: '.technical/screens/' + label + '.png' });
  }
  await desktop.close();

  const mobile = await browser.newPage({ baseURL, ...devices['Pixel 7'] });
  const cdp = await mobile.context().newCDPSession(mobile);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await mobile.addInitScript(() => {
    window.ficEvents = [];
    new PerformanceObserver(list => {
      for (const event of list.getEntries()) {
        if (event.interactionId) window.ficEvents.push({ duration: event.duration, id: event.interactionId });
      }
    }).observe({ type: 'event', buffered: true, durationThreshold: 16 });
  });
  await mobile.goto('/');
  await mobile.evaluate(() => document.fonts.ready);
  await mobile.screenshot({ path: '.technical/screens/inicio-mobile.png' });
  const menu = mobile.locator('.menu-trigger');
  for (let attempt = 0; attempt < 6; attempt++) {
    await menu.tap();
    await delay(250);
  }
  await menu.tap();
  await delay(250);
  await mobile.screenshot({ path: '.technical/screens/menu-mobile.png' });
  const timing = await mobile.evaluate(() => ({
    device: 'Pixel 7 emulado con CPU 4×',
    action: 'Siete toques alternando el menú',
    interactionCount: performance.interactionCount,
    durationThreshold: 16,
    entries: window.ficEvents,
  }));
  await writeFile('.technical/interaction-timing.json', JSON.stringify(timing, null, 2));
  console.log(JSON.stringify(timing));
} finally {
  await browser?.close();
  server?.kill();
}
