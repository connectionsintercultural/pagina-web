import type { Metadata } from 'next';
import { copy, email, href, isService, organization, origin, otherLocale, services, socialLinks, type Locale, type RouteId } from '@fic/content';

export function pageMetadata(locale: Locale, id: RouteId): Metadata {
  const content = isService(id)
    ? { title: services[id][locale].title, description: services[id][locale].intro }
    : copy[locale].meta[id];
  const title = `${content.title} | Intercultural Connections`;
  const url = origin + href(locale, id);

  return {
    title,
    description: content.description,
    alternates: {
      canonical: url,
      languages: { es: origin + href('es', id), en: origin + href('en', id), 'x-default': origin + href('es', id) },
    },
    openGraph: {
      type: 'website',
      title,
      description: content.description,
      url,
      siteName: organization,
      locale: locale === 'es' ? 'es_CO' : 'en_US',
      alternateLocale: otherLocale(locale) === 'es' ? 'es_CO' : 'en_US',
      images: [{ url: origin + '/images/brand/social-2027.png', width: 1200, height: 630, alt: organization }],
    },
    icons: [{ url: '/images/brand/fic-favicon.png', type: 'image/png', sizes: '64x64' }],
  };
}

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: organization,
  url: origin + '/',
  email,
  sameAs: socialLinks.map(link => link.href),
  logo: origin + '/images/brand/intercultural-connections-2027.webp',
};
