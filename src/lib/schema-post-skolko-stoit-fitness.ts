import { POST_SKOLKO_STOIT_FITNESS_PUBLISHED } from '../data/post-skolko-stoit-fitness-ru';
import type { POST_SKOLKO_STOIT_FITNESS_RU } from '../data/post-skolko-stoit-fitness-ru';
import { META } from '../i18n/meta';
import { path } from '../i18n/routes';
import { ids } from './schema';

// Page-specific JSON-LD of the blog article "Сколько стоит SEO для онлайн-фитнеса и wellness": WebPage + BlogPosting + FAQPage (the text = the visible text); BreadcrumbList and the global graph (Person) come from the layout.
// FORBIDDEN here: Product, Offer, Service, AggregateRating, Review, HowTo, VideoObject, Quotation and any price in the markup. No reviewer. There is no "Обновлено": dateModified = the publication date.
export function postSkolkoStoitFitnessSchemas(site: URL, C: typeof POST_SKOLKO_STOIT_FITNESS_RU) {
  const lang = C.lang;
  const abs = (p: string) => new URL(p, site).href;
  const url = abs(path('postSkolkoStoitFitness', lang));
  const m = META.postSkolkoStoitFitness[lang];
  const id = ids(site);
  return [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: m.name, description: m.description, inLanguage: lang, dateModified: POST_SKOLKO_STOIT_FITNESS_PUBLISHED, breadcrumb: { '@id': `${url}#breadcrumb` }, mainEntity: { '@id': `${url}#article` } },
    { '@type': 'BlogPosting', '@id': `${url}#article`, headline: m.h1, inLanguage: lang, author: { '@id': id.person }, datePublished: POST_SKOLKO_STOIT_FITNESS_PUBLISHED, dateModified: POST_SKOLKO_STOIT_FITNESS_PUBLISHED, mainEntityOfPage: { '@id': `${url}#webpage` }, image: abs(C.cover.src), about: C.schema.about, relatedLink: [abs(path('nicheFitness', lang)), abs(path('audit', lang))] },
    { '@type': 'FAQPage', mainEntity: C.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];
}
