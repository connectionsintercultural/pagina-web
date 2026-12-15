import type { ReactNode } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, ChartNoAxesCombined, Cpu,
  Globe2, Handshake, HeartPulse, Mail, MapPin, MessageCircle, Network, UsersRound, Waypoints,
} from 'lucide-react';
import { ButtonLink } from '@fic/ui';
import {
  audiences, copy, email, href, organization, projects, services, telephone, whatsapp, type Locale, type ServiceId,
} from '@fic/content';
import { WhatsAppIcon } from './layout';
import { PartnerCarousel, ProjectCards, ProjectDetails } from './showcase';

const serviceCards = {
  business: { icon: BriefcaseBusiness, es: 'Fortalece tu gestión, mejora procesos y encuentra nuevas oportunidades comerciales.', en: 'Strengthen operations, improve processes and find new market opportunities.' },
  education: { icon: BookOpen, es: 'Diseña programas bilingües, forma docentes y lleva el aprendizaje fuera del aula.', en: 'Design bilingual programs, train teachers and take learning beyond the classroom.' },
  territory: { icon: MapPin, es: 'Formula iniciativas de desarrollo local con instituciones, productores y comunidades.', en: 'Develop local initiatives with institutions, producers and communities.' },
  innovation: { icon: Cpu, es: 'Identifica dónde la IA, la automatización y otras tecnologías pueden resolver un problema concreto.', en: 'Identify where AI, automation and other technologies can solve a specific problem.' },
  research: { icon: ChartNoAxesCombined, es: 'Toma decisiones con diagnósticos, estudios de mercado y evaluaciones de programas.', en: 'Inform decisions with assessments, market studies and program evaluation.' },
  connections: { icon: Globe2, es: 'Organiza misiones, intercambios y encuentros con socios o compradores en Colombia y el exterior.', en: 'Organize missions, exchanges and meetings with partners or buyers in Colombia and abroad.' },
  sport: { icon: HeartPulse, es: 'Desarrolla capacidades de liderazgo, fortalece clubes y organiza experiencias deportivas.', en: 'Develop leadership skills, strengthen clubs and organize sports experiences.' },
} satisfies Record<ServiceId, { icon: typeof BookOpen; es: string; en: string }>;

const serviceOrder: readonly ServiceId[] = ['business', 'education', 'territory', 'innovation', 'research', 'connections', 'sport'];
const audienceIcons = [MapPin, BriefcaseBusiness, Network, BookOpen, Handshake, UsersRound] as const;
const stepIcons = [MessageCircle, Waypoints, Handshake] as const;

function ProjectLink({ locale, light = false }: { locale: Locale; light?: boolean }) {
  return (
    <ButtonLink variant={light ? 'white' : 'solid'} href={whatsapp.href}>
      <MessageCircle size={19} aria-hidden="true" />{copy[locale].cta}<ArrowUpRight size={17} aria-hidden="true" />
    </ButtonLink>
  );
}

function HeroPhoto() {
  return (
    <picture className="hero-photo" aria-hidden="true">
      <source media="(max-width: 620px)" type="image/avif" srcSet="/images/editorial/alianzas-territoriales-mobile-540.avif 540w, /images/editorial/alianzas-territoriales-mobile-800.avif 800w" sizes="100vw" />
      <source media="(max-width: 620px)" type="image/webp" srcSet="/images/editorial/alianzas-territoriales-mobile-540.webp 540w, /images/editorial/alianzas-territoriales-mobile-800.webp 800w" sizes="100vw" />
      <source type="image/avif" srcSet="/images/editorial/alianzas-territoriales-960.avif 960w, /images/editorial/alianzas-territoriales-1536.avif 1536w" sizes="100vw" />
      <img src="/images/editorial/alianzas-territoriales-960.webp" srcSet="/images/editorial/alianzas-territoriales-960.webp 960w, /images/editorial/alianzas-territoriales-1536.webp 1536w" sizes="100vw" width={1536} height={960} alt="" fetchPriority="high" />
    </picture>
  );
}

function WorkshopPhoto({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <figure className="workshop-photo">
      <img src="/images/formacion/detalle-taller-colaborativo-480.webp" srcSet="/images/formacion/detalle-taller-colaborativo-480.webp 480w, /images/formacion/detalle-taller-colaborativo-720.webp 720w" sizes="(max-width: 620px) 90vw, (max-width: 1330px) 42vw, 545px" alt={t.workshopAlt} width={720} height={540} loading="lazy" decoding="async" />
      <figcaption>{t.workshopCredit}</figcaption>
    </figure>
  );
}

function ServiceList({ locale, heading: Heading = 'h3' }: { locale: Locale; heading?: 'h2' | 'h3' }) {
  return (
    <ul className="service-list">
      {serviceOrder.map(id => {
        const { icon: Icon, ...summary } = serviceCards[id];
        return (
          <li key={id} className={'service-card service-card--' + id}>
            <a className="service-link" href={href(locale, id)}>
              <span className="line-icon"><Icon size={25} strokeWidth={1.65} aria-hidden="true" /></span>
              <ArrowUpRight className="link-arrow" size={22} aria-hidden="true" />
              <Heading>{services[id][locale].title}</Heading>
              <p>{summary[locale]}</p>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function Closing({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section className="wrap closing-wrap">
      <div className="closing">
        <div><h2>{t.next.title}</h2><p>{t.next.body}</p></div>
        <ProjectLink locale={locale} light />
      </div>
    </section>
  );
}

function Intro({ title, intro, children }: { title: string; intro: string; children?: ReactNode }) {
  return (
    <section className="page-intro">
      <div className="wrap intro-inner">
        {children}
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
    </section>
  );
}

export function Home({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <HeroPhoto />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{organization}</p>
            <h1 id="home-title">{t.home.title}</h1>
            <p className="hero-intro">{t.home.intro}</p>
            <div className="hero-actions flex flex-wrap items-center">
              <ProjectLink locale={locale} light />
              <ButtonLink variant="outline" className="hero-secondary" href={href(locale, 'services')}>{t.explore}<ArrowRight size={18} aria-hidden="true" /></ButtonLink>
            </div>
          </div>
        </div>
        <p className="hero-credit">{t.photoCredit}</p>
      </section>
      <PartnerCarousel locale={locale} />
      <section className="wrap section service-overview">
        <div className="section-heading"><h2>{t.home.servicesTitle}</h2><p>{t.home.servicesIntro}</p></div>
        <ServiceList locale={locale} />
      </section>
      <section className="project-overview">
        <div className="wrap section">
          <div className="section-heading"><h2>{t.projects.featured}</h2><p>{t.projects.overview}</p></div>
          <ProjectCards locale={locale} />
          <ButtonLink variant="outline" className="all-projects" href={href(locale, 'projects')}>{t.viewProjects}<ArrowRight size={18} aria-hidden="true" /></ButtonLink>
        </div>
      </section>
      <section className="community-section">
        <div className="wrap community-grid section">
          <WorkshopPhoto locale={locale} />
          <div>
            <h2>{t.home.audiencesTitle}</h2><p>{t.home.audiencesIntro}</p>
            <ButtonLink variant="outline" href={href(locale, 'solutions')}>{t.viewSolutions}<ArrowRight size={18} aria-hidden="true" /></ButtonLink>
          </div>
        </div>
      </section>
      <Closing locale={locale} />
    </>
  );
}

export function About({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <>
      <Intro {...t.about} />
      <section className="wrap section community-grid">
        <WorkshopPhoto locale={locale} />
        <div><h2>{t.about.bodyTitle}</h2><p>{t.about.body}</p></div>
      </section>
      <section className="wrap approach-section section" id="metodo">
        <h2>{t.about.approach}</h2>
        <ul className="steps-list">
          {t.about.steps.map(([title, description], index) => {
            const Icon = stepIcons[index] ?? MessageCircle;
            return <li key={title}><Icon size={26} aria-hidden="true" /><h3>{title}</h3><p>{description}</p></li>;
          })}
        </ul>
      </section>
      <Closing locale={locale} />
    </>
  );
}

export function Services({ locale }: { locale: Locale }) {
  return (
    <>
      <Intro {...copy[locale].services} />
      <div className="wrap section service-overview"><ServiceList locale={locale} heading="h2" /></div>
      <Closing locale={locale} />
    </>
  );
}

export function Service({ locale, id }: { locale: Locale; id: ServiceId }) {
  const t = copy[locale];
  const service = services[id][locale];
  const Icon = serviceCards[id].icon;
  const example = projects.find(project => project.service === id);
  return (
    <>
      <Intro title={service.title} intro={service.intro}>
        <a className="text-link back-link" href={href(locale, 'services')}><ArrowLeft size={18} aria-hidden="true" />{t.allServices}</a>
      </Intro>
      <section className="wrap section service-detail">
        <div>
          <span className="line-icon"><Icon size={28} aria-hidden="true" /></span><h2>{t.offerings}</h2>
          {example && <a className="text-link service-example" href={href(locale, 'projects') + '#' + example.id}>{example.title}<ArrowUpRight size={17} aria-hidden="true" /></a>}
        </div>
        <ul>{service.work.map(item => <li key={item}>{item}</li>)}</ul>
      </section>
      <Closing locale={locale} />
    </>
  );
}

export function Solutions({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <>
      <Intro {...t.solutions} />
      <div className="wrap section audience-grid">
        {audiences[locale].map((audience, index) => {
          const Icon = audienceIcons[index] ?? UsersRound;
          return (
            <section key={audience.title} className="audience">
              <span className="line-icon"><Icon size={25} aria-hidden="true" /></span>
              <h2>{audience.title}</h2>
              <p>{audience.description}</p>
              <h3>{t.related}</h3>
              <ul>{audience.services.map(id => (
                <li key={id}><a className="text-link" href={href(locale, id)}>{services[id][locale].title}<ArrowUpRight size={17} aria-hidden="true" /></a></li>
              ))}</ul>
            </section>
          );
        })}
      </div>
      <Closing locale={locale} />
    </>
  );
}

export function Projects({ locale }: { locale: Locale }) {
  return (
    <>
      <Intro {...copy[locale].projects} />
      <ProjectDetails locale={locale} />
      <Closing locale={locale} />
    </>
  );
}

export function Contact({ locale }: { locale: Locale }) {
  const t = copy[locale].contact;
  return (
    <>
      <Intro {...t} />
      <div className="wrap section contact-grid">
        <section className="contact-card">
          <span className="line-icon"><WhatsAppIcon size={29} /></span>
          <h2>{t.channel}</h2>
          <a className="contact-number" href={telephone.href}>{telephone.label}</a>
          <p>{t.note}</p>
          <ButtonLink href={whatsapp.href}>{t.action}<ArrowUpRight size={18} aria-hidden="true" /></ButtonLink>
          <a className="text-link contact-email" href={'mailto:' + email}><Mail size={18} aria-hidden="true" />{email}</a>
        </section>
        <section className="contact-prep">
          <h2>{t.prepare}</h2>
          <ol>{t.prompts.map(prompt => <li key={prompt}>{prompt}</li>)}</ol>
        </section>
      </div>
    </>
  );
}
