import type { MetadataRoute } from 'next';
import { href, locales, origin, routeIds } from '@fic/content';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return routeIds.flatMap(id => locales.map(locale => ({
    url: origin + href(locale, id),
    alternates: { languages: { es: origin + href('es', id), en: origin + href('en', id), 'x-default': origin + href('es', id) } },
  })));
}
