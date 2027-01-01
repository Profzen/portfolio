export interface TechItem {
  id: string
  name: string
  category: 'frontend' | 'backend' | 'infra' | 'data'
  iconUrl: string
  level: string
  accent: string
}

export interface MotionScene {
  id: TechItem['category']
  number: string
  badge: string
  title: string
  subtitle: string
  description: string
  colorFrom: string
  colorTo: string
}

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  description: string
  visitable: boolean
  category: 'live' | 'ai-data' | 'fullstack'
  tags: string[]
  url?: string
  domainLabel?: string
  image?: string
  accent?: 'white' | 'mint' | 'blue'
  gradient: string
}

export const PROFILE = {
  firstName: 'Abdel-Aziz',
  lastName: 'KOUMAI',
  fullName: 'KOUMAI Abdel-Aziz',
  brandPrefix: 'koumai',
  brandSuffix: 'DEV',
  title: 'Ingénieur Infrastructure · Data · DevOps',
  location: 'Lomé, Togo',
  phone: '+228 92 02 67 92',
  phoneHref: 'tel:+22892026792',
  email: 'koumaiabdelaziz@gmail.com',
  github: 'https://github.com/Profzen',
  githubHandle: 'github.com/Profzen',
  cvUrl: '/CV_KOUMAI_Abdel-Aziz.pdf',
  // Remplacez `null` par '/photo-pro.jpg' (dans public/) dès que votre photo professionnelle est prête
  photoUrl: null as string | null,
  summary:
    "Je conçois, automatise et déploie des plateformes web & mobiles, des infrastructures Linux/Oracle résilientes et des systèmes Data & IA prêts pour la production.",
}

export const MOTION_SCENES: MotionScene[] = [
  {
    id: 'frontend',
    number: '01',
    badge: 'Frontend & Mobile',
    title: 'Interfaces fluides & expériences 3D',
    subtitle: 'React · Next.js · TypeScript · Tailwind · Three.js · Expo',
    description:
      "Conception d'applications web et mobiles rapides, modernes et ergonomiques, jusqu'aux aperçus 3D interactifs dans le navigateur.",
    colorFrom: '#2C7BE5',
    colorTo: '#38BDF8',
  },
  {
    id: 'backend',
    number: '02',
    badge: 'Backend & APIs',
    title: 'Microservices & APIs haute performance',
    subtitle: 'Python · FastAPI · Django · NestJS · Node.js · Flask',
    description:
      "Architectures backend modulaires, authentification SSO, APIs temps réel et intégrations de paiements sécurisés.",
    colorFrom: '#1D4ED8',
    colorTo: '#00C9A7',
  },
  {
    id: 'infra',
    number: '03',
    badge: 'Infrastructure & DevOps',
    title: 'Déploiement, automatisation & supervision',
    subtitle: 'Linux · Docker · Nginx · GitHub Actions · Bash · Grafana',
    description:
      "Administration serveurs Linux, conteneurisation, pipelines CI/CD automatisés et observabilité en continu avec tableaux de bord Grafana.",
    colorFrom: '#0F2952',
    colorTo: '#2C7BE5',
  },
  {
    id: 'data',
    number: '04',
    badge: 'Data, Bases & IA',
    title: 'Données structurées, pipelines & assistants IA',
    subtitle: 'Oracle · PostgreSQL · MongoDB · Airflow · Pandas · LLM / RAG',
    description:
      "Administration Oracle & PostgreSQL, orchestration de flux ETL avec Apache Airflow et intégration d'assistants RAG multi-agents.",
    colorFrom: '#00A88A',
    colorTo: '#2C7BE5',
  },
]

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

export const TECH_STACK: TechItem[] = [
  // Frontend & Mobile
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    iconUrl: `${DEVICON}/react/react-original.svg`,
    level: 'UI & SPA',
    accent: '#61DAFB',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'frontend',
    iconUrl: `${DEVICON}/nextjs/nextjs-original.svg`,
    level: 'Full-Stack React',
    accent: '#0F172A',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    iconUrl: `${DEVICON}/typescript/typescript-original.svg`,
    level: 'Typage fort',
    accent: '#3178C6',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    iconUrl: `${DEVICON}/tailwindcss/tailwindcss-original.svg`,
    level: 'Design System',
    accent: '#38BDF8',
  },
  {
    id: 'threejs',
    name: 'Three.js',
    category: 'frontend',
    iconUrl: `${DEVICON}/threejs/threejs-original.svg`,
    level: 'Rendu 3D Web',
    accent: '#1E293B',
  },
  {
    id: 'expo',
    name: 'React Native / Expo',
    category: 'frontend',
    iconUrl: `${DEVICON}/react/react-original.svg`,
    level: 'iOS & Android',
    accent: '#2C7BE5',
  },

  // Backend & APIs
  {
    id: 'python',
    name: 'Python',
    category: 'backend',
    iconUrl: `${DEVICON}/python/python-original.svg`,
    level: 'Backend · Data · Ops',
    accent: '#3776AB',
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'backend',
    iconUrl: `${DEVICON}/fastapi/fastapi-original.svg`,
    level: 'API Haute Perf.',
    accent: '#009688',
  },
  {
    id: 'django',
    name: 'Django',
    category: 'backend',
    iconUrl: `${DEVICON}/django/django-plain.svg`,
    level: 'Web & ORM',
    accent: '#092E20',
  },
  {
    id: 'nestjs',
    name: 'NestJS',
    category: 'backend',
    iconUrl: `${DEVICON}/nestjs/nestjs-original.svg`,
    level: 'Microservices',
    accent: '#E0234E',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    iconUrl: `${DEVICON}/nodejs/nodejs-original.svg`,
    level: 'Runtime & APIs',
    accent: '#339933',
  },
  {
    id: 'flask',
    name: 'Flask',
    category: 'backend',
    iconUrl: `${DEVICON}/flask/flask-original.svg`,
    level: 'Micro-APIs',
    accent: '#1E293B',
  },

  // Infra & DevOps
  {
    id: 'linux',
    name: 'Linux',
    category: 'infra',
    iconUrl: `${DEVICON}/linux/linux-original.svg`,
    level: 'Admin Systèmes',
    accent: '#FCC624',
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'infra',
    iconUrl: `${DEVICON}/docker/docker-original.svg`,
    level: 'Conteneurisation',
    accent: '#2496ED',
  },
  {
    id: 'nginx',
    name: 'Nginx',
    category: 'infra',
    iconUrl: `${DEVICON}/nginx/nginx-original.svg`,
    level: 'Reverse Proxy',
    accent: '#009639',
  },
  {
    id: 'githubactions',
    name: 'GitHub Actions',
    category: 'infra',
    iconUrl: `${DEVICON}/githubactions/githubactions-original.svg`,
    level: 'CI / CD',
    accent: '#2088FF',
  },
  {
    id: 'bash',
    name: 'Bash',
    category: 'infra',
    iconUrl: `${DEVICON}/bash/bash-original.svg`,
    level: 'Automatisation',
    accent: '#4EAA25',
  },
  {
    id: 'grafana',
    name: 'Grafana',
    category: 'infra',
    iconUrl: `${DEVICON}/grafana/grafana-original.svg`,
    level: 'Supervision & Logs',
    accent: '#F46800',
  },

  // Data, Bases de données & IA
  {
    id: 'oracle',
    name: 'Oracle Database',
    category: 'data',
    iconUrl: `${DEVICON}/oracle/oracle-original.svg`,
    level: 'DBA & SQL',
    accent: '#F80000',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'data',
    iconUrl: `${DEVICON}/postgresql/postgresql-original.svg`,
    level: 'Base Relationnelle',
    accent: '#336791',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'data',
    iconUrl: `${DEVICON}/mongodb/mongodb-original.svg`,
    level: 'NoSQL & Big Data',
    accent: '#47A248',
  },
  {
    id: 'airflow',
    name: 'Apache Airflow',
    category: 'data',
    iconUrl: `${DEVICON}/apacheairflow/apacheairflow-original.svg`,
    level: 'Orchestration DAGs',
    accent: '#017CEE',
  },
  {
    id: 'pandas',
    name: 'Pandas & NumPy',
    category: 'data',
    iconUrl: `${DEVICON}/pandas/pandas-original.svg`,
    level: 'ETL & Analytics',
    accent: '#150458',
  },
  {
    id: 'llm-rag',
    name: 'LLM · RAG · Agents',
    category: 'data',
    iconUrl: `${DEVICON}/pytorch/pytorch-original.svg`,
    level: 'IA Générative',
    accent: '#00C9A7',
  },
]

// Plateformes visitables EN PREMIÈRE LIGNE (visitable: true)
export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart2d',
    title: 'SMART2D Services',
    subtitle: 'Vitrine Tech · Oracle & Infrastructure',
    description:
      "Plateforme officielle présentant l'expertise infrastructure critique, DBA Oracle, DevOps et les solutions métiers.",
    visitable: true,
    category: 'live',
    tags: ['Web', 'DevOps', 'Production'],
    url: 'https://smart2dservices.com',
    domainLabel: 'smart2dservices.com',
    image: '/projects/smart2d.jpg?v=2',
    accent: 'white',
    gradient: 'from-[#1D63ED] via-[#2C7BE5] to-[#00C9A7]',
  },
  {
    id: 'luxy',
    title: 'LUXY',
    subtitle: 'E-commerce Horlogerie & Aperçu 3D',
    description:
      'Boutique e-commerce horlogerie & chaussures avec back-office, visualisation 3D interactive (Three.js) et commande WhatsApp.',
    visitable: true,
    category: 'live',
    tags: ['React', 'Hono', 'Neon Postgres', 'Three.js'],
    url: 'https://luxy-navy.vercel.app',
    domainLabel: 'luxy-navy.vercel.app',
    image: '/projects/luxy.jpg?v=2',
    accent: 'white',
    gradient: 'from-[#1E293B] via-[#334155] to-[#2C7BE5]',
  },
  {
    id: 'fisabilillah',
    title: 'Fisabilillah',
    subtitle: 'Plateforme Mobile & Web Communautaire',
    description:
      'Application dédiée à la communauté : Coran, guides vocaux et gestion transparente de collectes et dons.',
    visitable: true,
    category: 'live',
    tags: ['Expo', 'Fastify', 'PostgreSQL'],
    url: 'https://fisabilillah.io',
    domainLabel: 'fisabilillah.io',
    image: '/projects/fisabilillah.jpg?v=2',
    accent: 'white',
    gradient: 'from-[#065F46] via-[#059669] to-[#00C9A7]',
  },
  {
    id: 'siryia',
    title: 'Siryia',
    subtitle: 'Marketplace Multi-Services & Escrow',
    description:
      'Écosystème complet réunissant marketplace, annuaire, messagerie temps réel, KYC, paiements avec escrow et console admin.',
    visitable: true,
    category: 'live',
    tags: ['NestJS', 'Next.js', 'Expo', 'PostgreSQL'],
    url: 'https://siryiafront.vercel.app',
    domainLabel: 'siryiafront.vercel.app',
    image: '/projects/siryia.jpg?v=3',
    accent: 'white',
    gradient: 'from-[#2563EB] via-[#4F46E5] to-[#2C7BE5]',
  },
  {
    id: 'ekr',
    title: 'EKR Africa Agrovision',
    subtitle: 'Site Institutionnel & Back-Office Média',
    description:
      'Plateforme institutionnelle avec CMS sur-mesure présentant activités, produits, actualités et galerie média du groupe.',
    visitable: true,
    category: 'live',
    tags: ['Next.js', 'MongoDB', 'Cloudinary'],
    url: 'https://www.ekr-agrovision.com/',
    domainLabel: 'ekr-agrovision.com',
    image: '/projects/ekr.jpg?v=2',
    accent: 'white',
    gradient: 'from-[#166534] via-[#15803D] to-[#00C9A7]',
  },
  {
    id: 'nbbc',
    title: 'NBBC Solution',
    subtitle: 'Microservices, SSO & IA Multi-Agents',
    description:
      'Architecture monorepo distribuée sous SSO, assistant RAG IA multi-agents, Nexchang et Tontine Digitalisée.',
    visitable: true,
    category: 'live',
    tags: ['Microservices', 'SSO', 'RAG IA', 'DevOps'],
    url: 'https://nbbcsolution.com',
    domainLabel: 'nbbcsolution.com',
    image: '/projects/nbbc.jpg?v=2',
    accent: 'white',
    gradient: 'from-[#0F172A] via-[#1E3A8A] to-[#2C7BE5]',
  },
  {
    id: 'dizzitup',
    title: 'DizzitUp & Mobile',
    subtitle: 'Plateforme & Apps iOS / Android',
    description:
      'Applications mobiles iOS et Android de dizzitup.com, conçues pour des parcours utilisateurs fluides sur mobile.',
    visitable: true,
    category: 'live',
    tags: ['iOS', 'Android', 'Mobile UX'],
    url: 'https://dizzitup.com',
    domainLabel: 'dizzitup.com',
    image: '/projects/dizzitup.jpg?v=2',
    accent: 'white',
    gradient: 'from-[#0284C7] via-[#0EA5E9] to-[#00C9A7]',
  },

  // Solutions internes / IA & Data
  {
    id: 'auditai',
    title: 'AuditAI',
    subtitle: 'NL-to-SQL Oracle Local & Sécurisé',
    description:
      "Traduction locale de questions en langage naturel vers des requêtes SQL Oracle sécurisées avec restitution claire d'audit.",
    visitable: false,
    category: 'ai-data',
    tags: ['LLM', 'Oracle SQL', 'Python', 'Sécurité'],
    accent: 'mint',
    gradient: 'from-[#00C9A7] to-[#00A88A]',
  },
  {
    id: 'smart-transfert',
    title: 'Smart Transfert',
    subtitle: 'Hub Multi-API de Transfert',
    description:
      "Centralisation des API Ria, Omnex, Shaka et Kori avec préparation des packages d'installation et déploiement clients.",
    visitable: false,
    category: 'fullstack',
    tags: ['Next.js', 'FastAPI', 'PostgreSQL'],
    accent: 'blue',
    gradient: 'from-[#2C7BE5] to-[#1A5FD0]',
  },
  {
    id: 'pipelines-data',
    title: 'Pipelines Data & Big Data',
    subtitle: 'ETL PostgreSQL & MongoDB',
    description:
      'Ingestion, déduplication, agrégations analytiques MongoDB semi-structurées et indicateurs SQL mensuels automatisés.',
    visitable: false,
    category: 'ai-data',
    tags: ['Python', 'Airflow', 'PostgreSQL', 'MongoDB'],
    accent: 'blue',
    gradient: 'from-[#1D4ED8] to-[#2C7BE5]',
  },
  {
    id: 'bsevent',
    title: 'Blockchain School Event',
    subtitle: 'Billetterie, Mobile Money & Crypto',
    description:
      'Plateforme événementielle et billetterie en ligne avec paiements Mobile Money, crypto & PayPal, billets PDF et votes.',
    visitable: false,
    category: 'fullstack',
    tags: ['Next.js', 'PostgreSQL', 'Crypto', 'Mobile Money'],
    accent: 'mint',
    gradient: 'from-[#1E3A8A] via-[#2C7BE5] to-[#00C9A7]',
  },
]
