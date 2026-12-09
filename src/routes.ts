import { PERSONAL_INFO, PROJECTS, SOCIAL_LINKS } from './constants';

export type RouteMeta = {
  path: string;
  title: string;
  shareTitle?: string;
  description: string;
  file: string | null;
  noindex?: boolean;
  jsonLd?: Record<string, unknown>;
};

const ORIGIN = 'https://armankhan.com.np';
const PERSON_ID = `${ORIGIN}/#person`;
const WEBSITE_ID = `${ORIGIN}/#website`;

const PERSON = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: PERSONAL_INFO.name,
  url: `${ORIGIN}/`,
  image: `${ORIGIN}/profile.webp`,
  email: `mailto:${PERSONAL_INFO.email}`,
  jobTitle: 'Full-Stack Web Developer',
  description:
    'Full-stack web developer in Kathmandu, Nepal, building web applications with React, Next.js, Node.js and PostgreSQL.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kathmandu',
    addressCountry: 'NP',
  },
  homeLocation: { '@type': 'Place', name: PERSONAL_INFO.hometown },
  affiliation: { '@type': 'CollegeOrUniversity', name: PERSONAL_INFO.institution },
  knowsAbout: [
    'Full-stack web development',
    'React',
    'Next.js',
    'TypeScript',
    'Node.js',
    'Express',
    'PostgreSQL',
    'Prisma',
    'Django REST Framework',
    'Tailwind CSS',
  ],
  sameAs: SOCIAL_LINKS.map((s) => s.url),
};

const WEBSITE = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'Arman Khan',
  url: `${ORIGIN}/`,
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
};

const graph = (...nodes: Record<string, unknown>[]) => ({
  '@context': 'https://schema.org',
  '@graph': nodes,
});

const breadcrumb = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: `${ORIGIN}${item.path}`,
  })),
});

const webPage = (type: string, path: string, name: string, description: string) => ({
  '@type': type,
  '@id': `${ORIGIN}${path}#webpage`,
  url: `${ORIGIN}${path}`,
  name,
  description,
  isPartOf: { '@id': WEBSITE_ID },
  about: { '@id': PERSON_ID },
  // Google requires ProfilePage to name the person it is about.
  ...(type === 'ProfilePage' || type === 'AboutPage' ? { mainEntity: { '@id': PERSON_ID } } : {}),
  inLanguage: 'en',
});

const HOME_TITLE = 'Arman Khan — Full-Stack Web Developer in Kathmandu, Nepal';
const SITE_DESCRIPTION =
  'Arman Khan is a full-stack web developer in Kathmandu, Nepal, building React, Next.js, Node.js and PostgreSQL apps. Open to internships and junior roles.';

const ABOUT_TITLE = 'About Arman Khan — Full-Stack Developer from Nepal';
const ABOUT_DESCRIPTION =
  'Arman Khan is a BIT student at Texas College of Management and IT, from Damak, Jhapa, building full-stack web apps with React, Node.js and PostgreSQL.';

const PROJECTS_TITLE = 'Projects — React, Next.js & Node.js Apps | Arman Khan';
const PROJECTS_DESCRIPTION =
  'Live projects by Arman Khan: full-stack apps, a client online store and API builds made with React, Next.js, Node.js, Django and PostgreSQL.';

const CONTACT_TITLE = 'Contact Arman Khan — Web Developer in Kathmandu';
const CONTACT_DESCRIPTION =
  'Contact Arman Khan, a full-stack web developer in Kathmandu, Nepal, about internships, junior developer roles, freelance websites or collaborations.';

const PAGE_ROUTES: RouteMeta[] = [
  {
    path: '/',
    title: HOME_TITLE,
    shareTitle: 'Arman Khan — Full-Stack Web Developer | React, Next.js, Node.js, PostgreSQL',
    description: SITE_DESCRIPTION,
    file: 'index.html',
    jsonLd: graph(WEBSITE, PERSON, webPage('ProfilePage', '/', HOME_TITLE, SITE_DESCRIPTION)),
  },
  {
    path: '/about',
    title: ABOUT_TITLE,
    shareTitle: 'Arman Khan — full-stack developer and IT student in Kathmandu',
    description: ABOUT_DESCRIPTION,
    file: 'about.html',
    jsonLd: graph(
      PERSON,
      webPage('AboutPage', '/about', ABOUT_TITLE, ABOUT_DESCRIPTION),
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ])
    ),
  },
  {
    path: '/projects',
    title: PROJECTS_TITLE,
    shareTitle: 'Projects by Arman Khan — full-stack apps, client websites and API builds',
    description: PROJECTS_DESCRIPTION,
    file: 'projects.html',
    jsonLd: graph(
      {
        ...webPage('CollectionPage', '/projects', PROJECTS_TITLE, PROJECTS_DESCRIPTION),
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: PROJECTS.filter((p) => p.slug).map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: p.title,
            url: `${ORIGIN}/projects/${p.slug}`,
          })),
        },
      },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Projects', path: '/projects' },
      ])
    ),
  },
  {
    path: '/contact',
    title: CONTACT_TITLE,
    shareTitle: 'Contact Arman Khan — open to internships and junior developer roles',
    description: CONTACT_DESCRIPTION,
    file: 'contact.html',
    jsonLd: graph(
      PERSON,
      webPage('ContactPage', '/contact', CONTACT_TITLE, CONTACT_DESCRIPTION),
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ])
    ),
  },
  {
    path: '/404',
    title: 'Page Not Found | Arman Khan',
    description: 'That page does not exist. Head back to the homepage to keep browsing.',
    file: '404.html',
    noindex: true,
  },
];

const APPLICATION_CATEGORY: Record<string, string> = {
  'full-stack': 'WebApplication',
  API: 'WebApplication',
  tooling: 'DeveloperApplication',
};

// Search titles say what each project is, not just its name. Kept under 60 characters with the suffix.
const PROJECT_SEARCH_TITLES: Record<string, string> = {
  trilearn: 'TriLearn — College Management System',
  'sajilo-bus-ticketing': 'Sajilo — Bus Booking with Django & eSewa',
  kiteen: 'Kiteen Nepal — Next.js Online Store',
  'weather-intelligence-platform': 'Weather Intelligence Platform (React)',
  'movie-rating-discovery-app': 'Movie Rating & Discovery App (React, TMDB)',
  'typing-test': 'Typing Test — WPM & Accuracy Tracker',
  'nepal-patra': 'Nepal Patra — Nepali News Reader App',
  'expense-tracker': 'Expense Tracker with Budgets in NPR',
  articlehub: 'ArticleHub — Flask Blog Platform',
  'taskflow-kanban-manager': 'TaskFlow — Drag-and-Drop Kanban Board',
  portfolio: 'Portfolio Site Built with React & Vite',
};

export const PROJECT_ROUTES: RouteMeta[] = PROJECTS.filter((p) => p.slug).map((p) => ({
  path: `/projects/${p.slug}`,
  title: `${PROJECT_SEARCH_TITLES[p.slug!] ?? p.title} | Arman Khan`,
  shareTitle: `${p.title} — ${p.type} project by Arman Khan`,
  description: p.description,
  file: `projects/${p.slug}.html`,
  jsonLd: graph(
    {
      '@type': 'SoftwareApplication',
      name: p.title,
      description: p.longDescription,
      url: `${ORIGIN}/projects/${p.slug}`,
      applicationCategory: APPLICATION_CATEGORY[p.type] ?? 'WebApplication',
      operatingSystem: 'Web',
      keywords: p.tags.map((t) => t.label).join(', '),
      author: { '@type': 'Person', '@id': PERSON_ID, name: PERSONAL_INFO.name, url: `${ORIGIN}/` },
      ...(p.liveUrl ? { sameAs: p.liveUrl } : {}),
      ...(p.githubUrl ? { codeRepository: p.githubUrl } : {}),
    },
    breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects' },
      { name: p.title, path: `/projects/${p.slug}` },
    ])
  ),
}));

export const ROUTES: RouteMeta[] = [...PAGE_ROUTES, ...PROJECT_ROUTES];

const BY_PATH = new Map(ROUTES.map((r) => [r.path, r]));

export const routeMeta = (path: string): Required<Pick<RouteMeta, 'title' | 'shareTitle' | 'description'>> => {
  const match = BY_PATH.get(path);
  if (!match) throw new Error(`No route metadata registered for "${path}"`);
  return {
    title: match.title,
    shareTitle: match.shareTitle ?? match.title,
    description: match.description,
  };
};

export const SITE_ORIGIN = ORIGIN;
