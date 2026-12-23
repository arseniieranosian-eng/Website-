import { POST_PRIVATE_CLINICS_SERP_PUBLISHED, POST_PRIVATE_CLINICS_SERP_UPDATED } from '../data/post-private-clinics-serp-cs';
import type { POST_PRIVATE_CLINICS_SERP_CS } from '../data/post-private-clinics-serp-cs';
import { META } from '../i18n/meta';
import { path } from '../i18n/routes';
import { ids } from './schema';

// Page-specific JSON-LD of the research article "Soukromá klinika Praha: Google a Seznam": WebPage + BlogPosting + FAQPage (6 questions = the visible FAQ, 1:1).
// BreadcrumbList, Person and WebSite come from the layout. No Dataset / Review / AggregateRating. The dates are the author's, set by hand: empty = left out of the markup (nothing invented).
export function postPrivateClinicsSerpSchemas(site: URL, C: typeof POST_PRIVATE_CLINICS_SERP_CS) {
  const abs = (p: string) => new URL(p, site).href;
  const url = abs(path('blogPrivateClinicsSerp', 'cs'));
  const m = META.blogPrivateClinicsSerp.cs;
  const id = ids(site);
  const modified = POST_PRIVATE_CLINICS_SERP_UPDATED || POST_PRIVATE_CLINICS_SERP_PUBLISHED;
  return [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: m.title, description: m.description, inLanguage: 'cs', ...(modified ? { dateModified: modified } : {}), breadcrumb: { '@id': `${url}#breadcrumb` }, mainEntity: { '@id': `${url}#article` } },
    {
      '@type': 'BlogPosting', '@id': `${url}#article`, headline: m.h1, inLanguage: 'cs', author: { '@id': id.person }, publisher: { '@id': id.person },
      ...(POST_PRIVATE_CLINICS_SERP_PUBLISHED ? { datePublished: POST_PRIVATE_CLINICS_SERP_PUBLISHED } : {}),
      ...(modified ? { dateModified: modified } : {}),
      mainEntityOfPage: { '@id': `${url}#webpage` }, image: abs(C.cover.src)
    },
    { '@type': 'FAQPage', mainEntity: C.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  ];
}
