export const site = {
  name: 'Paul Hermann',
  role: 'Fullstack-Entwickler · React & Node.js',
  location: 'Köln',
  workMode: 'Remote, vereinzelt vor Ort',
  email: 'dev@paulhermann.me',
  url: 'https://paulhermann.me',
  github: 'https://github.com/Dallair220',
  githubHandle: 'Dallair220',
  linkedin: 'https://www.linkedin.com/in/paulhermann220/',
  linkedinHandle: 'paulhermann220',
  tagline:
    'Ich entwickle Webanwendungen mit React, Next.js und Node.js und verantworte Features komplett, von der Oberfläche über API und Rechtekonzept bis zu Tests und Release.',
} as const;

export const links = [
  { name: 'Profil', hash: '#profil' },
  { name: 'Projekt', hash: '#projekt' },
  { name: 'Werdegang', hash: '#werdegang' },
  { name: 'Kompetenzen', hash: '#kompetenzen' },
  { name: 'Kontakt', hash: '#kontakt' },
] as const;

export const profileText = [
  'Fullstack-Entwickler für React/Next.js und Node.js. Ich steige schnell in bestehende Codebasen ein und verantworte Features komplett: Oberfläche, API, Rechte, Tests und Release.',
  'Aktuell habe ich in einem Enterprise-Softwarehaus die technische Verantwortung für die Integration eines neuen Produktmoduls und arbeite dabei täglich agentisch mit Claude Code.',
  'Für meinen eigenen Online-Marktplatz habe ich eine fremde Codebasis übernommen und in zwei Monaten live gebracht. Seitdem laufen darüber Bestellungen, Stripe-Zahlungen und automatisierte Auszahlungen an Dienstleister.',
  'Als Gründer kenne ich auch die Auftraggeberseite: Ich habe selbst ein externes Entwicklerteam beauftragt, Meilensteine definiert und abgenommen.',
] as const;

export const focusAreas = [
  'Feature-Entwicklung in bestehenden React/Node-Apps',
  'Agentische KI-Entwicklung',
  'LLM-Integration',
  'Payment- und API-Integrationen',
  'Rollen- und Rechtekonzepte',
  'Admin-Dashboards',
] as const;

export const project = {
  title: 'Boostopia',
  subtitle: 'Zweiseitiger Online-Marktplatz, eigenes Unternehmen',
  period: 'seit 06/2022',
  summary:
    'Kunden bestellen und bezahlen online, Dienstleister übernehmen Aufträge und erhalten automatisierte Auszahlungen, ein Admin-Bereich steuert den Betrieb. Als Gründer habe ich die Plattform zuerst mit einem externen Team entwickeln lassen, dann die Codebasis selbst übernommen und live gebracht. Seit 12/2023 läuft sie produktiv, 2026 habe ich sie im laufenden Betrieb komplett modernisiert.',
  metrics: [
    { value: '1.600+', label: 'bezahlte Bestellungen' },
    { value: '650+', label: 'zahlende Kunden' },
    { value: '2 Monate', label: 'von übernommener Codebasis zum Go-Live' },
    { value: '3 Jahre', label: 'im Produktivbetrieb' },
    { value: '140+', label: 'Releases in Produktion' },
    { value: '~200', label: 'automatisierte Testfälle' },
  ],
  highlights: [
    'Fremde Codebasis übernommen und in rund zwei Monaten zum Go-Live gebracht',
    'Bestellprozess mit eigener Preislogik, Stripe-Checkout und mehrstufigem Statusablauf',
    'Automatisierte Auszahlungen an Dienstleister mit signierter Freigabe',
    'Admin-Bereich, PDF-Rechnungen, OAuth-Login und Analytics-Dashboard',
    'Stack-Upgrade im laufenden Betrieb: NestJS 11, Node.js 24, Vite statt Create React App',
    'Steuerung externer Entwickler und eines Designers bis zur Übernahme der Entwicklung',
  ],
  stack: [
    'React',
    'TypeScript',
    'NestJS',
    'Node.js',
    'MongoDB',
    'Stripe',
    'AWS S3',
    'Heroku',
    'Vite',
    'GitHub Actions',
  ],
} as const;

type TimelineEntry = {
  title: string;
  org: string;
  period: string;
  description: string;
  points?: readonly string[];
};

export const timeline: readonly TimelineEntry[] = [
  {
    title: 'Fullstack-Entwickler',
    org: 'Enterprise-Softwarehaus, B2B-Software für IT-Management',
    period: 'seit 05/2024',
    description:
      'Enterprise-Software, mit der IT-Abteilungen Geräte, Software und Konfigurationen zentral verwalten. Ich arbeite an Webanwendung, Node.js-Backend und Auslieferung, im Scrum-Team mit Product Owner und Design.',
    points: [
      'Seit 03/2026 technische Verantwortung für die Integration eines neuen Moduls: Planung, Architekturentscheidungen mit PoCs, Oberfläche als eigene npm-Bibliothek',
      'Rollenbasiertes Rechtekonzept und E2E-Tests mit Playwright für das gesamte Modul',
      'UI-Redesign nach Figma-Prototyp in Abstimmung mit Design und Product Owner',
      'Auslieferung des Node.js-Backends als Windows- und Linux-Paket, sicher per Default',
      'Migration von JavaScript auf TypeScript, Next.js/React-Upgrade und Sicherheitshärtung der REST-API',
      'Täglich agentische Entwicklung mit Claude Code, inklusive Review von KI-generiertem Code',
    ],
  },
  {
    title: 'Gründer und Fullstack-Entwickler',
    org: 'Boostopia, eigenes Unternehmen',
    period: 'seit 06/2022',
    description:
      'Online-Marktplatz von der Idee bis zum laufenden Betrieb: zuerst als Product Owner mit externem Team, ab 11/2023 als Hauptentwickler, seit 2026 als alleiniger Entwickler mit KI-gestütztem Workflow.',
  },
  {
    title: 'Autonomer LLM-Agent mit Browser-Automatisierung',
    org: 'Eigenes Projekt',
    period: 'seit 08/2026',
    description:
      'Der Agent liest Webseiten per Playwright aus, entscheidet per LLM mit festem JSON-Schema und handelt im Browser. Regelbasierter Fallback bei LLM-Ausfall, automatisches Zurücksetzen auf die letzte funktionierende Version und Docker-Isolation mit Netzwerk-Allowlist auf eigenem Linux-Server.',
  },
  {
    title: 'B.Sc. Wirtschaftsinformatik',
    org: 'TH Köln, University of Applied Sciences',
    period: '',
    description: 'Abschlussnote 1,8 (Top 10%). Schwerpunkt Software Engineering und Webentwicklung.',
  },
];

export const skillGroups = [
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'MUI', 'Redux', 'Tailwind CSS', 'Vite', 'Figma Design-to-Code'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'NestJS', 'Express', 'REST APIs', 'OpenAPI', 'zod', 'JWT', 'RBAC'],
  },
  {
    title: 'Daten & Cloud',
    skills: ['MongoDB / Mongoose', 'SQL (SQLite, SQL Server)', 'AWS S3', 'Heroku', 'Docker', 'Linux-Server'],
  },
  {
    title: 'Payment & APIs',
    skills: ['Stripe', 'Webhooks', 'Wise API (Auszahlungen)', 'OAuth (Google, Discord)'],
  },
  {
    title: 'Qualität & Delivery',
    skills: ['Playwright E2E', 'Jest', 'Vitest', 'CI/CD (TeamCity, GitHub Actions)', 'Code Reviews', 'Git'],
  },
  {
    title: 'KI-Entwicklung',
    skills: [
      'Claude Code (agentisch)',
      'MCP (Jira, Figma, Playwright)',
      'Subagenten',
      'Parallele Worktrees',
      'Codex',
      'LLM-Integration',
    ],
  },
] as const;
