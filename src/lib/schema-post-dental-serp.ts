import { POST_DENTAL_SERP_PUBLISHED } from '../data/post-dental-serp-cs';
import { META } from '../i18n/meta';
import { path } from '../i18n/routes';
import { ids } from './schema';

// Page-specific JSON-LD of the linkable asset "Stomatologie v Praze: datový audit" (brief of 20.12.2026): WebPage + Article (author = the Person of the global graph, datePublished, description).
// BreadcrumbList and the global graph (Person, WebSite) come from the layout. No FAQPage (the page has no FAQ), no Dataset, no HowTo, no Review, no Quotation, no LocalBusiness / Dentist, no Product / Offer.
export function postDentalSerpSchemas(site: URL, C: { cover: { src: string } }, opts: { modified: string }) {
  const abs = (p: string) => new URL(p, site).href;
  const url = abs(path('postDentalSerp', 'cs'));
  const m = META.postDentalSerp.cs;
  const id = ids(site);
  return [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: m.title.replace(/ \| Eranosian$/, ''), description: m.description, inLanguage: 'cs-CZ', isPartOf: { '@id': id.website }, dateModified: opts.modified, breadcrumb: { '@id': `${url}#breadcrumb` }, mainEntity: { '@id': `${url}#article` } },
    { '@type': 'Article', '@id': `${url}#article`, headline: m.name, description: m.description, inLanguage: 'cs-CZ', author: { '@id': id.person }, publisher: { '@id': id.person }, datePublished: POST_DENTAL_SERP_PUBLISHED, dateModified: opts.modified, mainEntityOfPage: { '@id': `${url}#webpage` }, image: abs(C.cover.src) },
  ];
}
