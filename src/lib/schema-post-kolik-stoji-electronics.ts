import { POST_KOLIK_STOJI_ELECTRONICS_PUBLISHED } from '../data/post-kolik-stoji-electronics-cs';
import type { POST_KOLIK_STOJI_ELECTRONICS_CS } from '../data/post-kolik-stoji-electronics-cs';
import { META } from '../i18n/meta';
import { path } from '../i18n/routes';
import { ids } from './schema';

// Page-specific JSON-LD of the blog article "Kolik stojí SEO pro obchod s elektronikou": WebPage + BlogPosting + FAQPage (the text = the visible text); BreadcrumbList and the global graph (Person) come from the layout.
// FORBIDDEN here: Product, Offer, Service, AggregateRating, Review, HowTo, VideoObject, Quotation and any price in the markup. No reviewer. There is no "Aktualizováno": dateModified = the publication date.
export function postKolikStojiElectronicsSchemas(site: URL, C: typeof POST_KOLIK_STOJI_ELECTRONICS_CS) {
  const lang = C.lang;
  const abs = (p: string) => new URL(p, site).href;
  const url = abs(path('postKolikStojiElectronics', lang));
  const m = META.postKolikStojiElectronics[lang];
  const id = ids(site);
  return [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: m.name, description: m.description, inLanguage: lang, dateModified: POST_KOLIK_STOJI_ELECTRONICS_PUBLISHED, breadcrumb: { '@id': `${url}#breadcrumb` }, mainEntity: { '@id': `${url}#article` } },
    { '@type': 'BlogPosting', '@id': `${url}#article`, headline: m.h1, inLanguage: lang, author: { '@id': id.person }, datePublished: POST_KOLIK_STOJI_ELECTRONICS_PUBLISHED, dateModified: POST_KOLIK_STOJI_ELECTRONICS_PUBLISHED, mainEntityOfPage: { '@id': `${url}#webpage` }, image: abs(C.cover.src), about: C.schema.about, relatedLink: [abs(path('nicheElectronics', lang)), abs(path('audit', lang))] },
    { '@type': 'FAQPage', mainEntity: C.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];
}
