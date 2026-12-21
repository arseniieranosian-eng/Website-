import { POST_WEAK_SEO_DENTAL_PUBLISHED } from '../data/post-weak-seo-dental-cs';
import { META } from '../i18n/meta';
import { path } from '../i18n/routes';
import { ids } from './schema';

// Page-specific JSON-LD of the blog article "Co jsem zjistil ve výsledcích Googlu a Seznamu pro „stomatologie v Praze“": WebPage + BlogPosting + FAQPage (4 questions, 1:1 with the visible text);
// BreadcrumbList and the global graph come from the layout. No HowTo, no Service / Offer, no ratings, no Quotation.
export function postWeakSeoDentalSchemas(site: URL, C: { lang: 'cs' | 'ru'; published?: string; cover: { src: string }; faq: { q: string; a: string }[] }, opts: { modified: string }) {
  const lang = C.lang;
  const abs = (p: string) => new URL(p, site).href;
  const url = abs(path('postWeakSeoDental', lang));
  const m = META.postWeakSeoDental[lang];
  const id = ids(site);
  return [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: m.title.replace(/ \| Eranosian$/, ''), description: m.description, inLanguage: lang === 'cs' ? 'cs-CZ' : lang, dateModified: opts.modified, breadcrumb: { '@id': `${url}#breadcrumb` }, mainEntity: { '@id': `${url}#article` } },
    { '@type': 'BlogPosting', '@id': `${url}#article`, headline: m.h1, description: m.description, inLanguage: lang === 'cs' ? 'cs-CZ' : lang, author: { '@id': id.person }, datePublished: C.published ?? POST_WEAK_SEO_DENTAL_PUBLISHED, dateModified: opts.modified, mainEntityOfPage: { '@id': `${url}#webpage` }, image: abs(C.cover.src) },
    { '@type': 'FAQPage', mainEntity: C.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    // 21.12.2026 (the author's request): the plain Article of the data audit, as given in the brief (headline, author + publisher as Person, dates, description). Czech page only.
    ...(lang === 'cs' ? [{ '@type': 'Article', '@id': `${url}#audit-article`, mainEntityOfPage: { '@id': `${url}#webpage` }, headline: 'Co jsem zjistil ve výsledcích Googlu a Seznamu pro „stomatologie v Praze“', author: { '@type': 'Person', name: 'Arsenii Eranosian', url: abs(path('about', 'cs')) }, datePublished: POST_WEAK_SEO_DENTAL_PUBLISHED, dateModified: opts.modified, description: 'Datový audit 56 URL z top 30 výsledků Google.cz a Seznam.cz pro dotaz stomatologie v Praze.', publisher: { '@type': 'Person', name: 'Arsenii Eranosian' } }] : []),
  ];
}
