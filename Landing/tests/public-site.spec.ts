import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';
import { copy, email, href, locales, origin, routeIds, serviceIds, socialLinks, telephone, whatsapp } from '../packages/content/src/index';

const wcag = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

for (const locale of locales) {
  for (const id of routeIds) {
    const path = href(locale, id);
    test(path + ' direct load, accessibility, metadata and equivalent language', async ({ page }) => {
      expect((await page.goto(path))?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toHaveCount(1);
      await expect(page).toHaveTitle(/\S.{5,}Intercultural Connections/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S.{15,}/);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', origin + path);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', origin + path);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/images\/brand\/social-2027\.png$/);
      for (const language of locales) {
        await expect(page.locator('link[rel="alternate"][hreflang="' + language + '"]'))
          .toHaveAttribute('href', origin + href(language, id));
      }
      await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', origin + href('es', id));
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
      const accessibility = await new AxeBuilder({ page }).withTags(wcag).analyze();
      expect(accessibility.violations).toEqual([]);

      const equivalent = locale === 'es' ? 'en' : 'es';
      await page.getByRole('banner').getByRole('link', { name: locale === 'es' ? 'English' : 'Español' }).click();
      await expect(page).toHaveURL(new RegExp(href(equivalent, id) + '$'));
      await expect(page.locator('html')).toHaveAttribute('lang', equivalent);
      await expect(page.getByRole('banner').getByRole('link', { name: locale === 'es' ? 'Español' : 'English' }))
        .toHaveAttribute('href', path);
    });
  }
}

test('sitemap, robots, local assets and authentic 404 responses', async ({ page, request }) => {
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBeTruthy();
  const xml = await sitemap.text();
  expect(xml.match(/<loc>/g)).toHaveLength(routeIds.length * locales.length);
  for (const locale of locales) {
    for (const id of routeIds) expect(xml).toContain('<loc>' + origin + href(locale, id) + '</loc>');
  }
  const robots = await request.get('/robots.txt');
  expect(robots.ok()).toBeTruthy();
  expect(await robots.text()).toContain('Sitemap: ' + origin + '/sitemap.xml');
  const og = await request.get('/images/brand/social-2027.png');
  expect(og.ok()).toBeTruthy();
  expect(og.headers()['content-type']).toContain('image/png');
  for (const path of ['/ruta-inexistente/', '/en/missing-page/', '/servicios/no-existe/']) {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Página no encontrada' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content', /noindex/);
  }
  expect((await new AxeBuilder({ page }).withTags(wcag).analyze()).violations).toEqual([]);
});

test('catalog coverage and project CTA without sending a message', async ({ page }) => {
  await page.goto('/');
  const cta = page.getByRole('main').getByRole('link', { name: 'Hablemos de tu proyecto' }).first();
  await expect(cta).toHaveAttribute('href', whatsapp.href);
  // Intercept the user action before it can reach an external service.
  await page.route(whatsapp.href, route => route.fulfill({ status: 200, contentType: 'text/plain', body: 'WhatsApp link reached' }));
  await cta.click();
  await expect(page).toHaveURL(whatsapp.href);

  for (const locale of locales) {
    await page.goto(href(locale, 'services'));
    for (const service of serviceIds) {
      await expect(page.getByRole('main').locator('a[href="' + href(locale, service) + '"]')).toBeVisible();
    }
    await page.goto(href(locale, 'solutions'));
    await expect(page.locator('.audience-grid').getByRole('heading', { level: 2 })).toHaveCount(6);
    await page.goto(href(locale, 'contact'));
    await expect(page.getByRole('main').getByRole('link', { name: /WhatsApp/ })).toHaveAttribute('href', whatsapp.href);
    await expect(page.getByRole('main').getByText(whatsapp.label)).toBeVisible();
    await expect(page.getByRole('main').getByRole('link', { name: email })).toHaveAttribute('href', 'mailto:' + email);
    await expect(page.getByRole('main').getByRole('link', { name: telephone.label })).toHaveAttribute('href', telephone.href);
    await expect(page.locator('main form')).toHaveCount(0);
  }
});

test('keyboard skip link, navigation, focus and reduced motion', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Saltar al contenido' });
  await expect(skip).toBeFocused();
  await expect(skip).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  for (const name of [copy.es.cta, copy.es.explore]) {
    await expect(page.locator('.hero').getByRole('link', { name })).toHaveCSS('transition-property', 'none');
  }
  if (!isMobile) {
    const nav = page.getByRole('navigation', { name: 'Navegación principal' });
    await expect(nav.getByRole('link', { name: 'Inicio' })).toHaveAttribute('aria-current', 'page');
    return;
  }
  const trigger = page.locator('.menu-trigger');
  const panel = page.getByRole('navigation', { name: 'Navegación principal' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(panel).toBeVisible();
  await expect(panel).toHaveCSS('animation-name', 'none');
  expect((await new AxeBuilder({ page }).withTags(wcag).analyze()).violations).toEqual([]);
  await page.keyboard.press('Tab');
  await expect(panel.getByRole('link', { name: 'Inicio' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('accessibility tree exposes landmarks, hero and action', async ({ page }) => {
  await page.goto('/en/');
  const tree = await page.locator('body').ariaSnapshot();
  expect(tree).toContain('banner:');
  expect(tree).toContain('main:');
  expect(tree).toContain('heading "We build bridges to move your projects forward" [level=1]');
  expect(tree).toContain('link "Let’s talk about your project"');
  expect(tree).toContain('contentinfo:');
});

test('home responds at 320 CSS pixels and with JavaScript disabled', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 320, height: 740 }, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.locator('main h1')).toBeVisible();
    expect(await page.locator('html').evaluate(element => element.scrollWidth)).toBe(320);
    await page.locator('summary').click();
    const mobileNav = page.getByRole('navigation', { name: 'Navegación principal' });
    await expect(mobileNav).toBeVisible();
    await mobileNav.getByRole('link', { name: 'Servicios' }).click();
    await expect(page.getByRole('heading', { name: 'Servicios', level: 1 })).toBeVisible();
  } finally { await context.close(); }
});

test('floating WhatsApp, approved symbol and public social profiles', async ({ page, request }) => {
  for (const locale of locales) {
    await page.goto(href(locale, 'projects'));
    const floating = page.locator('.floating-whatsapp');
    await expect(floating).toHaveAccessibleName(copy[locale].contact.action);
    await expect(floating).toHaveAttribute('href', whatsapp.href);
    await expect(floating).toHaveCSS('position', 'fixed');
    await expect(floating.locator('img')).toHaveAttribute('src', '/images/brand/whatsapp.svg');
    await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/images/brand/fic-favicon.png');
    for (const profile of socialLinks) {
      await expect(page.getByRole('contentinfo').getByRole('link', { name: profile.name })).toHaveAttribute('href', profile.href);
    }
    await page.getByRole('contentinfo').scrollIntoViewIfNeeded();
    await expect(floating).toBeInViewport();
    await expect(page.getByRole('heading', { name: 'Impulso Empresarial' })).toBeAttached();
    await expect(page.getByRole('heading', { name: 'CRECE El Copey' })).toBeAttached();
  }
  const favicon = await request.get('/images/brand/fic-favicon.png');
  expect(favicon.ok()).toBeTruthy();
  expect(favicon.headers()['content-type']).toContain('image/png');
});

test('alliance carousel supports pause, resume and reduced motion', async ({ page }) => {
  await page.goto('/');
  const region = page.getByRole('region', { name: copy.es.partners.title });
  const pause = region.getByRole('button', { name: copy.es.partners.pause });
  await expect(region).toHaveAttribute('data-playing', '');
  await expect(region.locator('.partner-track')).toHaveCSS('animation-name', 'partner-loop');
  await pause.focus();
  await page.keyboard.press('Enter');
  await expect(region).not.toHaveAttribute('data-playing');
  await expect(region.locator('.partner-track')).toHaveCSS('animation-name', 'none');
  await region.getByRole('button', { name: copy.es.partners.play }).click();
  await expect(region).toHaveAttribute('data-playing', '');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(region.locator('button')).toBeHidden();
  await expect(region.locator('.partner-group:not([aria-hidden]) li')).toHaveCount(4);
  await expect(region.locator('.partner-group[aria-hidden]')).toBeHidden();
});

test('at 100% zoom the home action and top service content fit the first viewport', async ({ page, isMobile }) => {
  const viewports = isMobile
    ? [{ width: 390, height: 844 }]
    : [{ width: 1280, height: 720 }, { width: 1440, height: 900 }];
  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    for (const locale of locales) {
      await page.goto(href(locale, 'home'));
      const primary = page.locator('.hero').getByRole('link', { name: copy[locale].cta });
      await expect(primary).toBeInViewport({ ratio: 1 });
      const hero = await page.locator('.hero').boundingBox();
      expect(hero!.y + hero!.height).toBeLessThanOrEqual(viewport.height);
      await page.goto(href(locale, 'business'));
      await expect(page.getByRole('heading', { name: copy[locale].offerings })).toBeInViewport({ ratio: 1 });
      await expect(page.locator('.service-detail li').first()).toBeInViewport({ ratio: 1 });
    }
  }
});
