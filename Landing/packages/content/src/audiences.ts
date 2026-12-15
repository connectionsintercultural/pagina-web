import type { ServiceId } from './services';

type Audience = {
  title: string;
  description: string;
  services: readonly ServiceId[];
};

export const audiences = {
  es: [
    { title: 'Sector público', description: 'Apoyamos a alcaldías, gobernaciones y entidades públicas a priorizar necesidades y estructurar programas de desarrollo local con actores del territorio.', services: ['territory', 'research'] },
    { title: 'Sector empresarial', description: 'Trabajamos con empresas, gremios y equipos de inversión social que necesitan mejorar su operación, adoptar tecnología o desarrollar programas empresariales.', services: ['business', 'innovation'] },
    { title: 'Entidades de desarrollo empresarial', description: 'Acompañamos a cámaras de comercio, cajas de compensación y fundaciones empresariales en el diseño y la operación de rutas para emprendedores y mipymes.', services: ['business', 'territory'] },
    { title: 'Sector educativo', description: 'Ayudamos a colegios, universidades y centros de formación a fortalecer el bilingüismo, formar docentes y aplicar herramientas digitales al aprendizaje.', services: ['education', 'innovation'] },
    { title: 'Cooperación y aliados', description: 'Apoyamos a organismos nacionales e internacionales que necesitan coordinarse con equipos locales, estudiar un territorio u organizar una misión.', services: ['connections', 'research'] },
    { title: 'Comunidades y personas', description: 'Trabajamos con productores, asociaciones, jóvenes, familias y deportistas que quieren fortalecer sus capacidades y acceder a nuevas oportunidades.', services: ['territory', 'sport'] },
  ],
  en: [
    { title: 'Public sector', description: 'We help municipal, regional and other public institutions prioritize needs and structure local development programs with local stakeholders.', services: ['territory', 'research'] },
    { title: 'Business sector', description: 'We work with businesses, trade associations and social investment teams that want to improve operations, adopt technology or run business programs.', services: ['business', 'innovation'] },
    { title: 'Business development organizations', description: 'We help chambers of commerce, family compensation funds and corporate foundations design and deliver support tracks for entrepreneurs and small businesses.', services: ['business', 'territory'] },
    { title: 'Education sector', description: 'We help schools, universities and training centers strengthen bilingual education, train teachers and use digital tools in the classroom.', services: ['education', 'innovation'] },
    { title: 'Cooperation agencies and partners', description: 'We support national and international organizations that need to coordinate with local teams, study local conditions or organize a mission.', services: ['connections', 'research'] },
    { title: 'Communities and individuals', description: 'We work with producers, associations, young people, families and athletes who want to build skills and access new opportunities.', services: ['territory', 'sport'] },
  ],
} as const satisfies Record<'es' | 'en', readonly Audience[]>;
