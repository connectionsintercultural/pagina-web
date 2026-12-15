import type { ServiceId } from './services';

type ProjectCopy = {
  category: string;
  summary: string;
  role: string;
  activities: readonly string[];
};

export const projects = [
  {
    id: 'impulso-empresarial',
    title: 'Impulso Empresarial',
    year: '2026',
    service: 'innovation',
    source: 'https://comfacesar.com/articulo.aspx?idc=1789',
    es: {
      category: 'Transformación digital · Cesar',
      summary: 'El tercer ciclo de Comfacesar ofrece asistencia técnica y herramientas digitales a empresas de distintos municipios del Cesar.',
      role: 'FIC participó junto a Campusland en el diagnóstico inicial de innovación. El equipo identificó las necesidades de cada negocio y orientó la elección de su ruta de acompañamiento.',
      activities: [
        'Caracterización de las unidades productivas y de sus canales digitales.',
        'Priorización de necesidades comerciales, tecnológicas y operativas.',
        'Definición de rutas de atención con las empresas participantes.',
      ],
    },
    en: {
      category: 'Digital transformation · Cesar',
      summary: 'Comfacesar’s third cohort offers technical assistance and digital tools to businesses across several municipalities in Cesar.',
      role: 'FIC worked alongside Campusland on the initial innovation assessment. The team identified each business’s needs and helped it choose a support track.',
      activities: [
        'Profiling participating businesses and their digital channels.',
        'Prioritizing commercial, technology and operational needs.',
        'Defining support tracks with participating businesses.',
      ],
    },
  },
  {
    id: 'crece-el-copey',
    title: 'CRECE El Copey',
    year: '2026',
    service: 'territory',
    source: null,
    es: {
      category: 'Emprendimiento local · El Copey, Cesar',
      summary: 'Una iniciativa territorial que combinó formación empresarial, espacios de comercialización y capital semilla en especie.',
      role: 'Como parte del equipo CRECE, FIC acompañó la ruta de fortalecimiento empresarial y la coordinación logística de la entrega de activos productivos.',
      activities: [
        'Jornadas sobre identidad de marca, formalización y gestión empresarial.',
        'Ferias de emprendimiento para dar visibilidad a los negocios locales.',
        'Coordinación de convocatorias, logística y entrega de activos productivos.',
      ],
    },
    en: {
      category: 'Local entrepreneurship · El Copey, Cesar',
      summary: 'A local development initiative that combined business training, selling opportunities and in-kind seed capital.',
      role: 'As part of the CRECE team, FIC supported business training and coordinated logistics for delivering productive assets.',
      activities: [
        'Workshops on brand identity, business formalization and management.',
        'Entrepreneurship fairs that gave local businesses a place to showcase their work.',
        'Coordination of invitations, logistics and delivery of productive assets.',
      ],
    },
  },
] as const satisfies readonly (Record<'es' | 'en', ProjectCopy> & {
  id: string; title: string; year: string; service: ServiceId; source: string | null;
})[];

export const partners = [
  { name: 'Comfacesar', image: 'comfacesar' },
  { name: 'Campusland', image: 'campusland' },
  { name: 'Alcaldía de El Copey', image: 'alcaldia-el-copey' },
  { name: 'Cámara de Comercio de Valledupar', image: 'camara-valledupar' },
] as const;
