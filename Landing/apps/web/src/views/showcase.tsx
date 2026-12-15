import { ArrowUpRight, ChartNoAxesCombined, MapPin, Pause, Play } from 'lucide-react';
import { copy, href, partners, projects, type Locale } from '@fic/content';

export function PartnerCarousel({ locale }: { locale: Locale }) {
  const t = copy[locale].partners;
  const logos = (duplicate: boolean) => (
    <ul className="partner-group" aria-hidden={duplicate || undefined}>
      {partners.map(partner => (
        <li key={partner.image}>
          <img src={'/images/partners/' + partner.image + '.webp'} alt="" width={248} height={108} loading="lazy" decoding="async" />
          <span>{partner.name}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <section className="partner-section" aria-labelledby="partner-heading">
      <div className="wrap partner-heading">
        <h2 id="partner-heading">{t.title}</h2>
        <button type="button" className="motion-button" data-carousel-control hidden
          data-pause={t.pause} data-play={t.play} aria-controls="partner-motion">
          <span data-pause-icon><Pause size={16} aria-hidden="true" /></span>
          <span data-play-icon hidden><Play size={16} aria-hidden="true" /></span>
          <span data-carousel-label>{t.pause}</span>
        </button>
      </div>
      <div className="partner-viewport" id="partner-motion">
        <div className="partner-track">{logos(false)}{logos(true)}</div>
      </div>
    </section>
  );
}

export function ProjectCards({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <div className="project-grid">
      {projects.map((project, index) => {
        const Icon = index === 0 ? ChartNoAxesCombined : MapPin;
        const detail = href(locale, 'projects') + '#' + project.id;
        return (
          <article className={'project-card project-card--' + (index + 1)} key={project.id}>
            <div className="project-card-top">
              <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
              <span>{project.year}</span>
            </div>
            <p className="eyebrow">{project[locale].category}</p>
            <h3>{project.title}</h3>
            <p>{project[locale].summary}</p>
            <a className="text-link" href={detail}>
              {t.viewProject}<span className="sr-only"> · {project.title}</span><ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </article>
        );
      })}
    </div>
  );
}

export function ProjectDetails({ locale }: { locale: Locale }) {
  const t = copy[locale].projects;
  return (
    <div className="wrap project-details">
      {projects.map(project => {
        const detail = project[locale];
        return (
          <article className="project-detail" id={project.id} key={project.id}>
            <div className="project-detail-heading">
              <p className="eyebrow">{detail.category} · {project.year}</p>
              <h2>{project.title}</h2>
              <p>{detail.summary}</p>
              <a className="text-link" href={href(locale, project.service)}>{t.service}<ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
            <div className="project-detail-content">
              <h3>{t.role}</h3>
              <p>{detail.role}</p>
              <h3>{t.activities}</h3>
              <ul>{detail.activities.map(item => <li key={item}>{item}</li>)}</ul>
              {project.source && (
                <a className="text-link" href={project.source}>{t.programSource}<ArrowUpRight size={17} aria-hidden="true" /></a>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
