import type { IconName } from './icons';

export type Locale = 'es' | 'en';
/** [es, en] */
export type Pair = readonly [string, string];

export const site = {
  name: 'Augusto Contreras Braillard',
  initials: 'ACB',
  title: 'Full Stack Developer & AI Enthusiast',
  description:
    'Full Stack Developer & AI Enthusiast en Buenos Aires. Aplicaciones web, herramientas para agentes de IA y consultoría SAP Business One.',
  url: 'https://acbportfolio.vercel.app',
  email: 'aucontrerasb@gmail.com',
  location: 'Buenos Aires, Argentina',
  github: 'https://github.com/AUCB21',
  githubUser: 'AUCB21',
  linkedin: 'https://www.linkedin.com/in/augusto-contreras-braillard-654092231/',
  cv: { es: '/CV_ACB_Espa%C3%B1ol.pdf', en: '/CV_ACB_English.pdf' },
  /** Path under /public (e.g. '/avatar.jpg'). While undefined, About shows an initials tile. */
  avatar: undefined as string | undefined,
} as const;

export const PAGES = [
  { key: 'home', href: '/', icon: 'home' },
  { key: 'projects', href: '/projects', icon: 'folder' },
  { key: 'about', href: '/about', icon: 'user' },
  { key: 'contact', href: '/contact', icon: 'mail' },
] as const satisfies readonly { key: string; href: string; icon: IconName }[];

const es = {
  nav: { home: 'Inicio', projects: 'Proyectos', about: 'Sobre mí', contact: 'Contacto' },
  cv: 'Descargar CV', themeLabel: 'Cambiar tema', langLabel: 'Cambiar idioma', menuLabel: 'Menú', navLabel: 'Principal',
  heroStrong: 'Full Stack Developer & AI Enthusiast en Buenos Aires.',
  heroRest: ' Construyo aplicaciones web y herramientas para agentes de IA, y trabajo como consultor técnico SAP Business One. Busco un rol de desarrollador Full Stack, proyectos independientes y consultoría SAP B1.',
  heroCta1: 'Ver proyectos', heroCta2: 'Contactame',
  featTitle: 'Proyectos destacados', featDesc: 'De plataformas web completas a herramientas para agentes de IA.', featAll: 'Ver todos los proyectos',
  stackTitle: 'Stack', stackDesc: 'Tecnologías que uso en mi trabajo y en mis proyectos.',
  ctaTitle: '¿Trabajamos juntos?', ctaDesc: 'Estoy disponible para un rol de desarrollador Full Stack, proyectos independientes y consultoría SAP B1.', ctaBtn: 'Contactame',
  projTitle: 'Proyectos', projDesc: 'Aplicaciones web, herramientas para agentes de IA y utilidades OSINT.', projList: 'Lista de proyectos',
  cats: { all: 'Todos', ai: 'IA y agentes', web: 'Aplicaciones web', osint: 'OSINT' },
  updated: 'Actualizado', private: 'Repo privado', shotOf: 'Captura de',
  winClose: 'Cerrar vista ampliada', winMin: 'Minimizar vista previa', winRestore: 'Restaurar vista previa', winExpand: 'Ampliar vista previa',
  aboutTitle: 'Sobre mí', aboutDesc: 'Desarrollador full stack, consultor SAP Business One y estudiante de Ingeniería en Sistemas.',
  storyTitle: 'Mi recorrido',
  story1: 'Hoy trabajo como consultor técnico de SAP Business One en Visual Knowledge, escribiendo SQL sobre SAP HANA. Antes estuve en Madero Harbour como soporte IT, SysAdmin junior y desarrollador.',
  story2: 'En paralelo construyo aplicaciones web full stack y herramientas para agentes de IA, desde plataformas con Next.js y Supabase hasta un harness para modelos open source pequeños. Estudio Ingeniería en Sistemas de Información en la UTN-FRBA.',
  expTitle: 'Experiencia', expDesc: 'Trabajo y formación.',
  contactTitle: 'Contacto', contactDesc: '¿Tenés una propuesta o una consulta? Escribime y te respondo por mail.',
  talkTitle: 'Hablemos', talkDesc: 'Podés usar el formulario o cualquiera de estos canales.',
  copy: 'Copiar', copied: 'Copiado', sendMail: 'Enviar mail', viewProfile: 'Ver perfil', viewRepos: 'Ver repositorios', location: 'Ubicación',
  formTitle: 'Enviame un mensaje', formDesc: 'Completá el formulario y te respondo por mail.',
  formHint: 'Se abrirá tu cliente de correo con el mensaje listo para enviar.',
  fName: 'Nombre', fEmail: 'Email', fCompany: 'Empresa (opcional)', fMessage: 'Mensaje',
  phName: 'Tu nombre', phEmail: 'tu@email.com', phCompany: 'Nombre de la empresa', phMessage: 'Contame sobre el rol o el proyecto',
  submit: 'Enviar mensaje', mailSubject: 'Contacto desde el portfolio', mailCompany: 'Empresa',
  eName: 'Ingresá al menos 2 caracteres.', eEmail: 'Ingresá un email válido.', eMessage: 'Escribí al menos 10 caracteres.',
  fNav: 'Navegación', fCv: 'Currículum', fConnect: 'Conectar', cvEs: 'CV en español', cvEn: 'CV in English', tagline: 'Full Stack Developer & AI Enthusiast.',
};

const en: typeof es = {
  nav: { home: 'Home', projects: 'Projects', about: 'About', contact: 'Contact' },
  cv: 'Download CV', themeLabel: 'Toggle theme', langLabel: 'Change language', menuLabel: 'Menu', navLabel: 'Main',
  heroStrong: 'Full Stack Developer & AI Enthusiast in Buenos Aires.',
  heroRest: ' I build web apps and tools for AI agents, and work as an SAP Business One technical consultant. Open to Full Stack Developer roles, freelance projects and SAP B1 consulting.',
  heroCta1: 'View projects', heroCta2: 'Get in touch',
  featTitle: 'Featured projects', featDesc: 'From full web platforms to tooling for AI agents.', featAll: 'View all projects',
  stackTitle: 'Stack', stackDesc: 'Technologies I use at work and in my projects.',
  ctaTitle: "Let's work together", ctaDesc: "I'm available for Full Stack Developer roles, freelance projects and SAP B1 consulting.", ctaBtn: 'Get in touch',
  projTitle: 'Projects', projDesc: 'Web apps, tooling for AI agents and OSINT utilities.', projList: 'Project list',
  cats: { all: 'All', ai: 'AI and agents', web: 'Web apps', osint: 'OSINT' },
  updated: 'Updated', private: 'Private repo', shotOf: 'Screenshot of',
  winClose: 'Close expanded view', winMin: 'Minimize preview', winRestore: 'Restore preview', winExpand: 'Expand preview',
  aboutTitle: 'About me', aboutDesc: 'Full stack developer, SAP Business One consultant and Information Systems Engineering student.',
  storyTitle: 'My path',
  story1: 'I currently work as an SAP Business One technical consultant at Visual Knowledge, writing SQL on SAP HANA. Before that I was at Madero Harbour doing IT support, junior sysadmin work and development.',
  story2: 'On the side I build full stack web apps and tools for AI agents, from Next.js and Supabase platforms to a harness for small open source models. I study Information Systems Engineering at UTN-FRBA.',
  expTitle: 'Experience', expDesc: 'Work and education.',
  contactTitle: 'Contact', contactDesc: "Have an offer or a question? Write to me and I'll reply by email.",
  talkTitle: "Let's talk", talkDesc: 'Use the form or any of these channels.',
  copy: 'Copy', copied: 'Copied', sendMail: 'Send email', viewProfile: 'View profile', viewRepos: 'View repositories', location: 'Location',
  formTitle: 'Send me a message', formDesc: "Fill in the form and I'll reply by email.",
  formHint: 'Your email client will open with the message ready to send.',
  fName: 'Name', fEmail: 'Email', fCompany: 'Company (optional)', fMessage: 'Message',
  phName: 'Your name', phEmail: 'you@email.com', phCompany: 'Company name', phMessage: 'Tell me about the role or project',
  submit: 'Send message', mailSubject: 'Contact from portfolio', mailCompany: 'Company',
  eName: 'Enter at least 2 characters.', eEmail: 'Enter a valid email.', eMessage: 'Write at least 10 characters.',
  fNav: 'Navigation', fCv: 'Résumé', fConnect: 'Connect', cvEs: 'CV en español', cvEn: 'CV in English', tagline: 'Full Stack Developer & AI Enthusiast.',
};

export const T = { es, en };
export type Dict = typeof es;

export type Category = 'ai' | 'web' | 'osint';
export const CATEGORIES = ['all', 'ai', 'web', 'osint'] as const;

export type Project = {
  title: string;
  titleEn?: string;
  cat: Category;
  icon: IconName;
  private?: boolean;
  /** GitHub repo names (lowercase) whose latest push drives the "updated" line */
  repos: readonly string[];
  stack: readonly string[];
  links: readonly (readonly [label: string, href: string])[];
  /** Screenshot (path under /public) shown in a browser-window frame labelled with url */
  shot?: { src: string; w: number; h: number; url: string };
  desc: Pair;
};

const GH = site.github + '/';

export const projects: readonly Project[] = [
  { title: 'Comunidad Penalista', cat: 'web', icon: 'scale', private: true, repos: [], stack: ['Next.js 16', 'Supabase', 'Playwright'], links: [['Demo', 'https://comunidad-penalista.vercel.app']], shot: { src: '/shots/penalista.png', w: 1440, h: 1080, url: 'comunidad-penalista.vercel.app' },
    desc: ['Centro de encuentro para estudiantes de derecho penal en Argentina: material de estudio y de práctica, jurisprudencia, gestión de usuarios y una mini red social. Incluye visor de PDF y QA automatizado con Playwright.',
      'A meeting point for criminal law students in Argentina: study and practice material, case law, user management and a small social network. Includes a PDF viewer and automated QA with Playwright.'] },
  { title: 'Rienda', cat: 'ai', icon: 'bot', repos: ['rienda'], stack: ['Python', 'llama.cpp', 'SearXNG'], links: [['GitHub', GH + 'Rienda']],
    desc: ['Harness completo para agentes de código e investigación. Combina un feedback loop que verifica y corrige cada paso, herramientas propias para modelos open source pequeños y soporte para proveedores externos. Corre con llama.cpp, un servidor en la LAN o APIs como Gemini.',
      'A complete harness for coding and research agents. It combines a feedback loop that checks and corrects every step, custom tooling built for small open source models and support for external providers. Runs on llama.cpp, a LAN server or APIs such as Gemini.'] },
  { title: 'CC-Tracker', cat: 'ai', icon: 'chart', repos: ['cc-tracker'], stack: ['Next.js 16', 'Supabase', 'TypeScript'], links: [['GitHub', GH + 'CC-Tracker']], shot: { src: '/shots/cctracker-overview.png', w: 1440, h: 900, url: 'github.com/AUCB21/CC-Tracker' },
    desc: ['Middleware local para Claude Code. Registra sesiones, planes, tareas, prompts, uso de herramientas y costo, con un dashboard de analítica completo.',
      'Local middleware for Claude Code. Tracks sessions, plans, tasks, prompts, tool usage and cost, with a full analytics dashboard.'] },
  { title: 'tu-canchitapp', cat: 'web', icon: 'calendar', repos: ['tu-canchitapp'], stack: ['Next.js 16', 'Drizzle', 'Supabase'], links: [['Demo', 'https://tu-canchitapp.vercel.app'], ['GitHub', GH + 'tu-canchitapp']], shot: { src: '/shots/canchitapp.png', w: 1440, h: 1080, url: 'tu-canchitapp.vercel.app' },
    desc: ['Panel de administración para complejos deportivos: reservas, turnos fijos, clientes, pagos y configuración de canchas.',
      'Admin dashboard for sports complexes: bookings, recurring slots, clients, payments and field setup.'] },
  { title: 'agent-usage', cat: 'ai', icon: 'gauge', repos: ['cc-mods'], stack: ['Claude Code', 'Plugin', 'MIT'], links: [['GitHub', GH + 'cc-mods']], shot: { src: '/shots/agent-usage.png', w: 478, h: 658, url: 'github.com/AUCB21/cc-mods' },
    desc: ['Plugin de Claude Code con panel por sesión: tokens, cache hit, mezcla de modelos, límites del plan con horario de reset, llenado de contexto, burn rate y predicción de agotamiento. También sigue a los subagentes.',
      'Claude Code plugin with a per-session pane: tokens, cache hit rate, model mix, plan limits with reset times, context fill, burn rate and run-out prediction. Subagents are tracked too.'] },
  { title: 'EPS Chat App', cat: 'web', icon: 'message', repos: ['chatapp'], stack: ['Next.js', 'TypeScript', 'Supabase'], links: [['Demo', 'https://epschatapp.vercel.app'], ['GitHub', GH + 'chatapp']], shot: { src: '/shots/epschat.png', w: 1440, h: 1080, url: 'epschatapp.vercel.app' },
    desc: ['Plataforma de mensajería con autenticación, canales y sincronización en vivo.',
      'Messaging platform with authentication, channels and live sync.'] },
  { title: 'Herramientas OSINT', titleEn: 'OSINT tools', cat: 'osint', icon: 'search', repos: ['crwrl', 'gitpeek', 'gitdorker'], stack: ['Python', 'JavaScript'], links: [['crWRL', GH + 'crWRL'], ['GitPeek', 'https://aucbgitpeek.vercel.app'], ['gitdorker', GH + 'gitdorker']], shot: { src: '/shots/gitpeek.png', w: 1440, h: 1080, url: 'aucbgitpeek.vercel.app' },
    desc: ['crWRL: crawler parametrizable que exporta a JSON, TXT, PostgreSQL o SQLite. GitPeek: explora perfiles y repositorios de GitHub. gitdorker: búsquedas avanzadas en GitHub con dorks.',
      'crWRL: configurable crawler that exports to JSON, TXT, PostgreSQL or SQLite. GitPeek: explores GitHub profiles and repositories. gitdorker: advanced GitHub searches using dorks.'] },
];

export const experience = [
  { icon: 'briefcase', period: ['Desde 2024', 'Since 2024'], role: ['Consultor Técnico SAP Business One', 'SAP Business One Technical Consultant'], org: 'Visual Knowledge S.A.' },
  { icon: 'briefcase', period: ['2023 a 2024', '2023 to 2024'], role: ['IT Support, SysAdmin Jr y Developer', 'IT Support, Jr SysAdmin and Developer'], org: 'Madero Harbour S.A.' },
  { icon: 'grad', period: ['Desde 2022', 'Since 2022'], role: ['Ingeniería en Sistemas de Información', 'Information Systems Engineering'], org: 'UTN-FRBA' },
] as const satisfies readonly { icon: IconName; period: Pair; role: Pair; org: string }[];

export const skills = [
  { label: ['Lenguajes', 'Languages'], items: ['TypeScript', 'Python', 'SQL'], icon: 'code' },
  { label: ['Frontend', 'Frontend'], items: ['React', 'Next.js', 'Tailwind CSS'], icon: 'monitor' },
  { label: ['Backend', 'Backend'], items: ['Django REST', 'Node.js', 'Supabase'], icon: 'server' },
  { label: ['Datos', 'Data'], items: ['SAP HANA', 'PostgreSQL', 'MySQL'], icon: 'database' },
  { label: ['IA', 'AI'], items: ['llama.cpp', 'Ollama', 'Claude Code'], icon: 'cpu' },
  { label: ['DevOps', 'DevOps'], items: ['Docker', 'Git', 'Linux', 'Vercel'], icon: 'branch' },
] as const satisfies readonly { label: Pair; items: readonly string[]; icon: IconName }[];
