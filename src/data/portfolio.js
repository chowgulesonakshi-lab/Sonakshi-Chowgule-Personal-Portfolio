import { Braces, Database, Layers3, Code2, Workflow, Terminal, GitBranch } from 'lucide-react'

export const projects = [
  {
    number: '01',
    name: 'Sentinel API',
    eyebrow: 'BACKEND SYSTEMS · API OBSERVABILITY',
    summary: 'An API monitoring platform that keeps checking endpoints, catches unhealthy behaviour and turns failures into visible incidents.',
    story: 'The backend runs scheduled endpoint checks, compares responses with expected status codes, tracks slow responses and exposes service health through a dashboard. Authentication is handled with Spring Security and JWT.',
    stack: ['Java 21', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'React'],
    href: 'https://github.com/chowgulesonakshi-lab/Sentinel_API',
    live: 'https://sentinel-api-iota-mauve.vercel.app/',
    category: 'BACKEND',
    tone: 'indigo',
    kind: 'sentinel',
    facts: [
      { label: 'RUNTIME', value: 'Java 21' },
      { label: 'SECURITY', value: 'JWT' },
      { label: 'CHECKS', value: 'Scheduled' },
    ],
    features: [
      'JWT authentication',
      'Scheduled endpoint health checks',
      'Incident and dependency views',
      'AI-assisted incident analysis',
    ],
  },,
  {
    number: '02',
    name: 'KharchaKlick',
    eyebrow: 'PERSONAL FINANCE · PRODUCT BUILD',
    summary: 'A finance companion with a simple ambition: make the numbers behind everyday spending easier to understand, not just easier to record.',
    story: 'I’m building it as more than an expense form. The product brings transaction tracking together with useful context — from category insights and receipt capture to forecasting and an AI finance companion.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'React', 'Tailwind'],
    href: 'https://github.com/chowgulesonakshi-lab/KharchaKlick',
    category: 'PRODUCT',
    tone: 'sakura',
    kind: 'finance',
    facts: [
      { label: 'API', value: 'FastAPI' },
      { label: 'DATA', value: 'PostgreSQL' },
      { label: 'FOCUS', value: 'Useful insights' },
    ],
    features: [
      'Expense tracking & categories',
      'Receipt OCR workflow',
      'Forecasting and savings tools',
      'AI finance chat',
    ],
  },,
  {
    number: '03',
    name: 'CloudVault2',
    eyebrow: 'DOCUMENT MANAGEMENT · CONTAINERISATION',
    summary: 'A full-stack document manager built around a Flask REST API, PostgreSQL metadata and a React interface for working with files.',
    story: 'The project goes beyond CRUD: I wired the application into a container and deployment workflow with Docker, Kubernetes and Jenkins. The pipeline runs tests and a frontend build, builds and pushes an image, then applies Kubernetes manifests and checks rollout status.',
    stack: ['Python', 'Flask', 'React', 'PostgreSQL', 'Docker', 'Kubernetes', 'Jenkins'],
    href: 'https://github.com/chowgulesonakshi-lab/CloudVault2',
    category: 'INFRA',
    tone: 'amber',
    kind: 'cloud',
    facts: [
      { label: 'API', value: 'Flask' },
      { label: 'ORCHESTRATION', value: 'Kubernetes' },
      { label: 'PIPELINE', value: 'Jenkins' },
    ],
    features: [
      'Upload, list, download & delete documents',
      'PostgreSQL-backed document metadata',
      'Docker Compose development setup',
      'Kubernetes manifests & Jenkins pipeline',
    ],
    caveat: 'Current build note: authentication and durable file-volume storage still need work; uploaded files use local filesystem storage.',
  },
]
]

export const approachSteps = [
  {
    number: '01',
    icon: Code2,
    title: 'Understand',
    copy: 'Start with the actual problem. Work out what the user needs and what the system must guarantee.',
  },
  {
    number: '02',
    icon: Workflow,
    title: 'Structure',
    copy: 'Shape the API, data model and boundaries before complexity starts spreading everywhere.',
  },
  {
    number: '03',
    icon: Terminal,
    title: 'Implement',
    copy: 'Build in small steps, test behaviour and debug the real cause instead of hiding symptoms.',
  },
  {
    number: '04',
    icon: GitBranch,
    title: 'Improve',
    copy: 'Review what is missing, document trade-offs and make the next iteration more reliable.',
  },
]

export const skills = [
  {
    title: 'Backend engineering',
    sub: 'LOGIC · APIS · SERVICES',
    icon: Braces,
    items: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'Flask', 'REST APIs'],
  },
  {
    title: 'Data & persistence',
    sub: 'MODELLING · QUERIES',
    icon: Database,
    items: ['PostgreSQL', 'MySQL', 'SQLAlchemy', 'JPA / Hibernate'],
  },
  {
    title: 'Frontend development',
    sub: 'INTERFACES · EXPERIENCE',
    icon: Layers3,
    items: ['React', 'JavaScript', 'HTML / CSS'],
  },
  {
    title: 'DevOps & cloud',
    sub: 'CONTAINERS · CI/CD · DELIVERY',
    icon: Workflow,
    items: ['Docker', 'Kubernetes', 'Jenkins', 'CI/CD', 'AWS', 'Git & GitHub'],
  },
]

export const skillNotes = {
  Java: 'Core backend language used with Java 21 in Sentinel API for scheduled monitoring and strong type safety.',
  'Spring Boot': 'Powers Sentinel API’s REST services, scheduled health checks, and Spring Security JWT authentication.',
  Python: 'Go-to language for fast API prototyping, data workflows, and automation across KharchaKlick and CloudVault2.',
  FastAPI: 'Drives KharchaKlick’s typed REST API, connecting receipt OCR workflows, savings analytics, and AI chat.',
  Flask: 'Clean, lightweight backend powering CloudVault2’s document upload, listing, download, and deletion endpoints.',
  'REST APIs': 'Designed thoughtfully across every project with predictable contracts, validation, and clear error responses.',
  PostgreSQL: 'Primary relational database across KharchaKlick, Sentinel API, and CloudVault2 for structured reliability.',
  MySQL: 'Strong foundation in relational schema design, indexing, joins, and transactional query writing.',
  SQLAlchemy: 'ORM and query layer used in KharchaKlick to model transactions, categories, and financial insights cleanly.',
  'JPA / Hibernate': 'Used inside Spring Boot projects to map domain entities, relationships, and repository queries.',
  React: 'Component-driven frontend powering interactive dashboards across KharchaKlick, Sentinel API, and CloudVault2.',
  JavaScript: 'Interactive client logic, async API integration, and smooth state handling across full-stack builds.',
  'HTML / CSS': 'Responsive, accessible layouts with editorial typography, fluid motion, and crisp visual hierarchy.',
  Kubernetes: 'Container orchestration concepts and deployment manifests explored in the CloudVault2 delivery workflow.',
  Jenkins: 'Pipeline automation in CloudVault2 for tests, frontend builds, image publishing, and Kubernetes rollout checks.',
  'CI/CD': 'Building repeatable delivery pipelines that validate changes, package applications, and deploy consistently.',
  'Git & GitHub': 'Clean branch workflows, iterative commits, and public source documentation for every portfolio build.',
  Docker: 'Containerises CloudVault2 with Docker Compose for reproducible local setups and CI/CD image builds.',
  AWS: 'Ongoing cloud fundamentals study alongside Kubernetes and Jenkins deployment pipelines.',
}
