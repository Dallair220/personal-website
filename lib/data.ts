export const site = {
  name: 'Paul Hermann',
  role: 'Fullstack-Entwickler · React & Node.js',
  location: 'Köln',
  email: 'dev@paulhermann.me',
  url: 'https://paulhermann.me',
  github: 'https://github.com/Dallair220',
  githubHandle: 'Dallair220',
  linkedin: 'https://www.linkedin.com/in/paulhermann220/',
  linkedinHandle: 'paulhermann220',
  tagline:
    'Ich entwickle produktionsreife Webanwendungen mit React, Next.js und Node.js, von der Datenbank über die Backend-Logik bis zur Oberfläche.',
} as const;

export const links = [
  { name: 'Profil', hash: '#profil' },
  { name: 'Projekt', hash: '#projekt' },
  { name: 'Werdegang', hash: '#werdegang' },
  { name: 'Kompetenzen', hash: '#kompetenzen' },
  { name: 'Kontakt', hash: '#kontakt' },
] as const;

export const profileText = [
  'Fullstack-Entwickler mit Fokus auf moderne React- und Next.js-Frontends sowie Node.js-Backends.',
  'Aktuell arbeite ich in der produktionsnahen B2B-Softwareentwicklung im Enterprise-Umfeld und habe zuvor einen produktiven Online-Marktplatz eigenverantwortlich aufgebaut und über mehrere Jahre betrieben.',
  'Ich kenne beide Seiten: die strukturierte Arbeit im Team und die volle Verantwortung für ein eigenes Produkt.',
] as const;

export const project = {
  title: 'Boostopia',
  subtitle: 'Online-Marktplatz, eigenverantwortlich aufgebaut und betrieben',
  period: '06/2022 bis 07/2024',
  summary:
    'Eine Plattform, die Kunden und Dienstleister zusammenbringt. Als Gründer habe ich sie von der Architektur bis zum laufenden Betrieb verantwortet: Bestellungen, Zahlungen und die internen Betriebsprozesse liefen über eine selbst entwickelte Anwendung.',
  metrics: [
    { value: '584', label: 'bezahlte Bestellungen' },
    { value: '153', label: 'zahlende Kunden' },
    { value: '56 %', label: 'Wiederkaufsrate' },
    { value: '30+', label: 'Monate produktive Zahlungsabwicklung' },
    { value: '198', label: 'Produktions-Deployments' },
    { value: '84', label: 'REST-Endpunkte' },
  ],
  highlights: [
    'Stripe-Zahlungsabwicklung von der Bestellung bis zur Auszahlung',
    'Automatisierte Rechnungs- und PDF-Erstellung',
    'Rollenbasierte Admin- und Operations-Dashboards',
    'Koordination externer Entwickler und Designer',
  ],
  stack: ['React', 'NestJS', 'Node.js', 'TypeScript', 'MongoDB', 'Stripe', 'AWS S3', 'Docker'],
} as const;

export const timeline = [
  {
    title: 'Fullstack-Entwickler',
    org: 'Enterprise-Softwarehaus, IT-Management',
    period: 'seit 05/2024',
    description:
      'Entwicklung produktionsnaher B2B-Webanwendungen mit React, Next.js und Node.js. Umsetzung von REST-Schnittstellen und Monitoring-Funktionen, Arbeit im etablierten Entwicklungsprozess mit Code Reviews und Qualitätssicherung. Ergänzend nutze ich KI-gestützte Entwicklungsworkflows (Claude Code) für Implementierung, Refactoring und Tests.',
  },
  {
    title: 'Gründer und Fullstack-Entwickler',
    org: 'Boostopia, eigenes Produkt',
    period: '06/2022 bis 07/2024',
    description:
      'Aufbau und Betrieb eines produktiven Online-Marktplatzes. Verantwortung für Architektur, Implementierung, Zahlungsabwicklung, Betrieb sowie die Koordination externer Entwickler und Designer.',
  },
  {
    title: 'B.Sc. Wirtschaftsinformatik',
    org: 'TH Köln, University of Applied Sciences',
    period: '',
    description: 'Abschlussnote 1,8 (Top 10 %). Schwerpunkt Software Engineering und Webentwicklung.',
  },
] as const;

export const skillGroups = [
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'MUI', 'Redux', 'Figma Design-to-Code'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'NestJS', 'Express', 'REST APIs', 'Authentifizierung', 'Rollen- und Rechtesysteme'],
  },
  {
    title: 'Datenbanken & Storage',
    skills: ['PostgreSQL', 'MongoDB', 'AWS S3'],
  },
  {
    title: 'Testing & Qualität',
    skills: ['Playwright E2E', 'Unit- und Integrationstests', 'Code Reviews'],
  },
  {
    title: 'Tools & Delivery',
    skills: ['Docker', 'Git', 'CI/CD', 'Heroku', 'Claude Code'],
  },
] as const;
