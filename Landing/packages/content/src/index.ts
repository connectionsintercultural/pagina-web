import { serviceIds, services, type ServiceId } from './services';

export { audiences } from './audiences';
export { partners, projects } from './projects';
export { serviceIds, services, type ServiceId } from './services';

export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];

export const origin = 'https://www.interculturalconnections.org';
export const organization = 'Fundación Intercultural Connections';
const contactDigits = '573045636603';
const contactLabel = '+57 304 563 6603';
export const whatsapp = { href: 'https://wa.me/' + contactDigits, label: contactLabel };
export const telephone = { href: 'tel:+' + contactDigits, label: contactLabel };

export const email = 'interculturalconnections@gmail.com';

export const socialLinks = [
  { name: 'Facebook', icon: 'facebook-f', href: 'https://www.facebook.com/connectionsintercultural' },
  { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/intercultural_connections_/' },
  { name: 'LinkedIn', icon: 'linkedin-in', href: 'https://co.linkedin.com/company/fundaci%C3%B3n-intercultural-connections' },
] as const;

export const navigation = ['home', 'about', 'services', 'solutions', 'projects', 'contact'] as const;
type PageId = (typeof navigation)[number];
export type RouteId = PageId | ServiceId;

const slugs = {
  es: {
    home: '', about: 'nosotros', services: 'servicios', solutions: 'soluciones', projects: 'proyectos', contact: 'contacto',
    business: 'desarrollo-empresarial', territory: 'desarrollo-territorial', education: 'educacion-y-bilinguismo',
    innovation: 'innovacion-y-tecnologia', research: 'investigacion-aplicada',
    connections: 'conexiones-e-internacionalizacion', sport: 'desarrollo-humano-y-deportivo',
  },
  en: {
    home: '', about: 'about', services: 'services', solutions: 'solutions', projects: 'projects', contact: 'contact',
    business: 'business-development', territory: 'territorial-development', education: 'education-and-bilingual-learning',
    innovation: 'innovation-and-technology', research: 'applied-research',
    connections: 'connections-and-international-engagement', sport: 'human-and-sports-development',
  },
} satisfies Record<Locale, Record<RouteId, string>>;

export const routeIds: readonly RouteId[] = [...navigation, ...serviceIds];

export function isService(id: RouteId): id is ServiceId {
  return Object.hasOwn(services, id);
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'es' ? 'en' : 'es';
}

export function segments(locale: Locale, id: RouteId): string[] {
  if (id === 'home') return [];
  if (isService(id)) return [slugs[locale].services, slugs[locale][id]];
  return [slugs[locale][id]];
}

export function href(locale: Locale, id: RouteId): string {
  const pieces = locale === 'en' ? ['en', ...segments(locale, id)] : segments(locale, id);
  return pieces.length ? '/' + pieces.join('/') + '/' : '/';
}

export function findRoute(locale: Locale, path: string[] = []): RouteId | undefined {
  return routeIds.find(id => segments(locale, id).join('/') === path.join('/'));
}

export { copy } from './copy';
