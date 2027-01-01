export interface TechItem {
  id: string
  name: string
  category: 'frontend' | 'design' | 'backend' | 'infra' | 'data'
  iconUrl: string
  level: string
}

export interface MotionScene {
  id: TechItem['category']
  number: string
  badge: string
  title: string
  description: string
}

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  description: string
  visitable: boolean
  category: 'live' | 'other'
  tags: string[]
  url?: string
  domainLabel?: string
  image?: string
  gradient: string
}

const BASE = import.meta.env.BASE_URL
export const asset = (path: string) => `${BASE}${path.replace(/^\/+/, '')}`

export const PROFILE = {
  firstName: 'Abdel-Aziz',
  lastName: 'KOUMAI',
  fullName: 'KOUMAI Abdel-Aziz',
  initial: 'K',
  title: 'Ingénieur Infrastructure · Data · DevOps',
  location: 'Lomé, Togo',
  phone: '+228 92 02 67 92',
  phoneHref: 'tel:+22892026792',
  email: 'koumaiabdelaziz@gmail.com',
  github: 'https://github.com/Profzen',
  githubHandle: 'github.com/Profzen',
  cvUrl: asset('CV_KOUMAI_Abdel-Aziz.pdf'),
  // Remplacez `null` par asset('photo-pro.jpg') (dans public/) dès que votre photo professionnelle est prête
  photoUrl: null as string | null,
  heroSummary:
    "Je conçois, designe, automatise et déploie des plateformes web & mobiles, des infrastructures Linux/Oracle résilientes et des solutions Data & IA prêtes pour la production.",
  aboutSummary:
    "J'interviens de la maquette (Figma, Photoshop) jusqu'au déploiement en production (Linux, Docker, Oracle, Airflow, Grafana), avec une exigence constante sur l'ergonomie, la fiabilité et la performance.",
  languages: ['Français (C1)', 'Anglais (B2)'],
}

export const MOTION_SCENES: MotionScene[] = [
  {
    id: 'frontend',
    number: '01',
    badge: 'Frontend & Web',
    title: 'Interfaces web modernes & apps mobiles',
    description:
      "Développement d'applications et sites web rapides et responsives avec HTML5, CSS3, JavaScript, TypeScript, React, Next.js, Tailwind CSS et Expo.",
  },
  {
    id: 'design',
    number: '02',
    badge: 'Design, CMS & 3D',
    title: 'Maquettes UI, WordPress & rendu 3D',
    description:
      "Maquettage UI/UX sur Figma, retouche visuelle sur Adobe Photoshop, conception de sites WordPress et expériences 3D web avec Three.js.",
  },
  {
    id: 'backend',
    number: '03',
    badge: 'Backend & APIs',
    title: 'Microservices & APIs haute performance',
    description:
      'Conception de backends scalables et sécurisés avec Python, FastAPI, Django, NestJS, Node.js et Flask.',
  },
  {
    id: 'infra',
    number: '04',
    badge: 'Infrastructure & DevOps',
    title: 'Déploiement, automatisation & supervision',
    description:
      'Administration Linux, conteneurisation Docker, reverse-proxy Nginx, CI/CD GitHub Actions, scripting Bash et tableaux de bord Grafana.',
  },
  {
    id: 'data',
    number: '05',
    badge: 'Data, Bases & IA',
    title: 'Bases de données, pipelines & IA',
    description:
      'Administration Oracle & PostgreSQL, MongoDB, orchestration Apache Airflow, analyse Pandas et assistants IA RAG multi-agents.',
  },
]

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

export const TECH_STACK: TechItem[] = [
  // Frontend & Web
  {
    id: 'html5',
    name: 'HTML5',
    category: 'frontend',
    iconUrl: `${DEVICON}/html5/html5-original.svg`,
    level: 'Structure Web',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'frontend',
    iconUrl: `${DEVICON}/css3/css3-original.svg`,
    level: 'Styles & Layout',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    iconUrl: `${DEVICON}/javascript/javascript-original.svg`,
    level: 'ES6+ & Web',
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    iconUrl: `${DEVICON}/react/react-original.svg`,
    level: 'UI & SPA',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'frontend',
    iconUrl: `${DEVICON}/nextjs/nextjs-original.svg`,
    level: 'Full-Stack React',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    iconUrl: `${DEVICON}/typescript/typescript-original.svg`,
    level: 'Typage fort',
  },

  // Design, CMS & 3D (Figma, Photoshop, WordPress, Tailwind, Three.js)
  {
    id: 'figma',
    name: 'Figma',
    category: 'design',
    iconUrl: `${DEVICON}/figma/figma-original.svg`,
    level: 'Maquettage UI/UX',
  },
  {
    id: 'photoshop',
    name: 'Photoshop',
    category: 'design',
    iconUrl: `${DEVICON}/photoshop/photoshop-original.svg`,
    level: 'Retouche Visuelle',
  },
  {
    id: 'wordpress',
    name: 'WordPress',
    category: 'design',
    iconUrl: `${DEVICON}/wordpress/wordpress-plain.svg`,
    level: 'Sites & CMS',
  },
  {
    id: 'tailwind-ui',
    name: 'Tailwind CSS',
    category: 'design',
    iconUrl: `${DEVICON}/tailwindcss/tailwindcss-original.svg`,
    level: 'Design System',
  },
  {
    id: 'threejs',
    name: 'Three.js',
    category: 'design',
    iconUrl: `${DEVICON}/threejs/threejs-original.svg`,
    level: 'Expériences 3D',
  },

  // Backend & APIs
  {
    id: 'python',
    name: 'Python',
    category: 'backend',
    iconUrl: `${DEVICON}/python/python-original.svg`,
    level: 'Backend & Ops',
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'backend',
    iconUrl: `${DEVICON}/fastapi/fastapi-original.svg`,
    level: 'APIs Rapides',
  },
  {
    id: 'django',
    name: 'Django',
    category: 'backend',
    iconUrl: `${DEVICON}/django/django-plain.svg`,
    level: 'Web & ORM',
  },
  {
    id: 'nestjs',
    name: 'NestJS',
    category: 'backend',
    iconUrl: `${DEVICON}/nestjs/nestjs-original.svg`,
    level: 'Microservices',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    iconUrl: `${DEVICON}/nodejs/nodejs-original.svg`,
    level: 'Runtime JS',
  },

  // Infrastructure & DevOps
  {
    id: 'linux',
    name: 'Linux',
    category: 'infra',
    iconUrl: `${DEVICON}/linux/linux-original.svg`,
    level: 'Admin Systèmes',
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'infra',
    iconUrl: `${DEVICON}/docker/docker-original.svg`,
    level: 'Conteneurs',
  },
  {
    id: 'nginx',
    name: 'Nginx',
    category: 'infra',
    iconUrl: `${DEVICON}/nginx/nginx-original.svg`,
    level: 'Reverse Proxy',
  },
  {
    id: 'githubactions',
    name: 'GitHub Actions',
    category: 'infra',
    iconUrl: `${DEVICON}/githubactions/githubactions-original.svg`,
    level: 'CI / CD',
  },
  {
    id: 'grafana',
    name: 'Grafana',
    category: 'infra',
    iconUrl: `${DEVICON}/grafana/grafana-original.svg`,
    level: 'Supervision',
  },

  // Data, Bases & IA
  {
    id: 'oracle',
    name: 'Oracle',
    category: 'data',
    iconUrl: `${DEVICON}/oracle/oracle-original.svg`,
    level: 'DBA & SQL',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'data',
    iconUrl: `${DEVICON}/postgresql/postgresql-original.svg`,
    level: 'Relationnel',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'data',
    iconUrl: `${DEVICON}/mongodb/mongodb-original.svg`,
    level: 'NoSQL',
  },
  {
    id: 'airflow',
    name: 'Airflow',
    category: 'data',
    iconUrl: `${DEVICON}/apacheairflow/apacheairflow-original.svg`,
    level: 'Orchestration',
  },
  {
    id: 'pandas',
    name: 'Pandas / IA',
    category: 'data',
    iconUrl: `${DEVICON}/pandas/pandas-original.svg`,
    level: 'Data & RAG',
  },
]

// Plateformes visitables EN PREMIÈRE LIGNE (visitable: true)
export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart2d',
    title: 'SMART2D Services',
    subtitle: 'Vitrine Tech · Oracle & Infrastructure',
    description:
      "Site officiel présentant l'expertise infrastructure critique, DBA Oracle, DevOps et les solutions métiers.",
    visitable: true,
    category: 'live',
    tags: ['Web', 'DevOps', 'Production'],
    url: 'https://smart2dservices.com',
    domainLabel: 'smart2dservices.com',
    image: asset('projects/smart2d.jpg?v=2'),
    gradient: 'from-[#18181B] to-[#FE4300]',
  },
  {
    id: 'luxy',
    title: 'LUXY',
    subtitle: 'E-commerce Horlogerie & Aperçu 3D',
    description:
      'Boutique e-commerce horlogerie & chaussures avec back-office, aperçu 3D interactif (Three.js) et commande WhatsApp.',
    visitable: true,
    category: 'live',
    tags: ['React', 'Hono', 'Neon Postgres', 'Three.js'],
    url: 'https://luxy-navy.vercel.app',
    domainLabel: 'luxy-navy.vercel.app',
    image: asset('projects/luxy.jpg?v=2'),
    gradient: 'from-[#18181B] to-[#F97316]',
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
    image: asset('projects/fisabilillah.jpg?v=2'),
    gradient: 'from-[#064E3B] to-[#059669]',
  },
  {
    id: 'siryia',
    title: 'Siryia',
    subtitle: 'Marketplace Multi-Services & Escrow',
    description:
      'Écosystème complet : marketplace, annuaire, messagerie temps réel, KYC, paiements avec escrow et console admin.',
    visitable: true,
    category: 'live',
    tags: ['NestJS', 'Next.js', 'Expo', 'PostgreSQL'],
    url: 'https://siryiafront.vercel.app',
    domainLabel: 'siryiafront.vercel.app',
    image: asset('projects/siryia.jpg?v=4'),
    gradient: 'from-[#1E293B] to-[#FE4300]',
  },
  {
    id: 'ekr',
    title: 'EKR Africa Agrovision',
    subtitle: 'Site Institutionnel & Back-Office Média',
    description:
      'Plateforme institutionnelle avec CMS sur-mesure présentant activités, produits, actualités et galerie média.',
    visitable: true,
    category: 'live',
    tags: ['Next.js', 'MongoDB', 'Cloudinary'],
    url: 'https://www.ekr-agrovision.com/',
    domainLabel: 'ekr-agrovision.com',
    image: asset('projects/ekr.jpg?v=2'),
    gradient: 'from-[#14532D] to-[#16A34A]',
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
    image: asset('projects/nbbc.jpg?v=2'),
    gradient: 'from-[#0F172A] to-[#2563EB]',
  },
  {
    id: 'dizzitup',
    title: 'DizzitUp & Mobile',
    subtitle: 'Plateforme & Apps iOS / Android',
    description:
      'Applications mobiles iOS et Android de dizzitup.com, pensées pour des parcours utilisateurs fluides sur mobile.',
    visitable: true,
    category: 'live',
    tags: ['iOS', 'Android', 'Mobile UX'],
    url: 'https://dizzitup.com',
    domainLabel: 'dizzitup.com',
    image: asset('projects/dizzitup.jpg?v=2'),
    gradient: 'from-[#0F172A] to-[#3B82F6]',
  },

  // Solutions internes / IA & Data
  {
    id: 'auditai',
    title: 'AuditAI',
    subtitle: 'NL-to-SQL Oracle Local & Sécurisé',
    description:
      "Traduction locale de questions en langage naturel vers des requêtes SQL Oracle sécurisées avec restitution claire d'audit.",
    visitable: false,
    category: 'other',
    tags: ['LLM', 'Oracle SQL', 'Python', 'Sécurité'],
    gradient: 'from-[#111114] to-[#27272A]',
  },
  {
    id: 'smart-transfert',
    title: 'Smart Transfert',
    subtitle: 'Hub Multi-API de Transfert',
    description:
      "Centralisation des API Ria, Omnex, Shaka et Kori avec préparation des packages d'installation et déploiement clients.",
    visitable: false,
    category: 'other',
    tags: ['Next.js', 'FastAPI', 'PostgreSQL'],
    gradient: 'from-[#FE4300] to-[#C23000]',
  },
  {
    id: 'pipelines-data',
    title: 'Pipelines Data & Big Data',
    subtitle: 'ETL PostgreSQL & MongoDB',
    description:
      'Ingestion, déduplication, agrégations analytiques MongoDB semi-structurées et indicateurs SQL mensuels automatisés.',
    visitable: false,
    category: 'other',
    tags: ['Python', 'Airflow', 'PostgreSQL', 'MongoDB'],
    gradient: 'from-[#18181B] to-[#3F3F46]',
  },
  {
    id: 'bsevent',
    title: 'Blockchain School Event',
    subtitle: 'Billetterie, Mobile Money & Crypto',
    description:
      'Plateforme événementielle et billetterie en ligne avec paiements Mobile Money, crypto & PayPal, billets PDF et votes.',
    visitable: false,
    category: 'other',
    tags: ['Next.js', 'PostgreSQL', 'Crypto', 'Mobile Money'],
    gradient: 'from-[#27272A] to-[#FE4300]',
  },
]
