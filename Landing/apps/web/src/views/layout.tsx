import { montserrat } from './font';
import { ArrowUpRight, Globe2, Mail, MapPin, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { ButtonLink } from '@fic/ui';
import { copy, email, href, navigation, organization, otherLocale, socialLinks, telephone, whatsapp, type Locale, type RouteId } from '@fic/content';

export function Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <html lang={locale} className={montserrat.variable}><body>{children}<script defer src="/scripts/navigation.js" /></body></html>;
}

function Brand({ locale }: { locale: Locale }) {
  return (
    <a className="brand" href={href(locale, 'home')}>
      <img src="/images/brand/intercultural-connections-2027.webp" width={240} height={87} alt={organization} />
    </a>
  );
}

export function Header({ locale, id, children }: { locale: Locale; id: RouteId; children: ReactNode }) {
  const t = copy[locale];
  const target = otherLocale(locale);
  return (
    <>
      <a className="skip-link" href="#contenido">{t.a11y.skip}</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <Brand locale={locale} />
          {children}
          <div className="header-actions">
            <a className="language-control" lang={target} hrefLang={target} href={href(target, id)}>
              <Globe2 size={17} aria-hidden="true" />
              <span>{t.a11y.language}</span>
            </a>
            <ButtonLink className="header-cta" href={whatsapp.href}>
              WhatsApp<ArrowUpRight size={17} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </header>
    </>
  );
}

export function Nav({ locale, id, className }: { locale: Locale; id: RouteId; className?: string }) {
  const t = copy[locale];
  return (
    <nav aria-label={t.a11y.mainNav} className={className}>
      <ul className="nav-list">
        {navigation.map(page => (
          <li key={page}><a href={href(locale, page)} aria-current={page === id ? 'page' : undefined}>{t.nav[page]}</a></li>
        ))}
      </ul>
    </nav>
  );
}

export function WhatsAppIcon({ size = 24, className }: { size?: number; className?: string }) {
  return <img src="/images/brand/whatsapp.svg" className={className} alt="" width={size} height={size} />;
}

export function FloatingContact({ locale }: { locale: Locale }) {
  return (
    <a className="floating-whatsapp" href={whatsapp.href}>
      <WhatsAppIcon size={36} />
      <span className="sr-only">{copy[locale].contact.action}</span>
    </a>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <Brand locale={locale} />
          <p>{t.footer.summary}</p>
        </div>
        <nav aria-label={t.a11y.footerNav}>
          <h2>{t.footer.explore}</h2>
          <ul className="footer-links">
            {navigation.slice(1).map(id => <li key={id}><a href={href(locale, id)}>{t.nav[id]}</a></li>)}
          </ul>
        </nav>
        <section>
          <h2>{t.footer.contact}</h2>
          <address className="footer-address">
            <span><MapPin size={16} aria-hidden="true" />{t.footer.location}</span>
            <a href={'mailto:' + email}><Mail size={16} aria-hidden="true" />{email}</a>
            <a href={telephone.href}><Phone size={16} aria-hidden="true" />{telephone.label}</a>
            <a href={whatsapp.href}><WhatsAppIcon size={18} />WhatsApp</a>
          </address>
        </section>
        <section>
          <h2>{t.footer.social}</h2>
          <ul className="footer-links">
            {socialLinks.map(link => <li key={link.name}><a href={link.href}><img className="footer-social-icon" src={'/images/social/' + link.icon + '.svg'} width={17} height={17} alt="" />{link.name}</a></li>)}
          </ul>
        </section>
      </div>
      <div className="wrap footer-base"><small>© {organization}</small></div>
    </footer>
  );
}
