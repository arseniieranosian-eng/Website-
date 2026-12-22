import { META } from '../i18n/meta';
import { path } from '../i18n/routes';
import { ids } from './schema';
import { PUBLICATIONS_PUBLISHED, type Publication } from '../data/page-publications-cs';

// JSON-LD of /odborne-publikace/: CollectionPage with an ItemList of the three external articles (name and url exactly as in the visible cards).
// BreadcrumbList, Person, WebSite come from the layout. No Article/review/rating markup for pages we do not own.
export function pagePublicationsSchemas(site: URL, items: Publication[], opts: { modified: string }) {
  const url = new URL(path('publications', 'cs'), site).href;
  const m = META.publications.cs;
  const id = ids(site);
  return [
    { '@type': ['WebPage', 'CollectionPage'], '@id': `${url}#webpage`, url, name: m.h1, description: m.description, inLanguage: 'cs', datePublished: PUBLICATIONS_PUBLISHED, dateModified: opts.modified, author: { '@id': id.person }, isPartOf: { '@id': id.website }, mainEntity: { '@id': `${url}#list` } },
    { '@type': 'ItemList', '@id': `${url}#list`, name: 'Články a výzkumy', numberOfItems: items.length, itemListOrder: 'https://schema.org/ItemListOrderDescending', itemListElement: items.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: p.url })) }
  ];
}
