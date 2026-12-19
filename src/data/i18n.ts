export type Locale = 'es' | 'en';

export const ROUTE_MAP: Record<string, { es: string; en: string }> = {
  home: { es: '/', en: '/en' },
  mission: { es: '/mision', en: '/en/mission' },
  research: { es: '/investigacion', en: '/en/research' },
  initiatives: { es: '/iniciativas', en: '/en/initiatives' },
  contact: { es: '/contacto', en: '/en/contact' },
};

export function getAlternatePath(pathname: string, targetLocale: Locale): string {
  const clean = pathname.replace(/\/$/, '') || '/';

  // Research detail routes: /investigacion/<slug> <-> /en/research/<slug>
  if (clean.startsWith('/investigacion/')) {
    const slug = clean.slice('/investigacion/'.length);
    return targetLocale === 'en' ? `/en/research/${slug}` : `/investigacion/${slug}`;
  }
  if (clean.startsWith('/en/research/')) {
    const slug = clean.slice('/en/research/'.length);
    return targetLocale === 'es' ? `/investigacion/${slug}` : `/en/research/${slug}`;
  }

  for (const entry of Object.values(ROUTE_MAP)) {
    if (clean === entry.es || clean === entry.en) {
      return entry[targetLocale];
    }
  }

  return targetLocale === 'en' ? '/en' : '/';
}

export const SITE_META = {
  name: 'AimaraTec',
  domain: 'aimaratec.org',
  url: 'https://aimaratec.org',
  emails: {
    general: 'contacto@aimaratec.org',
    research: 'research@aimaratec.org',
    partnerships: 'alliances@aimaratec.org',
  },
};

export interface Pillar {
  code: string;
  key: string;
  slug: string;
  title: string;
  summary: string;
  specs: string[];
}

export interface Principle {
  num: string;
  title: string;
  body: string;
}

export interface Initiative {
  code: string;
  tag: string;
  title: string;
  summary: string;
  bullets: string[];
}

export const COPY: Record<
  Locale,
  {
    seo: { title: string; description: string };
    nav: {
      mission: string;
      research: string;
      initiatives: string;
      contact: string;
      cta: string;
      skip: string;
      themeLabel: string;
      menuLabel: string;
    };
    hero: {
      eyebrow: string;
      headline: string;
      headlineAccent: string;
      lead: string;
      primaryCta: string;
      secondaryCta: string;
      specs: { label: string; value: string }[];
      canvasLabel: string;
      canvasHint: string;
    };
    manifesto: {
      eyebrow: string;
      statement: string;
      body: string;
      linkLabel: string;
    };
    pillars: {
      eyebrow: string;
      title: string;
      viewAll: string;
      items: Pillar[];
    };
    papers: {
      eyebrow: string;
      title: string;
      lead: string;
      viewAll: string;
      readMore: string;
      backToAll: string;
      keyFindings: string;
      keywords: string;
      citeTitle: string;
      copy: string;
      copied: string;
      collabTitle: string;
      collabBody: string;
      collabBtn: string;
      relatedTitle: string;
      allFilter: string;
      authorsLabel: string;
      readingLabel: string;
    };
    principles: {
      eyebrow: string;
      title: string;
      items: Principle[];
    };
    initiatives: {
      eyebrow: string;
      title: string;
      lead: string;
      outcomesLabel: string;
      ctaTitle: string;
      ctaBody: string;
      ctaBtn: string;
      items: Initiative[];
    };
    missionPage: {
      eyebrow: string;
      title: string;
      lead: string;
      missionLabel: string;
      missionTitle: string;
      missionBody: string;
      visionLabel: string;
      visionTitle: string;
      visionBody: string;
      mandateLabel: string;
      mandateTitle: string;
      mandateItems: { num: string; title: string; body: string }[];
    };
    contactPage: {
      eyebrow: string;
      title: string;
      lead: string;
      channelsTitle: string;
      channelsBody: string;
      channels: { label: string; email: string }[];
      locationTitle: string;
      locationBody: string;
      categoryLabel: string;
      categories: string[];
      nameLabel: string;
      namePlaceholder: string;
      orgLabel: string;
      orgPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitBtn: string;
      successTitle: string;
      successBody: string;
      openMail: string;
    };
    ctaBand: {
      eyebrow: string;
      title: string;
      body: string;
      primary: string;
    };
    footer: {
      tagline: string;
      col1: string;
      col2: string;
      col3: string;
      home: string;
      rights: string;
    };
  }
> = {
  es: {
    seo: {
      title: 'AimaraTec — Laboratorio Independiente de Inteligencia Artificial',
      description:
        'AimaraTec es un laboratorio independiente de investigación e ingeniería en inteligencia artificial desde América Latina: lenguas de bajos recursos, sistemas públicos confiables, alineamiento regional y ciencia abierta.',
    },
    nav: {
      mission: 'Misión',
      research: 'Investigación',
      initiatives: 'Iniciativas',
      contact: 'Contacto',
      cta: 'Colaborar',
      skip: 'Saltar al contenido',
      themeLabel: 'Cambiar modo claro/oscuro',
      menuLabel: 'Abrir navegación',
    },
    hero: {
      eyebrow: 'Inteligencia Artificial · América Latina → Mundo',
      headline: 'Tecnología con contexto local, ',
      headlineAccent: 'visión de alcance global.',
      lead: 'Creamos inteligencia artificial de frontera desde América Latina con el mismo estándar científico que los grandes laboratorios del mundo: lenguas originarias, educación, sistemas públicos y ciencia abierta.',
      primaryCta: 'Explorar investigación',
      secondaryCta: 'Nuestra visión',
      specs: [
        { label: 'Origen', value: 'Creado en América Latina' },
        { label: 'Estándar', value: 'Visión y rigor global' },
        { label: 'Enfoque', value: 'Lenguaje · Educación · Justicia' },
      ],
      canvasLabel: 'SEÑAL NEURONAL · CONTEXTO LOCAL · ARQUITECTURA GLOBAL',
      canvasHint: 'Interactúa con el horizonte',
    },
    manifesto: {
      eyebrow: 'Visión',
      statement:
        'Crear tecnología aquí en América Latina con la misma ambición, profundidad científica y perspectiva global de los líderes mundiales.',
      body: 'No necesitamos importar soluciones ajenas a nuestra realidad ni conformarnos con un estándar menor. AimaraTec diseña modelos de lenguaje, sistemas públicos verificables y ciencia abierta pensados desde el contexto latinoamericano para competir y aportar a escala mundial.',
      linkLabel: 'Conocer misión y principios',
    },
    pillars: {
      eyebrow: '01 / Divisiones',
      title: 'Cuatro líneas de ingeniería e investigación',
      viewAll: 'Catálogo completo',
      items: [
        {
          code: '01 / LANGUAGE',
          key: 'language',
          slug: 'lenguas',
          title: 'Modelos para Lenguas de Bajos Recursos',
          summary:
            'Tokenización morfológica, traducción neuronal, reconocimiento automático de voz (ASR) y síntesis vocal (TTS) para aymara, quechua y lenguas latinoamericanas subrepresentadas.',
          specs: ['NMT', 'ASR / TTS', 'Morfología aglutinante', 'Evaluación nativa'],
        },
        {
          code: '02 / SYSTEMS',
          key: 'systems',
          slug: 'sistemas',
          title: 'IA Confiable para Educación y Sector Público',
          summary:
            'Agentes y arquitecturas de recuperación citable (RAG) que modernizan admisión universitaria, trámites ciudadanos y gestión institucional con trazabilidad completa y cero invención normativa.',
          specs: ['RAG verificable', 'Control de abstención', 'Privacidad', 'Despliegue auditable'],
        },
        {
          code: '03 / ALIGNMENT',
          key: 'alignment',
          slug: 'alineamiento',
          title: 'Comprensión Normativa y Equidad Regional',
          summary:
            'Modelos especializados en marcos jurídicos latinoamericanos y benchmarks culturales que auditan sesgos y acercan derechos fundamentales en lenguaje claro.',
          specs: ['PLN jurídico', 'Derecho civil LATAM', 'Auditoría de sesgos', 'Lenguaje claro'],
        },
        {
          code: '04 / DATA & COMPUTE',
          key: 'data',
          slug: 'datos',
          title: 'Corpora Soberanos y Eficiencia de Entrenamiento',
          summary:
            'Curación ética de conjuntos de datos abiertos y modelos compactos de alto rendimiento pensados para que universidades y equipos independientes investiguen con cómputo sostenible.',
          specs: ['Datos abiertos', 'Anonimización PII', 'Modelos compactos', 'Datasheets'],
        },
      ],
    },
    papers: {
      eyebrow: '02 / Publicaciones',
      title: 'Notas técnicas y reportes abiertos',
      lead: 'Arquitecturas de referencia, metodologías reproducibles y protocolos de evaluación liberados por AimaraTec.',
      viewAll: 'Todas las notas',
      readMore: 'Leer',
      backToAll: 'Volver a Investigación',
      keyFindings: 'Hallazgos clave',
      keywords: 'Etiquetas',
      citeTitle: 'Citar (BibTeX)',
      copy: 'Copiar',
      copied: 'Copiado',
      collabTitle: 'Colaboración abierta',
      collabBody: '¿Trabajas en un problema afín o deseas evaluar modelos en conjunto?',
      collabBtn: 'Contactar al laboratorio',
      relatedTitle: 'Otras notas técnicas',
      allFilter: 'Todas',
      authorsLabel: 'Autoría',
      readingLabel: 'Lectura',
    },
    principles: {
      eyebrow: '03 / Principios',
      title: 'Ingeniería con criterio, sin concesiones',
      items: [
        {
          num: '01',
          title: 'Autonomía científica',
          body: 'Priorizamos problemas técnicamente exigentes y socialmente decisivos, libres de burocracia o modas pasajeras.',
        },
        {
          num: '02',
          title: 'Verificabilidad estricta',
          body: 'En educación, justicia y servicios públicos exigimos citas trazables, métricas honestas y abstención cuando falta evidencia.',
        },
        {
          num: '03',
          title: 'Soberanía lingüística',
          body: 'Las comunidades hablantes son socias de diseño y destinatarias directas de la tecnología construida sobre sus lenguas.',
        },
        {
          num: '04',
          title: 'Bienes públicos abiertos',
          body: 'Publicamos documentación, protocolos de datos y evaluaciones que multiplican la capacidad científica de toda la región.',
        },
      ],
    },
    initiatives: {
      eyebrow: '04 / Ecosistema',
      title: 'Talento, infraestructura abierta y cooperación global',
      lead: 'Más allá de los modelos, construimos la red científica, los programas de formación y los acuerdos de financiamiento que sostienen investigación independiente a largo plazo.',
      outcomesLabel: 'Objetivos concretos',
      ctaTitle: '¿Quieres cofinanciar investigación abierta o impulsar un fellowship?',
      ctaBody: 'Articulamos alianzas con universidades, fundaciones, organismos internacionales y equipos de ingeniería.',
      ctaBtn: 'Iniciar conversación',
      items: [
        {
          code: '01 / FELLOWSHIPS',
          tag: 'Formación',
          title: 'Residencia y Semillero de Investigadores',
          summary:
            'Programa intensivo de mentoría técnica para estudiantes y jóvenes ingenieros orientados a publicar, programar modelos reales y construir herramientas de alto impacto.',
          bullets: [
            'Acompañamiento directo desde la hipótesis hasta el artefacto abierto.',
            'Clubes de lectura sobre investigación de frontera en PLN y sistemas.',
            'Estándares de código limpio, reproducibilidad y evaluación rigurosa.',
          ],
        },
        {
          code: '02 / COMMONS',
          tag: 'Infraestructura',
          title: 'Benchmarks y Datos Abiertos de América Latina',
          summary:
            'Construcción colectiva de suites de evaluación y corpora curados con consentimiento y privacidad verificable para lenguas originarias y contextos cívicos.',
          bullets: [
            'Fichas transparentes de procedencia y limitaciones (Datasheets).',
            'Evaluación abierta de aymara, quechua y variedades del español regional.',
            'Tuberías auditables de anonimización de datos personales.',
          ],
        },
        {
          code: '03 / FORUMS',
          tag: 'Comunidad',
          title: 'Seminarios, Cumbres y Talleres Técnicos',
          summary:
            'Encuentros prácticos de ingeniería, ética y políticas de IA que conectan universidades regionales con investigadores internacionales.',
          bullets: [
            'Talleres prácticos abiertos sobre entrenamiento eficiente y RAG auditable.',
            'Mesas interdisciplinarias con lingüistas, juristas y educadores.',
            'Difusión científica accesible fuera de las grandes capitales.',
          ],
        },
        {
          code: '04 / GRANTS',
          tag: 'Sostenibilidad',
          title: 'Alianzas y Canalización de Fondos Científicos',
          summary:
            'Gestión transparente de becas, grants internacionales y cooperación técnica para financiar investigación independiente de interés público.',
          bullets: [
            'Consorcios de investigación aplicada con universidades y ONG.',
            'Transferencia tecnológica sin fines de lucro a instituciones públicas.',
            'Informes públicos de avance y artefactos liberados.',
          ],
        },
      ],
    },
    missionPage: {
      eyebrow: 'Misión y Gobernanza',
      title: 'Construir inteligencia artificial propia, rigurosa y útil para el mundo real.',
      lead: 'AimaraTec es una iniciativa independiente dedicada a la investigación aplicada, la ingeniería abierta y el fortalecimiento del talento científico en América Latina.',
      missionLabel: 'Misión',
      missionTitle: 'Unir ciencia de frontera, ética e ingeniería para resolver problemas reales de nuestra región.',
      missionBody:
        'Desarrollamos sistemas inteligentes, verificables e inclusivos en procesamiento de lenguaje natural, lenguas originarias, educación, justicia y gestión pública, cerrando la brecha entre la investigación académica y las herramientas que las personas necesitan.',
      visionLabel: 'Visión',
      visionTitle: 'Consolidar un laboratorio independiente de estándar internacional desde América Latina.',
      visionBody:
        'Demostrar que desde nuestra región se puede producir ciencia computacional de primer nivel, formar investigadores autónomos y aportar bienes públicos digitales al ecosistema global de la inteligencia artificial.',
      mandateLabel: 'Mandato',
      mandateTitle: 'Tres ejes operativos permanentes',
      mandateItems: [
        {
          num: '01',
          title: 'Investigación y desarrollo sin intermediarios',
          body: 'Impulsar investigación original en inteligencia artificial, ciencia de datos y tecnologías emergentes bajo criterios de reproducibilidad y excelencia técnica.',
        },
        {
          num: '02',
          title: 'Impacto verificable en sectores críticos',
          body: 'Aplicar modelos confiables en educación, acceso equitativo a la justicia, salud, inclusión digital y preservación de lenguas originarias.',
        },
        {
          num: '03',
          title: 'Cooperación y financiamiento abierto',
          body: 'Captar y canalizar recursos nacionales e internacionales orientados a formación de talento, difusión científica e infraestructura pública de investigación.',
        },
      ],
    },
    contactPage: {
      eyebrow: 'Contacto y Alianzas',
      title: 'Hablemos de ciencia, ingeniería y colaboración.',
      lead: 'Recibimos propuestas de investigación conjunta, financiamiento (grants), despliegues en instituciones educativas o públicas y postulaciones de investigadores.',
      channelsTitle: 'Canales directos',
      channelsBody: 'También puedes escribir directamente desde tu correo institucional:',
      channels: [
        { label: 'Contacto general', email: SITE_META.emails.general },
        { label: 'Investigación y papers', email: SITE_META.emails.research },
        { label: 'Alianzas y grants', email: SITE_META.emails.partnerships },
      ],
      locationTitle: 'Alcance',
      locationBody: 'Base en la Región Andina · Colaboración distribuida en América Latina y red global.',
      categoryLabel: 'Motivo de contacto',
      categories: ['Investigación conjunta', 'Grants y financiamiento', 'Sector público / Educación', 'Unirme como investigador'],
      nameLabel: 'Nombre completo',
      namePlaceholder: 'Nombre y apellido',
      orgLabel: 'Institución u organización',
      orgPlaceholder: 'Universidad, laboratorio, fundación o entidad',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'nombre@organizacion.org',
      messageLabel: 'Mensaje',
      messagePlaceholder: 'Describe brevemente tu propuesta, línea de interés o proyecto...',
      submitBtn: 'Preparar solicitud',
      successTitle: 'Mensaje listo para envío.',
      successBody: 'Haz clic abajo para abrir tu cliente de correo con el borrador estructurado o escríbenos a contacto@aimaratec.org.',
      openMail: 'Abrir correo prellenado',
    },
    ctaBand: {
      eyebrow: 'Alianzas · Ciencia Abierta',
      title: 'Construyamos el próximo estándar de IA desde América Latina.',
      body: 'Abiertos a alianzas con universidades, fundaciones, instituciones públicas e investigadores que quieran construir sin límites artificiales.',
      primary: 'Contactar a AimaraTec',
    },
    footer: {
      tagline:
        'Laboratorio independiente de investigación e ingeniería en inteligencia artificial responsable, lenguas de bajos recursos y tecnología de interés público.',
      col1: 'Navegación',
      col2: 'Divisiones',
      col3: 'Contacto',
      home: 'Inicio',
      rights: 'AimaraTec · Ciencia Abierta e Ingeniería de IA.',
    },
  },

  en: {
    seo: {
      title: 'AimaraTec — Independent Artificial Intelligence Research Lab',
      description:
        'AimaraTec is an independent AI research and engineering lab from Latin America advancing low-resource language models, trustworthy public-interest systems, cultural alignment, and open science.',
    },
    nav: {
      mission: 'Mission',
      research: 'Research',
      initiatives: 'Initiatives',
      contact: 'Contact',
      cta: 'Collaborate',
      skip: 'Skip to content',
      themeLabel: 'Toggle light/dark mode',
      menuLabel: 'Open navigation',
    },
    hero: {
      eyebrow: 'Artificial Intelligence · Latin America → World',
      headline: 'Technology rooted in local context, ',
      headlineAccent: 'built with global vision.',
      lead: 'We build frontier artificial intelligence from Latin America held to the exact same scientific standard as the world’s leading labs—spanning Indigenous languages, education, public systems, and open science.',
      primaryCta: 'Explore research',
      secondaryCta: 'Our vision',
      specs: [
        { label: 'Origin', value: 'Built in Latin America' },
        { label: 'Standard', value: 'Global scientific ambition' },
        { label: 'Focus', value: 'Language · Education · Justice' },
      ],
      canvasLabel: 'NEURAL SIGNAL · LOCAL CONTEXT · GLOBAL ARCHITECTURE',
      canvasHint: 'Move pointer across horizon',
    },
    manifesto: {
      eyebrow: 'Vision',
      statement:
        'Creating frontier technology right here in Latin America with the same ambition, scientific depth, and global perspective as the world’s top labs.',
      body: 'We neither rely on imported systems disconnected from our reality nor settle for a lower bar. AimaraTec engineers language models, verifiable public systems, and open research grounded in Latin American context to contribute on the global stage.',
      linkLabel: 'Explore mission & principles',
    },
    pillars: {
      eyebrow: '01 / Divisions',
      title: 'Four engineering and research tracks',
      viewAll: 'Full archive',
      items: [
        {
          code: '01 / LANGUAGE',
          key: 'language',
          slug: 'languages',
          title: 'Low-Resource Language & Speech Models',
          summary:
            'Morphological tokenization, neural machine translation, automatic speech recognition (ASR), and speech synthesis (TTS) for Aymara, Quechua, and underrepresented Latin American languages.',
          specs: ['NMT', 'ASR / TTS', 'Agglutinative morphology', 'Native evaluation'],
        },
        {
          code: '02 / SYSTEMS',
          key: 'systems',
          slug: 'systems',
          title: 'Trustworthy AI for Education & Public Sector',
          summary:
            'Auditable retrieval-grounded agents (RAG) that modernize university admissions, citizen services, and administrative workflows with strict citation traceability and zero policy hallucination.',
          specs: ['Verifiable RAG', 'Calibrated abstention', 'Privacy', 'Auditable deployment'],
        },
        {
          code: '03 / ALIGNMENT',
          key: 'alignment',
          slug: 'alignment',
          title: 'Normative Reasoning & Regional Fairness',
          summary:
            'Models grounded in Latin American civil-law frameworks and cultural evaluation suites that audit demographic bias and make legal rights legible in plain language.',
          specs: ['Legal NLP', 'LATAM civil law', 'Bias auditing', 'Plain language'],
        },
        {
          code: '04 / DATA & COMPUTE',
          key: 'data',
          slug: 'data',
          title: 'Sovereign Corpora & Compute Efficiency',
          summary:
            'Ethically curated open datasets and high-efficiency compact models enabling universities and independent teams to train and evaluate AI with sustainable compute.',
          specs: ['Open datasets', 'PII anonymization', 'Compact models', 'Datasheets'],
        },
      ],
    },
    papers: {
      eyebrow: '02 / Publications',
      title: 'Technical notes & open reports',
      lead: 'Reference architectures, reproducible methodologies, and evaluation protocols released by AimaraTec.',
      viewAll: 'All technical notes',
      readMore: 'Read',
      backToAll: 'Back to Research',
      keyFindings: 'Key findings',
      keywords: 'Tags',
      citeTitle: 'Cite (BibTeX)',
      copy: 'Copy',
      copied: 'Copied',
      collabTitle: 'Open collaboration',
      collabBody: 'Working on a related problem or interested in joint evaluation?',
      collabBtn: 'Contact the lab',
      relatedTitle: 'More technical notes',
      allFilter: 'All',
      authorsLabel: 'Authors',
      readingLabel: 'Read time',
    },
    principles: {
      eyebrow: '03 / Principles',
      title: 'Engineering with conviction, zero compromises',
      items: [
        {
          num: '01',
          title: 'Scientific autonomy',
          body: 'We pursue technically demanding, socially decisive problems free from institutional inertia or hype cycles.',
        },
        {
          num: '02',
          title: 'Strict verifiability',
          body: 'In education, justice, and public services we enforce primary citations, candid metrics, and abstention under uncertainty.',
        },
        {
          num: '03',
          title: 'Linguistic sovereignty',
          body: 'Speaker communities are design partners and direct beneficiaries of every technology built on their languages.',
        },
        {
          num: '04',
          title: 'Open public goods',
          body: 'We publish architectures, data protocols, and benchmarks that multiply scientific capacity across the region.',
        },
      ],
    },
    initiatives: {
      eyebrow: '04 / Ecosystem',
      title: 'Talent, open infrastructure, and global cooperation',
      lead: 'Beyond weights and papers, we build the scientific network, fellowship tracks, and funding channels required to sustain independent research long term.',
      outcomesLabel: 'Concrete outcomes',
      ctaTitle: 'Looking to co-fund open research or launch a fellowship?',
      ctaBody: 'We partner with universities, philanthropic foundations, multilateral agencies, and engineering teams.',
      ctaBtn: 'Start a conversation',
      items: [
        {
          code: '01 / FELLOWSHIPS',
          tag: 'Talent',
          title: 'Research Residency & Fellows Track',
          summary:
            'Intensive technical mentorship for students and early-career engineers focused on publishing, training real models, and shipping open tools.',
          bullets: [
            'Hands-on guidance from hypothesis to open-source artifact.',
            'Weekly reading groups covering frontier NLP and systems papers.',
            'Strict standards for clean code, reproducibility, and evaluation.',
          ],
        },
        {
          code: '02 / COMMONS',
          tag: 'Infrastructure',
          title: 'Latin American Open Benchmarks & Data Commons',
          summary:
            'Collaborative creation of evaluation suites and consent-verified datasets covering Indigenous languages and civic institutions.',
          bullets: [
            'Transparent provenance and limitation cards (Datasheets).',
            'Open evaluation suites for Aymara, Quechua, and regional Spanish.',
            'Auditable personal-data anonymization pipelines.',
          ],
        },
        {
          code: '03 / FORUMS',
          tag: 'Community',
          title: 'Seminars, Summits & Technical Workshops',
          summary:
            'Practical engineering, ethics, and AI policy forums connecting regional universities with international researchers.',
          bullets: [
            'Open workshops on compute-efficient training and verifiable RAG.',
            'Interdisciplinary roundtables with linguists, jurists, and educators.',
            'High-level scientific outreach beyond major capitals.',
          ],
        },
        {
          code: '04 / GRANTS',
          tag: 'Sustainability',
          title: 'Alliances & International Research Funding',
          summary:
            'Transparent stewardship of fellowships, international grants, and technical cooperation to sustain independent public-interest AI.',
          bullets: [
            'Joint applied research consortia with universities and nonprofits.',
            'Non-profit technology transfer to public institutions.',
            'Open progress reporting and released public artifacts.',
          ],
        },
      ],
    },
    missionPage: {
      eyebrow: 'Mission & Governance',
      title: 'Building sovereign, rigorous artificial intelligence for the real world.',
      lead: 'AimaraTec is an independent initiative dedicated to applied research, open engineering, and strengthening scientific capacity across Latin America.',
      missionLabel: 'Mission',
      missionTitle: 'Uniting frontier science, ethics, and engineering to solve real regional challenges.',
      missionBody:
        'We build intelligent, verifiable, and inclusive systems across natural language processing, Indigenous languages, education, justice, and public services—bridging academic research and tools people actually use.',
      visionLabel: 'Vision',
      visionTitle: 'Establishing an independent AI lab of international stature from Latin America.',
      visionBody:
        'Demonstrating that world-class computational science, autonomous researchers, and open digital public goods can be built directly from our region.',
      mandateLabel: 'Mandate',
      mandateTitle: 'Three permanent operational pillars',
      mandateItems: [
        {
          num: '01',
          title: 'Unencumbered research & engineering',
          body: 'Advancing original research in artificial intelligence, data science, and emerging architectures under strict reproducibility standards.',
        },
        {
          num: '02',
          title: 'Verifiable impact in critical domains',
          body: 'Deploying reliable systems across education, equitable access to justice, healthcare, digital inclusion, and Indigenous language preservation.',
        },
        {
          num: '03',
          title: 'Open cooperation & funding stewardship',
          body: 'Mobilizing national and international funding dedicated to researcher training, scientific dissemination, and open public infrastructure.',
        },
      ],
    },
    contactPage: {
      eyebrow: 'Contact & Partnerships',
      title: 'Let us talk science, engineering, and collaboration.',
      lead: 'We welcome joint research proposals, grant inquiries, institutional education or public-sector deployments, and researcher applications.',
      channelsTitle: 'Direct channels',
      channelsBody: 'You can also write directly from your institutional email:',
      channels: [
        { label: 'General inquiries', email: SITE_META.emails.general },
        { label: 'Research & papers', email: SITE_META.emails.research },
        { label: 'Alliances & grants', email: SITE_META.emails.partnerships },
      ],
      locationTitle: 'Footprint',
      locationBody: 'Rooted in the Andean Region · Distributed collaboration across Latin America and globally.',
      categoryLabel: 'Inquiry type',
      categories: ['Joint research', 'Grants & funding', 'Public sector / Education', 'Join as researcher'],
      nameLabel: 'Full name',
      namePlaceholder: 'Full name',
      orgLabel: 'Institution or organization',
      orgPlaceholder: 'University, lab, foundation, or public agency',
      emailLabel: 'Email address',
      emailPlaceholder: 'name@organization.org',
      messageLabel: 'Message',
      messagePlaceholder: 'Briefly describe your proposal, research track, or initiative...',
      submitBtn: 'Prepare inquiry',
      successTitle: 'Inquiry prepared.',
      successBody: 'Click below to open your email client with the structured draft, or write directly to contacto@aimaratec.org.',
      openMail: 'Open pre-filled email',
    },
    ctaBand: {
      eyebrow: 'Partnerships · Open Science',
      title: 'Let us build the next AI standard from Latin America.',
      body: 'Open to universities, foundations, public agencies, and builders committed to advancing independent research without artificial barriers.',
      primary: 'Contact AimaraTec',
    },
    footer: {
      tagline:
        'Independent research and engineering lab advancing responsible artificial intelligence, low-resource languages, and public-interest technology.',
      col1: 'Navigation',
      col2: 'Divisions',
      col3: 'Contact',
      home: 'Home',
      rights: 'AimaraTec · Open Science & AI Engineering.',
    },
  },
};
