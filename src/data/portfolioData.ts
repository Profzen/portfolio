export interface ExpertiseItem {
  id: string
  title: string
  description: string
  tags: string[]
  icon: 'server' | 'activity' | 'database' | 'brain' | 'code'
  badge?: string
}

export interface ExperienceItem {
  id: number
  role: string
  company: string
  location: string
  period: string
  current?: boolean
  highlights: string[]
  companyUrl?: string
}

export interface EducationItem {
  degree: string
  school: string
  period: string
  location: string
}

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  description: string
  category: 'live' | 'ai-data' | 'fullstack'
  tags: string[]
  url?: string
  domainLabel?: string
  accent?: 'white' | 'mint' | 'blue'
  featured?: boolean
  role?: string
  gradient: string
}

export const PROFILE = {
  firstName: 'Abdel-Aziz',
  lastName: 'KOUMAI',
  fullName: 'KOUMAI Abdel-Aziz',
  brandPrefix: 'koumai',
  brandSuffix: 'DEV',
  title: 'Ingénieur Infrastructure · Data · DevOps',
  shortTitle: 'Infrastructure, Data & DevOps',
  location: 'Agoè Assiyéyé, Lomé, Togo',
  shortLocation: 'Lomé, Togo',
  phone: '+228 92 02 67 92',
  phoneHref: 'tel:+22892026792',
  email: 'koumaiabdelaziz@gmail.com',
  github: 'https://github.com/Profzen',
  githubHandle: 'github.com/Profzen',
  cvUrl: '/CV_KOUMAI_Abdel-Aziz.pdf',
  // Remplacez `null` par '/photo-pro.jpg' (dans public/) dès que votre photo professionnelle est prête
  photoUrl: null as string | null,
  summary:
    "Ingénieur orienté infrastructure, données et DevOps, avec une expérience solide en administration Linux et Oracle, automatisation, supervision et développement d'applications web et mobiles.",
  secondarySummary:
    "J'interviens de la conception au déploiement de solutions métiers, avec une attention constante portée à la fiabilité, à la sécurité, à la documentation et à la maintenabilité.",
  languages: [
    { name: 'Français', level: 'C1 — Courant / Professionnel' },
    { name: 'Anglais', level: 'B2 — Technique & Professionnel' },
  ],
  stats: [
    { value: '7+', label: 'Plateformes déployées' },
    { value: '4+', label: 'Expériences en production' },
    { value: '11+', label: 'Projets livrés' },
    { value: '24/7', label: 'Culture fiabilité & Ops' },
  ],
}

export const EXPERTISE: ExpertiseItem[] = [
  {
    id: 'infra',
    title: 'Infrastructure & Systèmes',
    description:
      "Installation et administration Linux, configuration de serveurs et de services, déploiement conteneurisé avec Docker & Nginx, automatisation Python/Bash et CI/CD GitHub Actions.",
    tags: ['Linux', 'Docker', 'Nginx', 'Bash / Python', 'GitHub Actions'],
    icon: 'server',
  },
  {
    id: 'monitoring',
    title: 'Supervision & Orchestration',
    description:
      "Conception de tableaux de bord Grafana, suivi d'indicateurs, centralisation de logs et orchestration fiable de traitements de données avec Apache Airflow et DAGs.",
    tags: ['Grafana', 'Apache Airflow', 'DAGs', 'Observabilité', 'Logs'],
    icon: 'activity',
    badge: 'Ops',
  },
  {
    id: 'databases',
    title: 'Bases de Données & DBA',
    description:
      "Administration et requêtage Oracle, PostgreSQL et MongoDB. Migration, modélisation, optimisation de schémas et exploitation de données avec SQLAlchemy.",
    tags: ['Oracle DBA', 'PostgreSQL', 'MongoDB', 'SQLAlchemy', 'Migrations'],
    icon: 'database',
  },
  {
    id: 'data-ai',
    title: 'Data, BI & Intelligence Artificielle',
    description:
      "Analyse et transformation de données (Python, pandas, NumPy, SQL), pipelines ETL & reporting BI, ainsi que conception de solutions NLP, LLM, RAG et assistants multi-agents.",
    tags: ['Python / pandas', 'ETL & BI', 'LLM & RAG', 'Multi-Agents', 'NLP'],
    icon: 'brain',
    badge: 'IA',
  },
  {
    id: 'software',
    title: 'Développement Logiciel & Mobile',
    description:
      "Architecture d'API REST, microservices et applications web modernes avec FastAPI, Django, React et Next.js, ainsi que développement d'applications mobiles iOS et Android (Expo).",
    tags: ['FastAPI', 'Next.js / React', 'Django', 'Expo iOS/Android', 'Microservices'],
    icon: 'code',
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 1,
    role: 'Ingénieur Infrastructure · DBA Oracle · DevOps',
    company: 'SMART2D',
    location: 'Lomé',
    period: 'Février 2026 – Présent',
    current: true,
    companyUrl: 'https://smart2dservices.com',
    highlights: [
      "Administration de bases de données Oracle, installation Linux et configuration d'environnements techniques.",
      'Automatisation Python/Bash, orchestration de DAGs Airflow et création de tableaux de bord Grafana.',
      'Développement du site smart2dservices.com et des solutions AuditAI et Smart Transfert.',
    ],
  },
  {
    id: 2,
    role: 'Développeur Logiciel · DevOps',
    company: 'NBBC Solution',
    location: 'Lomé',
    period: 'Février 2024 – Janvier 2026',
    companyUrl: 'https://nbbcsolution.com',
    highlights: [
      "Conception et déploiement d'une architecture monorepo distribuée unifiant cinq microservices sous SSO centralisé.",
      "Migration locale PostgreSQL/MongoDB et intégration d'un assistant RAG IA multi-agents.",
      'Développement de Nexchang (crypto-courtage temps réel & Mobile Money) et de Tontine Digitalisée (CRM financier).',
    ],
  },
  {
    id: 3,
    role: 'Technicien Support Applicatif',
    company: 'Agence Nationale du Volontariat au Togo (ANVT)',
    location: 'Lomé',
    period: 'Juillet – Novembre 2023',
    highlights: [
      "Déploiement d'applications web avec Nginx et scripts de démarrage ; collecte de logs et diagnostic applicatif.",
      "Rédaction et mise en place des procédures de sauvegarde, d'exploitation et de support.",
    ],
  },
  {
    id: 4,
    role: 'Technicien Système et Automatisation',
    company: 'Newbossbusinesscenter',
    location: 'Lomé',
    period: 'Mars – Juillet 2023',
    highlights: [
      "Automatisation du provisionnement et rédaction des guides d'installation.",
      "Réalisation des tests d'intégration et du contrôle qualité entre services.",
    ],
  },
]

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master professionnel en Informatique et Systèmes',
    school: 'École Polytechnique de Lomé',
    period: '2024 – 2026',
    location: 'Lomé, Togo',
  },
  {
    degree: 'Licence en Maintenance des Réseaux Informatiques',
    school: 'CIC, Lomé',
    period: '2019 – 2023',
    location: 'Lomé, Togo',
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart2d',
    title: 'SMART2D Services',
    subtitle: 'Site institutionnel & Vitrine Tech',
    description:
      "Site officiel de SMART2D présentant l'expertise en infrastructure, DBA Oracle, DevOps et les solutions métiers AuditAI & Smart Transfert.",
    category: 'live',
    tags: ['Web', 'DevOps', 'Production'],
    url: 'https://smart2dservices.com',
    domainLabel: 'smart2dservices.com',
    accent: 'white',
    featured: true,
    role: 'Conception & Déploiement',
    gradient: 'from-[#1D63ED] via-[#2C7BE5] to-[#00C9A7]',
  },
  {
    id: 'luxy',
    title: 'LUXY',
    subtitle: 'E-commerce Horlogerie & Chaussures 3D',
    description:
      "Boutique e-commerce moderne avec back-office complet, aperçu 3D interactif (Three.js) et parcours de commande WhatsApp optimisé.",
    category: 'live',
    tags: ['React', 'Hono', 'Neon Postgres', 'Three.js'],
    url: 'https://luxy-navy.vercel.app',
    domainLabel: 'luxy-navy.vercel.app',
    accent: 'white',
    featured: true,
    role: 'Full-Stack & 3D',
    gradient: 'from-[#1F2937] via-[#374151] to-[#D97706]',
  },
  {
    id: 'fisabilillah',
    title: 'Fisabilillah',
    subtitle: 'Application Mobile & Web Communautaire',
    description:
      'Plateforme dédiée à la communauté musulmane : lecture du Coran, guides vocaux et gestion sécurisée de collectes et de dons.',
    category: 'live',
    tags: ['Expo', 'Fastify', 'PostgreSQL'],
    url: 'https://fisabilillah.io',
    domainLabel: 'fisabilillah.io',
    accent: 'white',
    featured: true,
    role: 'Mobile & Backend',
    gradient: 'from-[#065F46] via-[#059669] to-[#00C9A7]',
  },
  {
    id: 'siryia',
    title: 'Siryia',
    subtitle: 'Plateforme Multi-Services & Escrow',
    description:
      'Écosystème complet réunissant marketplace, annuaire, messagerie temps réel, vérification KYC, paiements avec escrow et console admin.',
    category: 'live',
    tags: ['NestJS', 'Next.js', 'Expo', 'PostgreSQL'],
    url: 'https://siryiafront.vercel.app',
    domainLabel: 'siryiafront.vercel.app',
    accent: 'white',
    featured: true,
    role: 'Architecture Full-Stack',
    gradient: 'from-[#2563EB] via-[#4F46E5] to-[#7C3AED]',
  },
  {
    id: 'ekr-agrovision',
    title: 'EKR Africa Agrovision',
    subtitle: 'Site Institutionnel & Back-Office Média',
    description:
      'Plateforme institutionnelle avec back-office complet présentant les activités, services, produits, actualités et galerie média du groupe.',
    category: 'live',
    tags: ['Next.js', 'MongoDB', 'Cloudinary'],
    url: 'https://www.ekr-agrovision.com/',
    domainLabel: 'ekr-agrovision.com',
    accent: 'white',
    featured: true,
    role: 'Full-Stack & CMS',
    gradient: 'from-[#166534] via-[#15803D] to-[#65A30D]',
  },
  {
    id: 'nbbc',
    title: 'NBBC Solution',
    subtitle: 'Microservices, SSO & IA Multi-Agents',
    description:
      "Plateforme d'entreprise adossée à une architecture monorepo distribuée (5 microservices sous SSO), assistant RAG IA multi-agents, Nexchang & Tontine Digitalisée.",
    category: 'live',
    tags: ['Microservices', 'SSO', 'RAG IA', 'DevOps'],
    url: 'https://nbbcsolution.com',
    domainLabel: 'nbbcsolution.com',
    accent: 'white',
    featured: true,
    role: 'DevOps & Software Engineer',
    gradient: 'from-[#0F172A] via-[#1E3A8A] to-[#2C7BE5]',
  },
  {
    id: 'dizzitup',
    title: 'DizzitUp & Mobile',
    subtitle: 'Plateforme & Apps iOS / Android',
    description:
      'Développement des applications mobiles iOS et Android de dizzitup.com, pensées et adaptées aux parcours et usages mobiles.',
    category: 'live',
    tags: ['iOS', 'Android', 'Mobile UX'],
    url: 'https://dizzitup.com',
    domainLabel: 'dizzitup.com',
    accent: 'white',
    featured: true,
    role: 'Développeur Mobile',
    gradient: 'from-[#0284C7] via-[#0EA5E9] to-[#00C9A7]',
  },
  {
    id: 'auditai',
    title: 'AuditAI',
    subtitle: 'NL-to-SQL Oracle Local & Sécurisé',
    description:
      "Traduction locale de questions en langage naturel vers des requêtes SQL Oracle sécurisées, avec restitution claire et exploitable des résultats d'audit.",
    category: 'ai-data',
    tags: ['LLM', 'Oracle SQL', 'Sécurité', 'Python'],
    accent: 'mint',
    role: 'Conception IA & DBA',
    gradient: 'from-[#00C9A7] to-[#00A88A]',
  },
  {
    id: 'smart-transfert',
    title: 'Smart Transfert',
    subtitle: 'Agrégateur Multi-Services de Transfert',
    description:
      "Plateforme web centralisant plusieurs API de transfert (Ria, Omnex, Shaka et Kori) avec préparation des packages d'installation et de déploiement clients.",
    category: 'fullstack',
    tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'APIs'],
    accent: 'white',
    role: 'Lead Full-Stack & Packaging',
    gradient: 'from-[#1D4ED8] to-[#2C7BE5]',
  },
  {
    id: 'bsevent',
    title: 'Blockchain School Event',
    subtitle: 'Billetterie Événementielle & Paiements',
    description:
      'Plateforme événementielle et billetterie en ligne avec paiements Mobile Money, crypto et PayPal, génération de billets PDF et système de votes.',
    category: 'fullstack',
    tags: ['Next.js', 'PostgreSQL', 'Mobile Money', 'Crypto'],
    url: 'https://bsevent.net',
    domainLabel: 'bsevent.net',
    accent: 'white',
    role: 'Développeur Full-Stack',
    gradient: 'from-[#312E81] to-[#2C7BE5]',
  },
  {
    id: 'pipelines-data',
    title: 'Pipelines Analytiques & Big Data',
    subtitle: 'Accidents Routiers & Services Publics',
    description:
      'Ingestion et nettoyage CSV, contrôle des doublons, chargement PostgreSQL, indicateurs SQL mensuels et agrégations analytiques MongoDB semi-structurées.',
    category: 'ai-data',
    tags: ['Python', 'PostgreSQL', 'MongoDB', 'ETL'],
    accent: 'blue',
    role: 'Data Engineer',
    gradient: 'from-[#2C7BE5] to-[#1A5FD0]',
  },
  {
    id: 'smart-marketplace',
    title: 'Marché en Ligne Intelligent',
    subtitle: 'Microservices Flask & Géolocalisation',
    description:
      'API Flask en architecture microservices intégrant moteur de recommandation, matching, gestion des stocks en temps réel et recherche géolocalisée.',
    category: 'fullstack',
    tags: ['Flask', 'Microservices', 'Temps Réel', 'Géo'],
    accent: 'white',
    role: 'Backend Engineer',
    gradient: 'from-[#0F766E] to-[#2C7BE5]',
  },
]
