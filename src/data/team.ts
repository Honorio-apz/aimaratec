import type { Locale } from './i18n';

export type MemberSlug = 'honorio' | 'allison' | 'gloria' | 'soledad';

export interface MemberEducation {
  period: string;
  degree: string;
  institution: string;
  note?: string;
}

export interface MemberExperience {
  period: string;
  role: string;
  organization: string;
  detail: string;
}

export interface MemberPublication {
  year: string;
  title: string;
  venue: string;
  doi?: string;
}

export interface MemberHonor {
  year: string;
  title: string;
  issuer: string;
}

export interface MemberContribution {
  code: string;
  slug: string;
  title: string;
  roleDetail: string;
}

export interface MemberOutreach {
  title: string;
  role: string;
  description: string;
  links: { label: string; href: string }[];
}

export interface MemberProfile {
  slug: MemberSlug;
  name: string;
  fullName: string;
  shortAffiliation: Record<Locale, string>;
  role: Record<Locale, string>;
  credentials: Record<Locale, string>;
  photoPixel: string;
  summary: Record<Locale, string>;
  languages: Record<Locale, string[]>;
  education: Record<Locale, MemberEducation[]>;
  experience: Record<Locale, MemberExperience[]>;
  publications?: Record<Locale, MemberPublication[]>;
  honors: Record<Locale, MemberHonor[]>;
  focusAreas: Record<Locale, string[]>;
  contributions: Record<Locale, MemberContribution[]>;
  outreach?: Record<Locale, MemberOutreach[]>;
}

export const TEAM_SLUGS: MemberSlug[] = ['honorio', 'allison', 'gloria', 'soledad'];

export const TEAM_PROFILES: Record<MemberSlug, MemberProfile> = {
  honorio: {
    slug: 'honorio',
    name: 'Honorio Apaza',
    fullName: 'Honorio Apaza',
    shortAffiliation: {
      es: 'Investigador Principal · IC/UNICAMP',
      en: 'Principal Investigator · IC/UNICAMP',
    },
    role: {
      es: 'Investigador Principal',
      en: 'Principal Investigator',
    },
    credentials: {
      es: 'Doctorando en CS (IC/UNICAMP) · IEEE Senior Member · Investigador RENACYT',
      en: 'PhD Student in CS (IC/UNICAMP) · IEEE Senior Member · RENACYT Researcher',
    },
    photoPixel: '/team/honorio-pixel.png',
    summary: {
      es: 'Doctorando en Ciencias de la Computación en la Universidad Estatal de Campinas (IC/UNICAMP), Maestro en Ciencias de la Computación (UNSA), IEEE Senior Member e investigador reconocido por RENACYT (CONCYTEC). Hablante nativo de aymara dedicado a construir inteligencia artificial desde el territorio, especializado en modelos de lenguaje compactos (SLMs), reconocimiento de voz y traducción neuronal para lenguas andinas.',
      en: 'Ph.D. student in Computer Science at the University of Campinas (IC/UNICAMP), M.Sc. in Computer Science (UNSA), IEEE Senior Member, and RENACYT-recognized researcher (CONCYTEC). Native Aymara speaker building Artificial Intelligence from the ground up, specializing in Small Language Models (SLMs), speech recognition, and neural machine translation for low-resource Andean languages.',
    },
    languages: {
      es: ['Aymara (Nativo)', 'Español (Fluido)', 'Inglés (Intermedio)', 'Portugués (Básico)'],
      en: ['Aymara (Native)', 'Spanish (Fluent)', 'English (Intermediate)', 'Portuguese (Basic)'],
    },
    education: {
      es: [
        {
          period: '2026 – Presente',
          degree: 'Doctorado en Ciencias de la Computación',
          institution: 'Universidad Estatal de Campinas (IC/UNICAMP), Brasil',
          note: 'Modelos de lenguaje especializados (SLMs) y arquitecturas neuronales para lenguas de bajos recursos.',
        },
        {
          period: '2021 – 2023',
          degree: 'Maestría en Ciencias de la Computación',
          institution: 'Universidad Nacional de San Agustín (UNSA), Arequipa',
          note: 'Tesis: Traductor neuronal automático para la lengua originaria aymara (Seq2Seq y Transformers).',
        },
        {
          period: '2012 – 2018',
          degree: 'Ingeniero de Sistemas e Informática',
          institution: 'Universidad Nacional de Moquegua (UNAM), Perú',
          note: 'Becario Beca 18 Perú · Tesis ganadora de financiamiento de investigación UNAM.',
        },
      ],
      en: [
        {
          period: '2026 – Present',
          degree: 'Ph.D. in Computer Science',
          institution: 'University of Campinas (IC/UNICAMP), Brazil',
          note: 'Specialized Small Language Models (SLMs) and neural architectures for low-resource languages.',
        },
        {
          period: '2021 – 2023',
          degree: 'M.Sc. in Computer Science',
          institution: 'Universidad Nacional de San Agustín (UNSA), Arequipa',
          note: 'Thesis: Neural Machine Translator for Native Language Aymara (Seq2Seq & Transformers).',
        },
        {
          period: '2012 – 2018',
          degree: 'B.Sc. & Professional Title in Systems and Computer Engineering',
          institution: 'National University of Moquegua (UNAM), Peru',
          note: 'Beca 18 Peru Scholar · Funded thesis award recipient.',
        },
      ],
    },
    experience: {
      es: [
        {
          period: '2023 – 2026',
          role: 'Docente Universitario',
          organization: 'Universidad Nacional de Moquegua (UNAM), Perú',
          detail: 'Cátedras de Inteligencia Artificial, Análisis de Algoritmos, Estructuras de Datos y Seminario de Tesis.',
        },
        {
          period: '2024 – 2025',
          role: 'Líder de Recolección de Datos Peruanos (LATAMGPT)',
          organization: 'Estrategia regional de corpus y validación NLP',
          detail: 'Dirección técnica de adquisición, curación lingüística y pipelines de datos para entrenamiento de LLMs.',
        },
        {
          period: '2022',
          role: 'Desarrollador de IA (NLP)',
          organization: 'ITACA LEGAL S.A.C., Lima',
          detail: 'Modelos de clasificación, resumen, agrupamiento y recuperación de documentos legales.',
        },
        {
          period: '2021',
          role: 'Desarrollador de Modelos de IA (NLP)',
          organization: 'INDECOPI, Lima',
          detail: 'Modelos recomendadores y diccionarios conductuales basados en BERT, Word2Vec y TF-IDF.',
        },
      ],
      en: [
        {
          period: '2023 – 2026',
          role: 'University Professor',
          organization: 'National University of Moquegua (UNAM), Peru',
          detail: 'Courses in Artificial Intelligence, Algorithms, Data Structures, Databases, and Thesis Seminar.',
        },
        {
          period: '2024 – 2025',
          role: 'Peruvian Data Collection Lead (LATAMGPT)',
          organization: 'Regional corpus & NLP validation initiative',
          detail: 'Directed data acquisition, linguistic curation, and preprocessing pipelines for LLM training.',
        },
        {
          period: '2022',
          role: 'AI Developer (NLP)',
          organization: 'ITACA LEGAL S.A.C., Lima',
          detail: 'NLP models for legal document classification, summarization, clustering, and retrieval.',
        },
        {
          period: '2021',
          role: 'AI Model Developer (NLP)',
          organization: 'INDECOPI, Lima',
          detail: 'NLP dictionaries and recommendation models using BERT, Word2Vec, and TF-IDF.',
        },
      ],
    },
    publications: {
      es: [
        {
          year: '2025',
          title: 'Comparison of Neural Network Models for the Implementation of a Chatbot in the University Admission Process',
          venue: 'Springer · Information Management and Big Data (SIMBig)',
        },
        {
          year: '2024',
          title: 'NLP Models to Clarify Degree Regulations in Peruvian Universities',
          venue: 'IEEE ANDESCON 2024',
          doi: 'https://doi.org/10.1109/ANDESCON61840.2024.10755580',
        },
        {
          year: '2024',
          title: 'Peruvian Sign Recognition (LSP) to the Native Quechua Language Using LSTM',
          venue: 'IEEE ANDESCON 2024',
          doi: 'https://doi.org/10.1109/ANDESCON61840.2024.10755865',
        },
        {
          year: '2023',
          title: 'Neural Machine Translation for Aymara to Spanish',
          venue: 'Springer · Intelligent Systems and Applications',
        },
        {
          year: '2023',
          title: 'Neural Machine Translation for Native Language Aymara to English',
          venue: 'Springer · Future Technologies Conference (FTC)',
        },
        {
          year: '2020',
          title: 'Text Mining over Curriculum Vitae of Peruvian Professionals using Official Scientific Site DINA',
          venue: 'IEEE International Computer Symposium (ICS)',
          doi: 'https://doi.org/10.1109/ICS51289.2020.00030',
        },
      ],
      en: [
        {
          year: '2025',
          title: 'Comparison of Neural Network Models for the Implementation of a Chatbot in the University Admission Process',
          venue: 'Springer · Information Management and Big Data (SIMBig)',
        },
        {
          year: '2024',
          title: 'NLP Models to Clarify Degree Regulations in Peruvian Universities',
          venue: 'IEEE ANDESCON 2024',
          doi: 'https://doi.org/10.1109/ANDESCON61840.2024.10755580',
        },
        {
          year: '2024',
          title: 'Peruvian Sign Recognition (LSP) to the Native Quechua Language Using LSTM',
          venue: 'IEEE ANDESCON 2024',
          doi: 'https://doi.org/10.1109/ANDESCON61840.2024.10755865',
        },
        {
          year: '2023',
          title: 'Neural Machine Translation for Aymara to Spanish',
          venue: 'Springer · Intelligent Systems and Applications',
        },
        {
          year: '2023',
          title: 'Neural Machine Translation for Native Language Aymara to English',
          venue: 'Springer · Future Technologies Conference (FTC)',
        },
        {
          year: '2020',
          title: 'Text Mining over Curriculum Vitae of Peruvian Professionals using Official Scientific Site DINA',
          venue: 'IEEE International Computer Symposium (ICS)',
          doi: 'https://doi.org/10.1109/ICS51289.2020.00030',
        },
      ],
    },
    honors: {
      es: [
        { year: '2026', title: 'SALA AI Scholar', issuer: 'Summit of AI in Latin America (Quito, Ecuador)' },
        { year: '2026', title: 'Egresado Destacado', issuer: 'Universidad Nacional de Moquegua' },
        { year: '2025', title: 'KHIPU Scholar', issuer: 'Latin American Meeting in Artificial Intelligence (Santiago, Chile)' },
        { year: '2020', title: 'Ponente — First AI Latin American Summit', issuer: 'MIT (Cambridge, EE. UU.)' },
      ],
      en: [
        { year: '2026', title: 'SALA AI Scholar', issuer: 'Summit of AI in Latin America (Quito, Ecuador)' },
        { year: '2026', title: 'Outstanding Alumnus', issuer: 'National University of Moquegua' },
        { year: '2025', title: 'KHIPU Scholar', issuer: 'Latin American Meeting in Artificial Intelligence (Santiago, Chile)' },
        { year: '2020', title: 'Speaker — First AI Latin American Summit', issuer: 'MIT (Cambridge, USA)' },
      ],
    },
    focusAreas: {
      es: ['Small Language Models (SLMs)', 'Traducción Neuronal (NMT)', 'ASR para lenguas de bajos recursos', 'Procesamiento de Lenguaje Natural'],
      en: ['Small Language Models (SLMs)', 'Neural Machine Translation (NMT)', 'Low-Resource ASR', 'Natural Language Processing'],
    },
    contributions: {
      es: [
        { code: 'AT-01', slug: 'aymara-field-acoustic-corpus', title: 'Corpus Acústico en Campo', roleDetail: 'Dirección metodológica y protocolo in situ' },
        { code: 'AT-02', slug: 'aymara-spontaneous-asr', title: 'ASR en Aymara', roleDetail: 'Arquitectura acústica y entrenamiento' },
        { code: 'AT-03', slug: 'aymara-contextual-llm-translation', title: 'Traducción Contextual y LLMs', roleDetail: 'Alineamiento morfológico y SLMs' },
      ],
      en: [
        { code: 'AT-01', slug: 'aymara-field-acoustic-corpus', title: 'In-Situ Field Acoustic Corpus', roleDetail: 'Methodological leadership & field protocol' },
        { code: 'AT-02', slug: 'aymara-spontaneous-asr', title: 'Aymara Spontaneous ASR', roleDetail: 'Acoustic architecture & model training' },
        { code: 'AT-03', slug: 'aymara-contextual-llm-translation', title: 'Context-Aware Translation & LLMs', roleDetail: 'Morphological alignment & SLMs' },
      ],
    },
  },

  allison: {
    slug: 'allison',
    name: 'Allison Reynoso',
    fullName: 'Allison I. Reynoso',
    shortAffiliation: {
      es: 'Investigación en IA · IC/UNICAMP',
      en: 'AI Researcher · IC/UNICAMP',
    },
    role: {
      es: 'Investigación en IA',
      en: 'AI Researcher',
    },
    credentials: {
      es: 'Maestranda en CS (IC/UNICAMP) · Ing. Sistemas UNAM (Top 10%) · Khipu & SALA AI',
      en: 'M.Sc. Student in CS (IC/UNICAMP) · B.Sc. UNAM (Top 10%) · Khipu & SALA AI',
    },
    photoPixel: '/team/allison-pixel.png',
    summary: {
      es: 'Maestranda en Ciencias de la Computación en la Universidad Estatal de Campinas (IC/UNICAMP) e Ingeniera de Sistemas e Informática por la Universidad Nacional de Moquegua (Top 10% y Egresada Distinguida). Investigadora en Procesamiento de Lenguaje Natural, Visión por Computadora, OCR/HTR y extracción documental agéntica, con publicaciones en IEEE, Springer e IAC.',
      en: 'M.Sc. student in Computer Science at the University of Campinas (IC/UNICAMP) and B.Sc. in Systems and Informatics Engineering from the National University of Moquegua (Top 10%, Distinguished Graduate). AI researcher working across Natural Language Processing, Computer Vision, OCR/HTR, and Agentic Document Extraction, with publications in IEEE, Springer, and IAC.',
    },
    languages: {
      es: ['Español (Nativo)', 'Inglés (Intermedio · B1 Cambridge)', 'Italiano (Básico)'],
      en: ['Spanish (Native)', 'English (Intermediate · B1 Cambridge)', 'Italian (Basic)'],
    },
    education: {
      es: [
        {
          period: '2026 – Presente',
          degree: 'Maestría en Ciencias de la Computación',
          institution: 'Universidad Estatal de Campinas (IC/UNICAMP), Brasil',
          note: 'Investigación en IA aplicada, NLP, visión computacional y lenguas de bajos recursos.',
        },
        {
          period: '2020 – 2024',
          degree: 'Ingeniería de Sistemas e Informática',
          institution: 'Universidad Nacional de Moquegua (UNAM), Perú',
          note: 'Décimo superior (Top 10%) · Reconocimiento como Egresada Distinguida.',
        },
      ],
      en: [
        {
          period: '2026 – Present',
          degree: 'M.Sc. in Computer Science',
          institution: 'University of Campinas (IC/UNICAMP), Brazil',
          note: 'Research in applied AI, NLP, computer vision, and low-resource languages.',
        },
        {
          period: '2020 – 2024',
          degree: 'B.Sc. in Systems and Informatics Engineering',
          institution: 'National University of Moquegua (UNAM), Peru',
          note: 'Ranked Top 10% · Distinguished Graduate Recognition.',
        },
      ],
    },
    experience: {
      es: [
        {
          period: '2025 – Presente',
          role: 'Investigadora en IA y Lenguas de Bajos Recursos',
          organization: 'Ecosistema de IA Andina · Colaboración Latam-GPT / CENIA',
          detail: 'Recolección y curación de recursos lingüísticos aymaras, digitalización de manuscritos (OCR/HTR) e iniciativas colaborativas de habla.',
        },
        {
          period: '2025 – Presente',
          role: 'Desarrolladora de Sistemas y Scrum Master',
          organization: 'Universidad Nacional de Moquegua (UNAM)',
          detail: 'Desarrollo de plataformas institucionales, sistemas de admisión y validación automatizada de certificados con OCR.',
        },
        {
          period: '2023 – 2024',
          role: 'Miembro Investigadora y Presidenta de Rama Estudiantil IEEE',
          organization: 'Universidad Nacional de Moquegua (UNAM)',
          detail: 'Desarrollo de chatbots académicos con NLP y liderazgo de eventos científicos (SIMBig, CISCCOM).',
        },
      ],
      en: [
        {
          period: '2025 – Present',
          role: 'AI & Low-Resource Language Researcher',
          organization: 'Andean AI Ecosystem · Latam-GPT / CENIA collaboration',
          detail: 'Led collection and organization of historical/literary Aymara resources, OCR/HTR manuscript digitization, and early speech-AI initiatives.',
        },
        {
          period: '2025 – Present',
          role: 'Systems Developer & Scrum Master',
          organization: 'National University of Moquegua (UNAM)',
          detail: 'Built institutional platforms, admissions processing systems, and OCR-based academic certificate validation.',
        },
        {
          period: '2023 – 2024',
          role: 'Research Member & IEEE Student Branch President',
          organization: 'National University of Moquegua (UNAM)',
          detail: 'Built NLP academic assistants and organized scientific outreach conferences (SIMBig, CISCCOM).',
        },
      ],
    },
    publications: {
      es: [
        {
          year: '2025',
          title: 'Machine Learning Algorithms for Predicting Student Dropout in Engineering Programs',
          venue: 'Springer · SIMBig 2024',
          doi: 'https://doi.org/10.1007/978-3-031-91428-7_5',
        },
        {
          year: '2024',
          title: 'Integration of Satellite, Drone, and In-situ Data for Precision Agriculture Applications',
          venue: 'International Astronautical Congress (IAC 2024), Milán',
          doi: 'https://doi.org/10.52202/078382-0061',
        },
        {
          year: '2024',
          title: 'NLP Models to Clarify Degree and Title Regulations in Peruvian Universities',
          venue: 'IEEE ANDESCON 2024',
          doi: 'https://doi.org/10.1109/ANDESCON61840.2024.10755580',
        },
        {
          year: '2024',
          title: 'Development of a Chatbot Prototype to Serve University Graduates in Obtaining Degrees',
          venue: 'Springer · 10th Intelligent Systems Conference (Ámsterdam)',
          doi: 'https://doi.org/10.1007/978-3-031-66336-9_30',
        },
      ],
      en: [
        {
          year: '2025',
          title: 'Machine Learning Algorithms for Predicting Student Dropout in Engineering Programs',
          venue: 'Springer · SIMBig 2024',
          doi: 'https://doi.org/10.1007/978-3-031-91428-7_5',
        },
        {
          year: '2024',
          title: 'Integration of Satellite, Drone, and In-situ Data for Precision Agriculture Applications',
          venue: 'International Astronautical Congress (IAC 2024), Milan',
          doi: 'https://doi.org/10.52202/078382-0061',
        },
        {
          year: '2024',
          title: 'NLP Models to Clarify Degree and Title Regulations in Peruvian Universities',
          venue: 'IEEE ANDESCON 2024',
          doi: 'https://doi.org/10.1109/ANDESCON61840.2024.10755580',
        },
        {
          year: '2024',
          title: 'Development of a Chatbot Prototype to Serve University Graduates in Obtaining Degrees',
          venue: 'Springer · 10th Intelligent Systems Conference (Amsterdam)',
          doi: 'https://doi.org/10.1007/978-3-031-66336-9_30',
        },
      ],
    },
    honors: {
      es: [
        { year: '2026', title: 'Participante Seleccionada — SALA.AI', issuer: 'Summit of AI in Latin America' },
        { year: '2025', title: 'Beca Khipu AI & Grant Khipux Ilo', issuer: 'Khipu AI' },
        { year: '2025', title: 'Becaria — Aspire Leaders Program', issuer: 'Aspire Institute' },
        { year: '2024', title: 'Global Nominee — NASA Space Apps Challenge', issuer: 'NASA' },
      ],
      en: [
        { year: '2026', title: 'Selected Participant — SALA.AI', issuer: 'Summit of AI in Latin America' },
        { year: '2025', title: 'Khipu AI Scholar & Khipux Ilo Grant Lead', issuer: 'Khipu AI' },
        { year: '2025', title: 'Scholar — Aspire Leaders Program', issuer: 'Aspire Institute' },
        { year: '2024', title: 'Global Nominee — NASA Space Apps Challenge', issuer: 'NASA' },
      ],
    },
    focusAreas: {
      es: ['Procesamiento de Lenguaje Natural (NLP)', 'OCR y Reconocimiento de Manuscritos (HTR)', 'Extracción Documental Agéntica (ADE)', 'Visión por Computadora'],
      en: ['Natural Language Processing (NLP)', 'OCR & Handwritten Text Recognition (HTR)', 'Agentic Document Extraction (ADE)', 'Computer Vision'],
    },
    contributions: {
      es: [
        { code: 'AT-02', slug: 'aymara-spontaneous-asr', title: 'ASR en Aymara', roleDetail: 'Experimentación y evaluación de modelos' },
        { code: 'AT-03', slug: 'aymara-contextual-llm-translation', title: 'Traducción Contextual y LLMs', roleDetail: 'Curación de corpus, HTR y benchmarks' },
      ],
      en: [
        { code: 'AT-02', slug: 'aymara-spontaneous-asr', title: 'Aymara Spontaneous ASR', roleDetail: 'Model experimentation & evaluation' },
        { code: 'AT-03', slug: 'aymara-contextual-llm-translation', title: 'Context-Aware Translation & LLMs', roleDetail: 'Corpus curation, HTR & benchmarks' },
      ],
    },
  },

  gloria: {
    slug: 'gloria',
    name: 'Gloria Chile',
    fullName: 'Sonia Gloria Chile Mamani',
    shortAffiliation: {
      es: 'Educación Intercultural · Traductora AYM',
      en: 'Intercultural Education · AYM Translator',
    },
    role: {
      es: 'Educación Intercultural y Traducción',
      en: 'Intercultural Education & Translation',
    },
    credentials: {
      es: 'Lic. Educación Primaria EIB (UPCH) · Traductora e Intérprete Certificada (MinCul)',
      en: 'B.A. Intercultural Bilingual Education (UPCH) · Certified Aymara Translator (MinCul)',
    },
    photoPixel: '/team/gloria-pixel.png',
    summary: {
      es: 'Licenciada en Educación Primaria Intercultural Bilingüe por la Universidad Peruana Cayetano Heredia (UPCH), hablante nativa de aymara y traductora e intérprete certificada por el Ministerio de Cultura del Perú. Cuenta con experiencia directa en validación de evaluaciones nacionales en lengua aymara para el Ministerio de Educación (MINEDU), traducción institucional y promoción digital de lenguas originarias.',
      en: 'B.A. in Intercultural Bilingual Primary Education from Universidad Peruana Cayetano Heredia (UPCH), native Aymara speaker, and certified translator and interpreter accredited by the Ministry of Culture of Peru. Experienced in national Aymara assessment validation for the Ministry of Education (MINEDU), institutional translation, and digital revitalization of Indigenous languages.',
    },
    languages: {
      es: ['Aymara (Nativo)', 'Español (Avanzado)', 'Inglés (Básico)'],
      en: ['Aymara (Native)', 'Spanish (Advanced)', 'English (Basic)'],
    },
    education: {
      es: [
        {
          period: '2020 – 2025',
          degree: 'Licenciatura en Educación Primaria Intercultural Bilingüe',
          institution: 'Universidad Peruana Cayetano Heredia (UPCH), Lima',
        },
        {
          period: '2023',
          degree: 'XX Curso de Intérpretes y Traductores de Lenguas Indígenas (140 h)',
          institution: 'Ministerio de Cultura del Perú',
        },
        {
          period: '2025',
          degree: 'IA para la Promoción de Lenguas Indígenas en Contextos Digitales (50 h)',
          institution: 'Ministerio de Cultura del Perú',
        },
      ],
      en: [
        {
          period: '2020 – 2025',
          degree: 'B.A. in Intercultural Bilingual Primary Education',
          institution: 'Universidad Peruana Cayetano Heredia (UPCH), Lima',
        },
        {
          period: '2023',
          degree: '20th Course for Indigenous Language Interpreters & Translators (140 hrs)',
          institution: 'Ministry of Culture of Peru',
        },
        {
          period: '2025',
          degree: 'AI for the Promotion of Indigenous Languages in Digital Contexts (50 hrs)',
          institution: 'Ministry of Culture of Peru',
        },
      ],
    },
    experience: {
      es: [
        {
          period: '2024 · 2026',
          role: 'Traductora e Intérprete en Lengua Aymara',
          organization: 'Central de Interpretación y Traducción (CIT) — Ministerio de Cultura',
          detail: 'Traducción, interpretación y validación oficial en lengua aymara para servicios públicos.',
        },
        {
          period: '2023 · 2025',
          role: 'Validación y Apoyo Técnico en Evaluaciones de Lenguas Originarias',
          organization: 'Ministerio de Educación del Perú (MINEDU)',
          detail: 'Validación de pruebas piloto de lectura en aymara y sistematización de evaluaciones escritas en lenguas originarias.',
        },
        {
          period: '2023 – 2026',
          role: 'Articulista y Docente de Lengua y Cultura Aymara',
          organization: 'Revista Intercultural AQ · Colectivo Aimara · I.E. Caspa (Puno) · Lima',
          detail: 'Enseñanza intercultural, talleres con estudiantes y familias, y divulgación cultural bilingüe.',
        },
        {
          period: '2023',
          role: 'Locutora y Traductora en Aymara',
          organization: 'Instituto Nacional de Radio y Televisión del Perú (IRTP)',
          detail: 'Locución en off de guiones educativos en aymara para el programa «Aprendiendo en lenguas originarias».',
        },
      ],
      en: [
        {
          period: '2024 · 2026',
          role: 'Certified Aymara Translator & Interpreter',
          organization: 'Central Translation & Interpretation Office (CIT) — Ministry of Culture',
          detail: 'Official Aymara translation, interpretation, and linguistic validation for public services.',
        },
        {
          period: '2023 · 2025',
          role: 'Aymara Assessment Validator & Technical Specialist',
          organization: 'Ministry of Education of Peru (MINEDU)',
          detail: 'Validated national Aymara reading pilot assessments and reviewed written Indigenous language evaluations.',
        },
        {
          period: '2023 – 2026',
          role: 'Columnist & Aymara Language Educator',
          organization: 'Revista Intercultural AQ · Colectivo Aimara · Puno & Lima',
          detail: 'Intercultural bilingual teaching, family workshops, and Aymara-Quechua cultural essays.',
        },
        {
          period: '2023',
          role: 'Aymara Voice-Over & Script Translator',
          organization: 'National Institute of Radio and Television of Peru (IRTP)',
          detail: 'Voice-over narration of Aymara educational scripts for "Aprendiendo en lenguas originarias".',
        },
      ],
    },
    honors: {
      es: [
        { year: '2025', title: 'Coautora del libro «Lirios de agua»', issuer: 'Facultad de Educación — Universidad Peruana Cayetano Heredia' },
        { year: '2025', title: 'Evaluadora Oficial de Lengua Aymara (27.° Curso CIT)', issuer: 'Ministerio de Cultura del Perú' },
        { year: '2025', title: 'Mentora Líder — Talentos en Acción', issuer: 'PRONABEC' },
      ],
      en: [
        { year: '2025', title: 'Co-author of "Lirios de agua"', issuer: 'Faculty of Education — Universidad Peruana Cayetano Heredia' },
        { year: '2025', title: 'Official Aymara Language Evaluator (27th CIT Course)', issuer: 'Ministry of Culture of Peru' },
        { year: '2025', title: 'Lead Mentor — Talentos en Acción', issuer: 'PRONABEC' },
      ],
    },
    focusAreas: {
      es: ['Educación Intercultural Bilingüe (EIB)', 'Evaluación y validación lingüística aymara', 'Traducción e interpretación certificada', 'Derechos lingüísticos en entornos digitales'],
      en: ['Intercultural Bilingual Education (IBE)', 'Aymara linguistic validation & assessment', 'Certified translation & interpretation', 'Digital language rights'],
    },
    contributions: {
      es: [
        { code: 'AT-01', slug: 'aymara-field-acoustic-corpus', title: 'Corpus Acústico en Campo', roleDetail: 'Vinculación comunitaria y registro dialectal' },
        { code: 'AT-03', slug: 'aymara-contextual-llm-translation', title: 'Traducción Contextual y LLMs', roleDetail: 'Validación certificada y criterios pedagógicos' },
      ],
      en: [
        { code: 'AT-01', slug: 'aymara-field-acoustic-corpus', title: 'In-Situ Field Acoustic Corpus', roleDetail: 'Community outreach & dialect verification' },
        { code: 'AT-03', slug: 'aymara-contextual-llm-translation', title: 'Context-Aware Translation & LLMs', roleDetail: 'Certified validation & pedagogical review' },
      ],
    },
  },

  soledad: {
    slug: 'soledad',
    name: 'Soledad Jiménez',
    fullName: 'Antonia Soledad Jiménez Cutipa',
    shortAffiliation: {
      es: 'Comunicación Social · Traductora AYM',
      en: 'Social Communication · AYM Translator',
    },
    role: {
      es: 'Comunicación Social y Traducción',
      en: 'Social Communication & Translation',
    },
    credentials: {
      es: 'Comunicación Social (UNJBG) · Traductora e Intérprete RENITLI (MinCul) · Radio Uno',
      en: 'Social Communication (UNJBG) · RENITLI Certified Translator (MinCul) · Radio Uno',
    },
    photoPixel: '/team/soledad-pixel.png',
    summary: {
      es: 'Licenciada en Comunicación Social con especialidad en Periodismo y Relaciones Públicas por la Universidad Nacional Jorge Basadre Grohmann (Tacna), colegiada en los Colegios de Periodistas y de Relacionistas Públicos del Perú. Hablante nativa de aymara y traductora e intérprete inscrita en el Registro Nacional (RENITLI) del Ministerio de Cultura, con trayectoria en radiodifusión informativa en aymara y comunicación institucional.',
      en: 'Social Communication professional specializing in Journalism and Public Relations from Universidad Nacional Jorge Basadre Grohmann (Tacna), licensed member of the Peruvian Colleges of Journalists and Public Relations. Native Aymara speaker registered in the National Registry of Indigenous Translators and Interpreters (RENITLI, Ministry of Culture), with experience in Aymara news broadcasting and institutional communication.',
    },
    languages: {
      es: ['Aymara (Nativo)', 'Español (Nativo)', 'Inglés (Básico)'],
      en: ['Aymara (Native)', 'Spanish (Native)', 'English (Basic)'],
    },
    education: {
      es: [
        {
          period: 'Título Profesional',
          degree: 'Licenciatura en Comunicación Social (Periodismo y Relaciones Públicas)',
          institution: 'Universidad Nacional Jorge Basadre Grohmann (UNJBG), Tacna',
          note: 'Colegiada en el Colegio de Periodistas del Perú y Colegio Profesional de Relacionistas Públicos.',
        },
        {
          period: '2025',
          degree: '24.° Curso de Intérpretes y Traductores de Lenguas Indígenas (RENITLI)',
          institution: 'Ministerio de Cultura del Perú',
        },
      ],
      en: [
        {
          period: 'Degree',
          degree: 'Social Communication — Journalism & Public Relations',
          institution: 'Universidad Nacional Jorge Basadre Grohmann (UNJBG), Tacna',
          note: 'Registered member of the College of Journalists of Peru and College of Public Relations.',
        },
        {
          period: '2025',
          degree: '24th National Course for Indigenous Interpreters & Translators (RENITLI)',
          institution: 'Ministry of Culture of Peru',
        },
      ],
    },
    experience: {
      es: [
        {
          period: '2023 – Presente',
          role: 'Traductora, Locutora y Difusora en Lengua Aymara',
          organization: 'Cadena Radial Sur Peruana — Radio Uno',
          detail: 'Prensa, traducción informativa y grabación diaria de titulares noticiosos en aymara.',
        },
        {
          period: '2024 – Presente',
          role: 'Comunicación y Relaciones Públicas',
          organization: 'Gobierno Regional de Tacna · Proyecto Especial Tacna',
          detail: 'Gestión de imagen institucional, comunicación territorial y difusión cultural aymara («Kamisaraki Región Tacna»).',
        },
      ],
      en: [
        {
          period: '2023 – Present',
          role: 'Aymara News Translator & Broadcaster',
          organization: 'Cadena Radial Sur Peruana — Radio Uno',
          detail: 'Press journalism, news translation, and daily spoken Aymara headline broadcasting.',
        },
        {
          period: '2024 – Present',
          role: 'Communication & Public Relations Specialist',
          organization: 'Regional Government of Tacna · Proyecto Especial Tacna',
          detail: 'Institutional communication, regional outreach, and Aymara cultural programming ("Kamisaraki Región Tacna").',
        },
      ],
    },
    honors: {
      es: [
        { year: '2025', title: 'Diploma de Reconocimiento — Promoción de la Lengua Aymara', issuer: 'Dirección Desconcentrada de Cultura Tacna (por «Kamisaraki Región Tacna»)' },
        { year: '2025', title: 'Seminario para Profesionales de Medios de Comunicación del Perú', issuer: 'República Popular de China' },
        { year: '2024', title: '2.° Encuentro de Cibernautas Aimara', issuer: 'Desaguadero, Puno' },
      ],
      en: [
        { year: '2025', title: 'Recognition Diploma — Promotion of the Aymara Language', issuer: 'Ministry of Culture — Tacna ("Kamisaraki Región Tacna")' },
        { year: '2025', title: 'Seminar for Peruvian Media Professionals', issuer: 'People’s Republic of China' },
        { year: '2024', title: '2nd Gathering of Aymara Netizens', issuer: 'Desaguadero, Puno' },
      ],
    },
    focusAreas: {
      es: ['Comunicación Social y Periodismo', 'Locución y difusión informativa en aymara', 'Traducción e interpretación certificada (RENITLI)', 'Relaciones públicas y entrevistas en campo'],
      en: ['Social Communication & Journalism', 'Aymara broadcasting & voice narration', 'Certified translation & interpretation (RENITLI)', 'Public relations & field interviewing'],
    },
    contributions: {
      es: [
        { code: 'AT-01', slug: 'aymara-field-acoustic-corpus', title: 'Corpus Acústico en Campo', roleDetail: 'Entrevistas en campo y registro oral' },
        { code: 'AT-03', slug: 'aymara-contextual-llm-translation', title: 'Traducción Contextual y LLMs', roleDetail: 'Traducción certificada y registro pragmático' },
      ],
      en: [
        { code: 'AT-01', slug: 'aymara-field-acoustic-corpus', title: 'In-Situ Field Acoustic Corpus', roleDetail: 'Field interviewing & oral recording' },
        { code: 'AT-03', slug: 'aymara-contextual-llm-translation', title: 'Context-Aware Translation & LLMs', roleDetail: 'Certified translation & pragmatic review' },
      ],
    },
    outreach: {
      es: [
        {
          title: 'Aymara Panqara',
          role: 'Conductora y líder de comunidad',
          description:
            'Programa y comunidad de divulgación sobre tecnología, inteligencia artificial, el proyecto AimaraTec y cómo construir IA con la participación activa del pueblo aymara.',
          links: [
            { label: 'YouTube', href: 'https://www.youtube.com/channel/UCz36vriyO9XD-N32Lesvkpg' },
            { label: 'Facebook', href: 'https://www.facebook.com/AymaraPanqara' },
          ],
        },
      ],
      en: [
        {
          title: 'Aymara Panqara',
          role: 'Host & community lead',
          description:
            'Public program and community exploring technology, artificial intelligence, the AimaraTec project, and how to build AI with active participation from the Aymara people.',
          links: [
            { label: 'YouTube', href: 'https://www.youtube.com/channel/UCz36vriyO9XD-N32Lesvkpg' },
            { label: 'Facebook', href: 'https://www.facebook.com/AymaraPanqara' },
          ],
        },
      ],
    },
  },
};

export function getMemberPath(slug: MemberSlug, lang: Locale): string {
  return lang === 'es' ? `/${slug}` : `/en/${slug}`;
}
