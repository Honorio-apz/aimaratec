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
        'Iniciativa sin fines de lucro impulsada por hablantes nativos, traductoras certificadas e investigadores: recolección de voz en aymara (AruQillqa), gobernanza de datos y modelos de IA desde nuestra propia voz y cultura.',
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
      eyebrow: 'Iniciativa sin fines de lucro · IA & Lengua Aymara',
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
          title: 'Consentimiento y rendición de cuentas',
          detail:
            'Cada recurso recolectado se administra con consentimiento informado, transparencia y poder de decisión de la comunidad aymara.',
        },
        {
          num: '02',
          title: 'Evaluaciones culturales abiertas',
          detail:
            'Benchmarks y protocolos validados con traductoras nativas certificadas para medir fidelidad lingüística y cultural en LLMs.',
        },
        {
          num: '03',
          title: 'Reproducibilidad e independencia',
          detail:
            'Documentación bilingüe, metodología auditable e infraestructura propia sin intermediación comercial de terceros.',
        },
      ],
    },
    community: {
      eyebrow: 'Comunidad y Divulgación',
      title: 'Construyendo IA junto al pueblo aymara.',
      lead: 'Participación directa de hablantes, documentación abierta y conversaciones públicas desde el territorio.',
      voice: {
        tag: 'Portal propio · voz.aimaratec.org',
        title: 'AruQillqa — Comparte tu voz',
        description:
          'Plataforma propia, controlada íntegramente por AimaraTec sin intermediación de terceros, donde hablantes de aymara comparten relatos y habla real con consentimiento informado.',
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
      eyebrow: 'Visión · Iniciativa sin fines de lucro',
      title: 'Desde nuestra propia voz, cultura y perspectiva.',
      lead: 'AimaraTec es una iniciativa sin fines de lucro impulsada por hablantes nativos, traductoras certificadas e investigadores comprometidos con el futuro digital de nuestra lengua. Trabajamos para que el pueblo aymara participe activamente en la era de la inteligencia artificial desde su propia voz, cultura y perspectiva, y no desde miradas externas.',
      pillars: [
        {
          num: '01',
          title: 'Recolección de voz en aymara desde el origen',
          body: 'Recogemos relatos y habla real en aymara a través de nuestra plataforma propia AruQillqa (voz.aimaratec.org), controlada íntegramente por AimaraTec sin intermediación de terceros.',
        },
        {
          num: '02',
          title: 'Gobernanza y soberanía de datos',
          body: 'Creemos que el pueblo aymara debe tener acceso y poder de decisión sobre sus datos. AimaraTec administra los recursos recolectados con transparencia y rendición de cuentas hacia la comunidad.',
        },
        {
          num: '03',
          title: 'Curaduría e investigación en IA',
          body: 'Junto a traductoras nativas certificadas e investigadores, transcribimos, validamos y creamos recursos para evaluar y mejorar modelos de inteligencia artificial, buscando que comprendan y respeten la riqueza lingüística y cultural del aymara.',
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
        'Non-profit initiative led by native Aymara speakers, certified translators, and researchers—collecting living Aymara speech via AruQillqa, upholding community data sovereignty, and building culturally faithful AI.',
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
      eyebrow: 'Non-Profit Initiative · AI & Aymara Language',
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
          title: 'Consent & community accountability',
          detail:
            'Every collected resource is governed with informed consent, transparency, and decision-making power for the Aymara community.',
        },
        {
          num: '02',
          title: 'Open cultural AI evaluations',
          detail:
            'Benchmarks and validation protocols co-designed with certified native translators to test linguistic and cultural LLM fidelity.',
        },
        {
          num: '03',
          title: 'Reproducibility & independence',
          detail:
            'Bilingual documentation, auditable methodology, and independent infrastructure free from third-party commercial intermediaries.',
        },
      ],
    },
    community: {
      eyebrow: 'Community & Outreach',
      title: 'Building AI together with the Aymara people.',
      lead: 'Direct speaker participation, open technical updates, and public conversations rooted in our community.',
      voice: {
        tag: 'Independent portal · voz.aimaratec.org',
        title: 'AruQillqa — Share your voice',
        description:
          'Our own platform, operated entirely by AimaraTec without third-party intermediaries, where Aymara speakers share stories and real speech with informed consent.',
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
      eyebrow: 'Vision · Non-Profit Initiative',
      title: 'From our own voice, culture, and perspective.',
      lead: 'AimaraTec is a non-profit initiative driven by native speakers, certified translators, and researchers committed to the digital future of our language. We work so the Aymara people actively shape the era of artificial intelligence from their own voice, culture, and perspective—not from external viewpoints.',
      pillars: [
        {
          num: '01',
          title: 'Aymara voice collection from the source',
          body: 'We gather oral narratives and real spoken Aymara through our own platform AruQillqa (voz.aimaratec.org), operated entirely by AimaraTec without third-party intermediaries.',
        },
        {
          num: '02',
          title: 'Data governance & sovereignty',
          body: 'We believe the Aymara people must hold access and decision-making power over their own data. AimaraTec stewards collected resources with transparency and accountability to the community.',
        },
        {
          num: '03',
          title: 'Curation & AI research',
          body: 'Alongside certified native translators and researchers, we transcribe, validate, and build resources to evaluate and improve AI models so they understand and honor the linguistic and cultural richness of Aymara.',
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
