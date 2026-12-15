export type ServiceCopy = {
  title: string;
  intro: string;
  work: readonly string[];
};

export const services = {
  business: {
    es: {
      title: 'Desarrollo empresarial y competitividad',
      intro: 'Ayudamos a emprendedores, mipymes y organizaciones productivas a identificar qué frena su crecimiento y a definir un plan para mejorar su gestión, ventas y acceso a mercados.',
      work: [
        'Diagnóstico empresarial, modelos de negocio, propuestas de valor y planes de mejora.',
        'Gestión financiera y gobierno corporativo, con herramientas de costos, flujo de caja, presupuesto, roles y riesgos.',
        'Innovación de productos y servicios, marketing, ventas y comercialización.',
        'Mejora de procesos, productividad y herramientas de gestión.',
        'Asociatividad, redes empresariales y encadenamientos productivos.',
        'Orientación en formalización y programas de incentivos y activos productivos.',
      ],
    },
    en: {
      title: 'Business development and competitiveness',
      intro: 'We help entrepreneurs, small businesses and producer organizations identify barriers to growth and plan practical improvements to operations, sales and market access.',
      work: [
        'Business assessments, business models, value propositions and improvement plans.',
        'Financial management and corporate governance, covering costs, cash flow, budgets, roles and risk.',
        'Product and service innovation, marketing, sales and market access.',
        'Process improvement, productivity and management tools.',
        'Business networks, collaboration and stronger links across value chains.',
        'Guidance on business formalization, incentive programs and productive assets.',
      ],
    },
  },
  territory: {
    es: {
      title: 'Desarrollo territorial e institucional',
      intro: 'Trabajamos con instituciones y comunidades para convertir necesidades locales en proyectos de inclusión productiva, fortalecimiento rural y desarrollo económico.',
      work: [
        'Desarrollo económico local, economía popular e inclusión productiva.',
        'Fortalecimiento de productores, asociaciones y organizaciones rurales.',
        'Emprendimiento juvenil y escolar mediante formación, ideación y proyectos.',
        'Formulación de programas, estructuración de proyectos y planeación operativa.',
        'Articulación público-privada e iniciativas de inversión social empresarial.',
        'Ferias productivas y agropecuarias y encuentros con compradores.',
      ],
    },
    en: {
      title: 'Territorial and institutional development',
      intro: 'We work with institutions and communities to turn local needs into projects that expand access to livelihoods, strengthen rural organizations and support economic development.',
      work: [
        'Local economic development, support for grassroots economic activity and access to income-generating opportunities.',
        'Support for producers, associations and rural organizations.',
        'School and youth entrepreneurship through training, idea development and projects.',
        'Program design, project structuring and operational planning.',
        'Public–private coordination and corporate social investment initiatives.',
        'Trade and agricultural fairs and meetings with buyers.',
      ],
    },
  },
  education: {
    es: {
      title: 'Educación, formación y bilingüismo',
      intro: 'Apoyamos a instituciones que quieren fortalecer el inglés, actualizar sus prácticas de enseñanza o formar a sus equipos. Diseñamos desde talleres y diplomados hasta campamentos de inmersión.',
      work: [
        'Proyectos de educación bilingüe, formación docente, inglés y acompañamiento curricular.',
        'Educación inclusiva, actualización pedagógica, recursos didácticos y preparación Saber 11.',
        'Diplomados, cursos y talleres en gestión, finanzas, liderazgo y herramientas digitales.',
        'Modelos educativos English Together y Connecting Knowledge, y laboratorios de innovación bilingüe.',
        'Campamentos de inmersión lingüística, académica y cultural con coordinación logística.',
      ],
    },
    en: {
      title: 'Education, training and bilingual learning',
      intro: 'We support institutions looking to strengthen English skills, update teaching practices or train their teams. We design everything from workshops and certificate programs to immersion camps.',
      work: [
        'Bilingual education projects, teacher training, English instruction and curriculum support.',
        'Inclusive education, professional development for educators, teaching resources and preparation for Colombia’s Saber 11 exam.',
        'Certificate programs, courses and workshops in management, finance, leadership and digital tools.',
        'English Together and Connecting Knowledge learning models, plus bilingual innovation labs.',
        'Language, academic and cultural immersion camps with logistical coordination.',
      ],
    },
  },
  innovation: {
    es: {
      title: 'Innovación, tecnología e inteligencia artificial',
      intro: 'Ayudamos a empresas, instituciones educativas y organizaciones a identificar dónde les conviene incorporar IA, automatizar tareas o desarrollar herramientas digitales propias.',
      work: [
        'Formación y aplicaciones prácticas de inteligencia artificial.',
        'Diagnóstico tecnológico, automatización y mejora de procesos.',
        'Programación, desarrollo de software y proyectos tecnológicos.',
        'Robótica educativa, pensamiento computacional y aprendizaje STEM.',
        'Formación intensiva, mentorías y aprendizaje con retos prácticos.',
        'Diseño y acompañamiento en la implementación de herramientas digitales.',
      ],
    },
    en: {
      title: 'Innovation, technology and artificial intelligence',
      intro: 'We help businesses, educational institutions and other organizations identify where AI, task automation or custom digital tools can make a difference.',
      work: [
        'Artificial intelligence training and practical applications.',
        'Technology assessments, automation and process improvement.',
        'Programming, software development and technology projects.',
        'Educational robotics, computational thinking and STEM learning.',
        'Intensive training, mentoring and hands-on challenges.',
        'Design and implementation support for digital tools.',
      ],
    },
  },
  research: {
    es: {
      title: 'Investigación y estudios aplicados',
      intro: 'Investigamos mercados, empleo y territorios para que las organizaciones decidan con evidencia dónde intervenir, a quién llegar y cómo evaluar un programa.',
      work: [
        'Estudios socioeconómicos, sectoriales y de mercado.',
        'Estudios de empleo, perfiles ocupacionales y análisis de brechas.',
        'Caracterización de empresas, unidades productivas y actividades económicas.',
        'Diagnósticos territoriales e identificación de necesidades, actores y oportunidades.',
        'Diseño de encuestas, recolección y análisis de información y seguimiento de indicadores.',
        'Evaluación de programas y documentación de experiencias y buenas prácticas.',
      ],
    },
    en: {
      title: 'Research and applied studies',
      intro: 'We study markets, employment and local conditions so organizations can make evidence-based decisions about where to work, who to reach and how to evaluate a program.',
      work: [
        'Socioeconomic, sector and market studies.',
        'Employment studies, occupational profiles and skills gap analysis.',
        'Profiles of businesses, small producers and economic activities.',
        'Local assessments that identify needs, stakeholders and opportunities.',
        'Survey design, data collection and analysis, and indicator tracking.',
        'Program evaluation and documentation of lessons and good practices.',
      ],
    },
  },
  connections: {
    es: {
      title: 'Conexiones e internacionalización',
      intro: 'Organizamos encuentros y misiones en Colombia y en el exterior para que instituciones y empresas conozcan otras experiencias, abran conversaciones comerciales y encuentren socios.',
      work: [
        'Misiones empresariales, ruedas de negocio y reuniones con compradores y proveedores.',
        'Delegaciones institucionales, misiones académicas e intercambios de buenas prácticas.',
        'Agendas culturales, visitas técnicas, recorridos y coordinación logística.',
        'Campamentos e intercambios deportivos y visitas a clubes.',
      ],
    },
    en: {
      title: 'Connections and international engagement',
      intro: 'We organize meetings and missions in Colombia and abroad so institutions and businesses can learn from others, start commercial conversations and find partners.',
      work: [
        'Business missions, matchmaking events and meetings with buyers and suppliers.',
        'Institutional delegations, academic missions and exchanges of good practices.',
        'Cultural programs, technical visits, tours and logistical coordination.',
        'Sports camps, exchanges and club visits.',
      ],
    },
  },
  sport: {
    es: {
      title: 'Desarrollo humano y deportivo',
      intro: 'Diseñamos programas para fortalecer el liderazgo de los equipos, apoyar la gestión de clubes y ofrecer experiencias de formación a deportistas.',
      work: [
        'Liderazgo, comunicación, trabajo en equipo y aprendizaje experiencial.',
        'Acompañamiento para crear, estructurar y fortalecer clubes deportivos.',
        'Campamentos, actividades de pretemporada y postemporada y eventos deportivos.',
        'Valoración por profesionales competentes y acompañamiento para la proyección deportiva.',
      ],
    },
    en: {
      title: 'Human and sports development',
      intro: 'We design programs that build team leadership, support club management and create training opportunities for athletes.',
      work: [
        'Leadership, communication, teamwork and experiential learning.',
        'Support for establishing, organizing and strengthening sports clubs.',
        'Camps, preseason and postseason activities, and sporting events.',
        'Assessment by qualified professionals and support for athletic development.',
      ],
    },
  },
} as const satisfies Record<string, Record<'es' | 'en', ServiceCopy>>;

export type ServiceId = keyof typeof services;
export const serviceIds = Object.keys(services) as ServiceId[];
