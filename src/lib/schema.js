import { articles } from './articles.js';

const SITE = 'https://davidwaynebaxter.com';
const AUTHOR = { '@type': 'Person', '@id': SITE + '/#person', name: 'David Wayne Baxter', url: SITE + '/' };

/** BreadcrumbList from [[name, "/path/"], ...], Home first. */
export const crumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })),
});

/** Article / TechArticle node for a page registered in articles.js. */
export function article(path) {
  const a = articles[path];
  if (!a) throw new Error(`No article metadata registered for ${path} in src/lib/articles.js`);
  return {
    '@type': a.type,
    headline: a.headline,
    description: a.description,
    image: SITE + a.image,
    url: SITE + path,
    mainEntityOfPage: SITE + path,
    author: AUTHOR,
    datePublished: a.published,
    dateModified: a.modified,
  };
}

/** Serialised JSON-LD document for <Base schema={...}>. "<" is escaped so the data can never close the script tag. */
export const ldJson = (nodes) => JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');

/** The one Person entity for the site. Home and /about/ embed it; other pages refer to it by @id. Keep jobTitle, the
 *  page titles and the share-card text on the same positioning line ("Engineering Leader"). */
export const person = {
  '@type': 'Person',
  '@id': SITE + '/#person',
  name: 'David Wayne Baxter',
  givenName: 'David',
  additionalName: 'Wayne',
  familyName: 'Baxter',
  alternateName: 'Bax',
  url: SITE + '/',
  mainEntityOfPage: SITE + '/about/',
  disambiguatingDescription: 'Software engineering leader and builder of TechDrift; not the country music artist of the same name.',
  description: 'Engineering leader with 20+ years in software: platform reliability, observability, AI-augmented engineering, and teams that stay together.',
  image: SITE + '/assets/headshot-20260906.jpg?v=20260906',
  jobTitle: 'Engineering Leader',
  knowsAbout: [
    'engineering management',
    'platform engineering',
    'observability',
    'site reliability',
    'AI-augmented engineering',
    'agentic workflows',
    'team retention',
    'developer experience',
    'continuous delivery',
  ],
  address: { '@type': 'PostalAddress', addressLocality: 'Los Angeles', addressRegion: 'CA', addressCountry: 'US' },
  sameAs: [
    'https://www.linkedin.com/in/davidwbaxter',
    'https://github.com/dbxt',
    'https://dev.to/davidwaynebax',
    'https://x.com/davidwaynebax',
    'https://bsky.app/profile/davidwaynebaxter.com',
    'https://www.threads.com/@davidwaynebax',
    'https://www.instagram.com/davidwaynebax/',
    'https://www.tiktok.com/@davidwaynebax',
    'https://about.me/dbaxter',
  ],
};
