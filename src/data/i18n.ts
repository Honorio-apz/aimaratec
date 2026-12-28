import { TEAM_SLUGS, type MemberSlug } from './team';

export type Locale = 'es' | 'en';

export const ROUTE_MAP: Record<'home' | 'mission' | 'team' | 'research' | 'contact', { es: string; en: string }> = {
  home: { es: '/', en: '/en' },
  mission: { es: '/mision', en: '/en/mission' },
  team: { es: '/equipo', en: '/en/team' },
  research: { es: '/investigacion', en: '/en/research' },
  contact: { es: '/contacto', en: '/en/contact' },
};

export function getAlternatePath(pathname: string, targetLocale: Locale): string {
  const clean = pathname.replace(/\/$/, '') || '/';

  if (clean.startsWith('/investigacion/')) {
    const slug = clean.slice('/investigacion/'.length);
    return targetLocale === 'en' ? `/en/research/${slug}` : `/investigacion/${slug}`;
  }
  if (clean.startsWith('/en/research/')) {
    const slug = clean.slice('/en/research/'.length);
    return targetLocale === 'es' ? `/investigacion/${slug}` : `/en/research/${slug}`;
  }

  for (const memberSlug of TEAM_SLUGS as MemberSlug[]) {
    if (clean === `/${memberSlug}` || clean === `/en/${memberSlug}`) {
      return targetLocale === 'en' ? `/en/${memberSlug}` : `/${memberSlug}`;
    }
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
};

export const EXTERNAL_LINKS = {
  voicePortal: 'https://voz.aimaratec.org',
  youtubeAimaraTec: 'https://www.youtube.com/@AIMARATEC',
  youtubePanqara: 'https://www.youtube.com/channel/UCz36vriyO9XD-N32Lesvkpg',
  facebookPanqara: 'https://www.facebook.com/AymaraPanqara',
} as const;

export interface ActiveProject {
  index: string;
  code: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  pillars: string[];
  externalCta?: {
    label: string;
    href: string;
  };
}

export const COPY: Record<
  Locale,
  {
    seo: { title: string; description: string };
    nav: {
      mission: string;
      team: string;
      research: string;
      contact: string;
      voicePortal: string;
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
      stages: string[];
      canvasHint: string;
    };
    projects: {
      eyebrow: string;
      title: string;
      readNote: string;
      items: ActiveProject[];
    };
    thesis: {
      eyebrow: string;
      statement: string;
      body: string;
      link: string;
    };
    standards: {
      eyebrow: string;
      items: { num: string; title: string; detail: string }[];
    };
    community: {
      eyebrow: string;
      title: string;
      lead: string;
      voice: {
        tag: string;
        title: string;
        description: string;
        cta: string;
      };
      youtube: {
        tag: string;
        title: string;
        description: string;
        cta: string;
      };
      panqara: {
        tag: string;
        title: string;
        hostPrefix: string;
        description: string;
        youtubeLabel: string;
        facebookLabel: string;
      };
    };
    team: {
      eyebrow: string;
      title: string;
      lead: string;
      footnote: string;
    };
    papers: {
      eyebrow: string;
      title: string;
      lead: string;
      viewAll: string;
      readMore: string;
      backToAll: string;
      keyFindings: string;
      collabTitle: string;
      collabBody: string;
      collabBtn: string;
      relatedTitle: string;
      authorsLabel: string;
      readingLabel: string;
    };
    missionPage: {
      eyebrow: string;
      title: string;
      lead: string;
      pillars: { num: string; title: string; body: string }[];
      cta: string;
    };
    contactPage: {
      eyebrow: string;
      title: string;
      lead: string;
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
      sendingBtn: string;
      successTitle: string;
      successBody: string;
      errorTitle: string;
      errorBody: string;
    };
    ctaBand: {
      eyebrow: string;
      title: string;
      cta: string;
    };
    footer: {
      tagline: string;
    };
  }
> = {
  es: {
    seo: {
      title: 'AimaraTec — De lenguas vivas a inteligencia artificial.',
      description:
        'Laboratorio independiente de inteligencia artificial en América Latina: recolección masiva de voz aymara en campo, reconocimiento automático de voz (ASR) y traducción contextual con LLMs.',
    },
    nav: {
      mission: 'Visión',
      team: 'Equipo',
      research: 'Investigación',
      contact: 'Contacto',
      voicePortal: 'Comparte tu voz',
      skip: 'Saltar al contenido',
      themeLabel: 'Cambiar tema claro/oscuro',
      menuLabel: 'Abrir menú',
    },
    hero: {
      eyebrow: 'AI Research Lab',
      headline: 'De lenguas vivas a ',
      headlineAccent: 'inteligencia artificial.',
      lead: 'Construimos inteligencia artificial desde nuestro territorio: documentamos la voz viva del pueblo en campo y la proyectamos hacia los modelos de habla y lenguaje del mundo.',
      primaryCta: 'Ver proyectos',
      secondaryCta: 'Nuestra visión',
      stages: ['01 · Audio en campo', '02 · ASR Aymara', '03 · Traducción & LLMs'],
      canvasHint: 'Desplaza el cursor sobre la señal',
    },
    projects: {
      eyebrow: 'Investigación Activa',
      title: 'Tres proyectos. Una arquitectura continua.',
      readNote: 'Ver nota técnica',
      items: [
        {
          index: '01',
          code: 'CORPUS IN SITU',
          slug: 'aymara-field-acoustic-corpus',
          title: 'Recolección Masiva de Datos y Memoria Acústica en Campo',
          subtitle: 'Captura etno-acústica en el lugar de los hechos',
          summary:
            'Registro masivo de audio directamente en comunidades y entornos cotidianos del pueblo aymara. Capturamos prosodia natural, riqueza dialectal, contexto cultural y dimensión vivencial imposible de replicar en estudio.',
          pillars: ['Grabación in situ', 'Contexto vivencial', 'Dialectología viva', 'Consentimiento ético'],
          externalCta: {
            label: 'Comparte tu voz',
            href: EXTERNAL_LINKS.voicePortal,
          },
        },
        {
          index: '02',
          code: 'SPEECH · ASR',
          slug: 'aymara-spontaneous-asr',
          title: 'Reconocimiento Automático de Voz (ASR) en Aymara',
          subtitle: 'Modelado acústico sobre habla espontánea real',
          summary:
            'Entrenamiento de modelos ASR de alta precisión a partir de nuestro corpus recolectado en campo, capaces de transcribir habla espontánea aymara en condiciones acústicas reales.',
          pillars: ['Habla espontánea', 'Acústica real', 'Transcripción fiel', 'Interfaces por voz'],
        },
        {
          index: '03',
          code: 'NMT · LLMs',
          slug: 'aymara-contextual-llm-translation',
          title: 'Traducción Contextual y Alineamiento de LLMs para Aymara',
          subtitle: 'Fidelidad estructural hacia las lenguas del mundo',
          summary:
            'Sistemas de traducción contextual y adaptación de LLMs que conectan el aymara con lenguas globales respetando su morfología aglutinante, sufijos evidenciales y estructura pragmática.',
          pillars: ['Alineamiento de LLMs', 'Morfología aglutinante', 'Evidencialidad', 'Aymara ↔ Mundo'],
        },
      ],
    },
    thesis: {
      eyebrow: 'Manifiesto',
      statement:
        'Nacidos en el territorio. Pensados para competir en la frontera global de la inteligencia artificial.',
      body: 'No traducimos ciencia ajena: creamos infraestructura propia de datos, voz y lenguaje desde América Latina con el mismo rigor técnico de los laboratorios líderes del planeta.',
      link: 'Leer visión completa',
    },
    standards: {
      eyebrow: 'Ciencia Abierta y Gobernanza',
      items: [
        {
          num: '01',
          title: 'Soberanía y consentimiento comunitario',
          detail: 'Cada grabación en campo nace con consentimiento informado, atribución justa y respeto cultural.',
        },
        {
          num: '02',
          title: 'Evaluaciones culturales abiertas',
          detail: 'Benchmarks y protocolos diseñados con hablantes nativos para medir fidelidad contextual en LLMs.',
        },
        {
          num: '03',
          title: 'Reproducibilidad científica',
          detail: 'Documentación bilingüe, metodología auditable y estándares abiertos para la comunidad global de IA.',
        },
      ],
    },
    community: {
      eyebrow: 'Comunidad y Divulgación',
      title: 'Construyendo IA junto al pueblo aymara.',
      lead: 'Participación directa de hablantes, documentación abierta y conversaciones públicas desde el territorio.',
      voice: {
        tag: 'Portal en producción · voz.aimaratec.org',
        title: 'AruQillqa — Dona tu voz',
        description:
          'Plataforma activa donde hablantes de aymara comparten cuentos, adivinanzas, historias y saberes cotidianos con consentimiento informado.',
        cta: 'Comparte tu voz',
      },
      youtube: {
        tag: 'Canal oficial · @AIMARATEC',
        title: 'AimaraTec en YouTube',
        description:
          'Demos técnicas, avances de investigación en reconocimiento de voz y LLMs, y divulgación de ciencia abierta.',
        cta: 'Ver canal',
      },
      panqara: {
        tag: 'Programa y comunidad',
        title: 'Aymara Panqara',
        hostPrefix: 'Liderado por',
        description:
          'Espacio de conversaciones sobre tecnología, inteligencia artificial, AimaraTec y la participación activa del pueblo aymara.',
        youtubeLabel: 'YouTube',
        facebookLabel: 'Facebook',
      },
    },
    team: {
      eyebrow: 'Equipo',
      title: 'Ciencia de la computación y lengua viva.',
      lead: 'Investigadores en inteligencia artificial, lingüistas y traductores certificados hablantes nativos de aymara.',
      footnote: 'En colaboración directa con hablantes nativos y comunidades del altiplano.',
    },
    papers: {
      eyebrow: 'Notas Técnicas',
      title: 'Documentación abierta',
      lead: 'Metodologías, protocolos de campo y decisiones de arquitectura detrás de nuestros tres proyectos.',
      viewAll: 'Ver archivo',
      readMore: 'Leer',
      backToAll: 'Volver a Investigación',
      keyFindings: 'Puntos clave',
      collabTitle: 'Colaborar',
      collabBody: '¿Investigas en habla de bajos recursos, ASR o alineamiento de LLMs?',
      collabBtn: 'Escribir a AimaraTec',
      relatedTitle: 'Otros proyectos',
      authorsLabel: 'Equipo',
      readingLabel: 'Lectura',
    },
    missionPage: {
      eyebrow: 'Visión',
      title: 'Raíz local. Estándar global.',
      lead: 'AimaraTec impulsa investigación independiente en inteligencia artificial desde América Latina para que las lenguas, voces y realidades del territorio tengan lugar propio en la tecnología mundial.',
      pillars: [
        {
          num: '01',
          title: 'Datos desde la realidad vivencial',
          body: 'La IA que representa a un pueblo comienza en el lugar de los hechos: escuchando y registrando con respeto su lengua viva, su acústica y su contexto cultural.',
        },
        {
          num: '02',
          title: 'Rigor lingüístico sin concesiones',
          body: 'El aymara posee una lógica evidencial y morfológica extraordinaria. Nuestros modelos de ASR y LLMs se diseñan para respetar esa estructura, nunca para simplificarla.',
        },
        {
          num: '03',
          title: 'Perspectiva global desde LATAM',
          body: 'Construimos en América Latina con la misma exigencia científica, reproducibilidad y ambición tecnológica que los principales centros de investigación del mundo.',
        },
      ],
      cta: 'Establecer una alianza',
    },
    contactPage: {
      eyebrow: 'Contacto',
      title: 'Construyamos juntos.',
      lead: 'Propuestas de investigación, alianzas, financiamiento o talento.',
      categories: ['Investigación', 'Financiamiento / Grants', 'Alianza Institucional', 'Talento'],
      nameLabel: 'Nombre',
      namePlaceholder: 'Nombre completo',
      orgLabel: 'Organización',
      orgPlaceholder: 'Universidad, centro o fundación',
      emailLabel: 'Tu correo',
      emailPlaceholder: 'nombre@organizacion.org',
      messageLabel: 'Mensaje',
      messagePlaceholder: 'Propuesta breve o línea de interés...',
      submitBtn: 'Enviar mensaje',
      sendingBtn: 'Enviando...',
      successTitle: 'Mensaje enviado correctamente.',
      successBody: 'Gracias por escribir a AimaraTec. Revisaremos tu mensaje y responderemos a tu correo a la brevedad.',
      errorTitle: 'No se pudo enviar el mensaje.',
      errorBody: 'Verifica tu conexión e inténtalo nuevamente en unos segundos.',
    },
    ctaBand: {
      eyebrow: 'Alianzas · Ciencia Abierta',
      title: 'Llevemos las lenguas de América Latina a la frontera mundial de la IA.',
      cta: 'Contactar',
    },
    footer: {
      tagline: 'De lenguas vivas a inteligencia artificial.',
    },
  },

  en: {
    seo: {
      title: 'AimaraTec — From living languages to artificial intelligence.',
      description:
        'Independent AI research lab in Latin America advancing in-situ Aymara field speech collection, Automatic Speech Recognition (ASR), and context-aware LLM translation.',
    },
    nav: {
      mission: 'Vision',
      team: 'Team',
      research: 'Research',
      contact: 'Contact',
      voicePortal: 'Share your voice',
      skip: 'Skip to content',
      themeLabel: 'Toggle dark/light theme',
      menuLabel: 'Open menu',
    },
    hero: {
      eyebrow: 'AI Research Lab',
      headline: 'From living languages to ',
      headlineAccent: 'artificial intelligence.',
      lead: 'We build artificial intelligence from our territory—documenting the living voice of our people in the field and projecting it into the world’s speech and language models.',
      primaryCta: 'Explore projects',
      secondaryCta: 'Our vision',
      stages: ['01 · Field Audio', '02 · Aymara ASR', '03 · Translation & LLMs'],
      canvasHint: 'Move pointer across signal',
    },
    projects: {
      eyebrow: 'Active Research',
      title: 'Three projects. One continuous architecture.',
      readNote: 'Read technical note',
      items: [
        {
          index: '01',
          code: 'IN-SITU CORPUS',
          slug: 'aymara-field-acoustic-corpus',
          title: 'Large-Scale Field Audio & Cultural Context Collection',
          subtitle: 'Ethno-acoustic capture directly on location',
          summary:
            'Massive audio collection recorded directly in Aymara communities and everyday environments—preserving natural prosody, living dialectology, and lived cultural context beyond sterile studio data.',
          pillars: ['In-situ recording', 'Lived context', 'Living dialectology', 'Ethical consent'],
          externalCta: {
            label: 'Share your voice',
            href: EXTERNAL_LINKS.voicePortal,
          },
        },
        {
          index: '02',
          code: 'SPEECH · ASR',
          slug: 'aymara-spontaneous-asr',
          title: 'Automatic Speech Recognition (ASR) for Aymara',
          subtitle: 'Acoustic modeling trained on real spontaneous speech',
          summary:
            'High-accuracy ASR models trained directly on our field-collected Aymara audio, built to transcribe spontaneous speech under real-world acoustic conditions.',
          pillars: ['Spontaneous speech', 'Real-world acoustics', 'Faithful transcription', 'Voice interfaces'],
        },
        {
          index: '03',
          code: 'NMT · LLMs',
          slug: 'aymara-contextual-llm-translation',
          title: 'Context-Aware Translation & LLM Alignment for Aymara',
          subtitle: 'Structural fidelity across global languages',
          summary:
            'Context-aware translation and LLM alignment bridging Aymara with world languages while strictly preserving agglutinative morphology, evidential suffixes, and cultural pragmatics.',
          pillars: ['LLM alignment', 'Agglutinative morphology', 'Evidentiality', 'Aymara ↔ World'],
        },
      ],
    },
    thesis: {
      eyebrow: 'Manifesto',
      statement:
        'Born on the ground. Engineered to operate at the global frontier of artificial intelligence.',
      body: 'We do not merely consume foreign AI—we build original data, speech, and language infrastructure from Latin America held to the exact scientific rigor of the world’s top labs.',
      link: 'Read full vision',
    },
    standards: {
      eyebrow: 'Open Science & Governance',
      items: [
        {
          num: '01',
          title: 'Community consent & data sovereignty',
          detail: 'Every field recording is grounded in informed consent, fair attribution, and cultural stewardship.',
        },
        {
          num: '02',
          title: 'Open cultural AI evaluations',
          detail: 'Benchmarks and validation protocols co-designed with native speakers to test contextual LLM fidelity.',
        },
        {
          num: '03',
          title: 'Scientific reproducibility',
          detail: 'Bilingual documentation, auditable methodology, and open standards built for the global AI community.',
        },
      ],
    },
    community: {
      eyebrow: 'Community & Outreach',
      title: 'Building AI together with the Aymara people.',
      lead: 'Direct speaker participation, open technical updates, and public conversations rooted in our community.',
      voice: {
        tag: 'Live portal · voz.aimaratec.org',
        title: 'AruQillqa — Donate your voice',
        description:
          'Production platform where Aymara speakers share stories, riddles, oral histories, and traditional knowledge with informed consent.',
        cta: 'Share your voice',
      },
      youtube: {
        tag: 'Official channel · @AIMARATEC',
        title: 'AimaraTec on YouTube',
        description:
          'Technical demos, research updates in Aymara ASR and LLMs, and open-science walkthroughs from the lab.',
        cta: 'Visit channel',
      },
      panqara: {
        tag: 'Program & community',
        title: 'Aymara Panqara',
        hostPrefix: 'Led by',
        description:
          'Public conversations on technology, artificial intelligence, AimaraTec, and building AI with active Aymara community participation.',
        youtubeLabel: 'YouTube',
        facebookLabel: 'Facebook',
      },
    },
    team: {
      eyebrow: 'Team',
      title: 'Computer science meets living language.',
      lead: 'AI researchers, linguists, and certified translators who are native Aymara speakers.',
      footnote: 'In direct collaboration with native speakers and communities across the Altiplano.',
    },
    papers: {
      eyebrow: 'Technical Notes',
      title: 'Open documentation',
      lead: 'Field protocols, acoustic modeling strategies, and linguistic architectures behind our three active projects.',
      viewAll: 'View archive',
      readMore: 'Read',
      backToAll: 'Back to Research',
      keyFindings: 'Key highlights',
      collabTitle: 'Collaborate',
      collabBody: 'Working on low-resource speech, ASR, or multilingual LLM alignment?',
      collabBtn: 'Write to AimaraTec',
      relatedTitle: 'Other projects',
      authorsLabel: 'Team',
      readingLabel: 'Read',
    },
    missionPage: {
      eyebrow: 'Vision',
      title: 'Local roots. Global standard.',
      lead: 'AimaraTec advances independent AI research from Latin America so regional languages, voices, and lived knowledge hold their rightful place in global technology.',
      pillars: [
        {
          num: '01',
          title: 'Data grounded in lived reality',
          body: 'AI that truly represents a people begins on location—listening respectfully and recording living speech, acoustics, and cultural context where life happens.',
        },
        {
          num: '02',
          title: 'Uncompromising linguistic fidelity',
          body: 'Aymara carries an extraordinary evidential and morphological logic. Our ASR and LLM architectures are built to honor that structure rather than flatten it.',
        },
        {
          num: '03',
          title: 'Global perspective from Latin America',
          body: 'We engineer in Latin America with the same scientific rigor, reproducibility, and technological ambition as leading global research institutions.',
        },
      ],
      cta: 'Build a partnership',
    },
    contactPage: {
      eyebrow: 'Contact',
      title: 'Let us build together.',
      lead: 'Research proposals, partnerships, grants, or talent.',
      categories: ['Research', 'Grants & Funding', 'Institutional Alliance', 'Talent'],
      nameLabel: 'Name',
      namePlaceholder: 'Full name',
      orgLabel: 'Organization',
      orgPlaceholder: 'University, lab, or foundation',
      emailLabel: 'Your email',
      emailPlaceholder: 'name@organization.org',
      messageLabel: 'Message',
      messagePlaceholder: 'Brief proposal or area of interest...',
      submitBtn: 'Send message',
      sendingBtn: 'Sending...',
      successTitle: 'Message sent successfully.',
      successBody: 'Thank you for contacting AimaraTec. We will review your note and reply to your email shortly.',
      errorTitle: 'Could not send message.',
      errorBody: 'Please check your connection and try again in a moment.',
    },
    ctaBand: {
      eyebrow: 'Alliances · Open Science',
      title: 'Bringing Latin American languages to the global AI frontier.',
      cta: 'Get in touch',
    },
    footer: {
      tagline: 'From living languages to artificial intelligence.',
    },
  },
};
