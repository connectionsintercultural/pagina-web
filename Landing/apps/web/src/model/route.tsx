import { notFound } from 'next/navigation';
import { copy, findRoute, isService, routeIds, segments, type Locale } from '@fic/content';
import { MobileNavigation } from '@/views/mobile-navigation';
import { FloatingContact, Footer, Header, Nav } from '@/views/layout';
import { About, Contact, Home, Projects, Service, Services, Solutions } from '@/views/pages';
import { organizationSchema, pageMetadata } from './metadata';

export type Props = { params: Promise<{ segments?: string[] }> };

const views = { home: Home, about: About, services: Services, solutions: Solutions, projects: Projects, contact: Contact };

export function paramsFor(locale: Locale) {
  return routeIds.map(id => ({ segments: segments(locale, id) }));
}

async function resolve(locale: Locale, props: Props) {
  const { segments: path } = await props.params;
  return findRoute(locale, path) ?? notFound();
}

export async function metadataFor(locale: Locale, props: Props) {
  return pageMetadata(locale, await resolve(locale, props));
}

export async function renderRoute(locale: Locale, props: Props) {
  const id = await resolve(locale, props);
  const content = isService(id)
    ? <Service locale={locale} id={id} />
    : (() => { const View = views[id]; return <View locale={locale} />; })();
  return (
    <>
      <Header locale={locale} id={id}>
        <Nav locale={locale} id={id} className="desktop-nav" />
        <MobileNavigation label={copy[locale].a11y.menu}><Nav locale={locale} id={id} className="mobile-panel" /></MobileNavigation>
      </Header>
      <main id="contenido" tabIndex={-1}>{content}</main>
      <Footer locale={locale} />
      <FloatingContact locale={locale} />
      {id === 'home' && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replaceAll('<', '\\u003c') }} />
      )}
    </>
  );
}
