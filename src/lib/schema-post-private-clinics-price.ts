import { POST_PRIVATE_CLINICS_PRICE_PUBLISHED } from '../data/post-private-clinics-price-cs';
import { META } from '../i18n/meta';
import { path } from '../i18n/routes';
import { ids } from './schema';

// Page-specific JSON-LD of the article "Kolik stojí SEO pro soukromou kliniku": WebPage + BlogPosting + FAQPage (5 questions = the visible FAQ, 1:1). BreadcrumbList, Person and WebSite come from the layout.
// No Product / Offer / Service / Review / AggregateRating / HowTo. The publication date is the author's, set by hand: empty = left out of the markup (nothing invented).
export function postPrivateClinicsPriceSchemas(site: URL, C: { faq: { q: string; a: string }[] }) {
  const abs = (p: string) => new URL(p, site).href;
  const url = abs(path('blogPrivateClinicsPrice', 'cs'));
  const m = META.blogPrivateClinicsPrice.cs;
  const id = ids(site);
  const d = POST_PRIVATE_CLINICS_PRICE_PUBLISHED;
  return [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: m.title, description: m.description, inLanguage: 'cs', ...(d ? { dateModified: d } : {}), breadcrumb: { '@id': `${url}#breadcrumb` }, mainEntity: { '@id': `${url}#article` } },
    {
      '@type': 'BlogPosting', '@id': `${url}#article`, headline: m.h1, inLanguage: 'cs', author: { '@id': id.person }, publisher: { '@id': id.person },
      ...(d ? { datePublished: d, dateModified: d } : {}),
      mainEntityOfPage: { '@id': `${url}#webpage` }
    },
    { '@type': 'FAQPage', mainEntity: C.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  ];
}
