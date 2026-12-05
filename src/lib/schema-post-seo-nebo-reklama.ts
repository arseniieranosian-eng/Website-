import { POST_SEO_NEBO_REKLAMA_PUBLISHED, POST_SEO_NEBO_REKLAMA_UPDATED } from '../data/post-seo-nebo-reklama-cs';
import type { POST_SEO_NEBO_REKLAMA_CS } from '../data/post-seo-nebo-reklama-cs';
import { META } from '../i18n/meta';
import { path } from '../i18n/routes';
import { ids } from './schema';

// Page-specific JSON-LD of the joint article "SEO, nebo placená reklama": WebPage + BlogPosting (author = ARRAY of two Person nodes: Arsenii = the site's person node, Ilya = a new node with name, jobTitle and url only)
// + FAQPage (4 questions = the visible FAQ). WebSite, BreadcrumbList and the global graph come from the layout.
// FORBIDDEN here: HowTo, Review, AggregateRating, Product / Offer / Service, SoftwareApplication / WebApplication, LocalBusiness, ProfessionalService. No worksFor, no address, no registry data, no sameAs for Ilya (decision of the author needed).
// The old article /blog/seo-a-reklama/ keeps its own node #ppc for Ilya (not touched here). The dates are the author's, set by hand: empty = left out of the markup (nothing invented).
export function postSeoNeboReklamaSchemas(site: URL, C: typeof POST_SEO_NEBO_REKLAMA_CS) {
  const lang = C.lang;
  const abs = (p: string) => new URL(p, site).href;
  const url = abs(path('postSeoNeboReklama', lang));
  const m = META.postSeoNeboReklama[lang];
  const id = ids(site);
  const ilyaId = abs('/#ilya-naumuk');
  const modified = POST_SEO_NEBO_REKLAMA_UPDATED || POST_SEO_NEBO_REKLAMA_PUBLISHED;
  return [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: m.name, description: m.description, inLanguage: lang, ...(modified ? { dateModified: modified } : {}), breadcrumb: { '@id': `${url}#breadcrumb` }, mainEntity: { '@id': `${url}#article` } },
    {
      '@type': 'BlogPosting', '@id': `${url}#article`, headline: m.h1, inLanguage: lang,
      author: [{ '@id': id.person }, { '@id': ilyaId }],
      ...(POST_SEO_NEBO_REKLAMA_PUBLISHED ? { datePublished: POST_SEO_NEBO_REKLAMA_PUBLISHED } : {}),
      ...(modified ? { dateModified: modified } : {}),
      mainEntityOfPage: { '@id': `${url}#webpage` }, image: abs(C.cover.src), about: C.schema.about,
    },
    { '@type': 'Person', '@id': ilyaId, name: C.schema.ilya.name, jobTitle: C.schema.ilya.jobTitle, url: C.schema.ilya.url, image: abs('/images/blog/ilya-naumuk.jpg') },
    { '@type': 'FAQPage', mainEntity: C.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];
}
