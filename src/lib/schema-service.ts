import { SITE } from '../data/site';
import type { Lang } from '../i18n/routes';

// ONE reusable place for the business entity and the price offers in JSON-LD (brief of 22.12.2026, task A: the ban on ProfessionalService / Service / Offer is lifted).
// Rule: a type or a price is marked up ONLY if the page shows it. Offers are therefore taken from the RENDERED text of the page: an Offer exists only when its price (in CZK, as on the page)
// is found in the visible body; the amount of "Full SEO from N Kč" is read from the page as well, so the markup can never differ from the text (checked again by scripts/check-jsonld-offers.mjs).
// Not marked up on purpose: Dentist / MedicalBusiness / AccountingService / HealthClub (the author is not a dental, medical, accounting or fitness business; the niche is only the audience of the service),
// ratings and reviews (none on the pages), Euro estimates in brackets (the rule of the author: they stay out of the JSON-LD).
const abs = (site: URL, p: string) => new URL(p, site).href;
export const PROFESSIONAL_SERVICE_ID = (site: URL) => abs(site, '/#professional-service');

// Pages that carry the business entity: the home page, the author's pages, the service pages and the niche landing pages (all language versions).
const SERVICE_KEYS = new Set(['home', 'about', 'contact', 'consulting', 'start', 'fullSeo', 'maps']);
export const hasBusinessNode = (key?: string) => !!key && (SERVICE_KEYS.has(key) || /^niche[A-Z]/.test(key));

const DESC: Record<Lang, string> = {
  cs: 'SEO a GEO/AEO služby: SEO konzultace, SEO start na 3 měsíce, Full SEO na rok, optimalizace map. Praha.',
  en: 'SEO and GEO/AEO services: SEO consultation, 3-month SEO start, Full SEO for a year, map optimisation. Prague.',
  ru: 'SEO и GEO/AEO услуги: SEO-консультация, SEO-старт на 3 месяца, Full SEO на год, оптимизация карт. Прага.',
  uk: 'SEO та GEO/AEO послуги: SEO-консультація, SEO-старт на 3 місяці, Full SEO на рік, оптимізація карт. Прага.',
};
const SERVICE_NAME: Record<Lang, string> = { cs: 'SEO a GEO/AEO služby', en: 'SEO and GEO/AEO services', ru: 'SEO и GEO/AEO услуги', uk: 'SEO та GEO/AEO послуги' };

export const professionalServiceNode = (site: URL, lang: Lang) => ({
  '@type': 'ProfessionalService',
  '@id': PROFESSIONAL_SERVICE_ID(site),
  name: SITE.brand,
  description: DESC[lang],
  url: abs(site, '/'),
  image: { '@id': abs(site, '/#logo') },
  telephone: SITE.phone,
  email: SITE.email,
  address: { '@type': 'PostalAddress', addressLocality: SITE.city, addressCountry: SITE.country },
  areaServed: { '@type': 'Country', name: 'Czech Republic' },
  founder: { '@id': abs(site, '/#arsenii') },
  knowsLanguage: SITE.languages,
});

type OfferDef = { id: string; price?: number; unit?: 'HUR' | 'MON'; test: RegExp; name: Record<Lang, string>; from?: boolean; amountFromPage?: boolean };
const SEP = '[ \\u00a0,.]?';
const money = (n: number) => String(n).replace(/(\d)(?=(\d{3})+$)/g, `$1${SEP}`);
const CUR = '\\s*(?:Kč|CZK)';
const PER_MONTH = '(?:\\s*\\([^)]*\\))?\\s*(?:\\/|per|za|на|в|\\u00a0)?\\s*(?:měs|month|мес|міс)';
const DEFS: OfferDef[] = [
  { id: 'consultation', price: 3000, unit: 'HUR', test: new RegExp(`(?:^|\\D)${money(3000)}${CUR}`), name: { cs: 'SEO konzultace (1 hodina)', en: 'SEO consultation (1 hour)', ru: 'SEO-консультация (1 час)', uk: 'SEO-консультація (1 година)' } },
  { id: 'consultation-audit', price: 5000, test: new RegExp(`(?:^|\\D)${money(5000)}${CUR}`), name: { cs: 'SEO konzultace + audit webu a plán na 12 měsíců', en: 'SEO consultation + website audit and a 12-month plan', ru: 'SEO-консультация + аудит сайта и план на 12 месяцев', uk: 'SEO-консультація + аудит сайту та план на 12 місяців' } },
  { id: 'start', price: 50000, test: new RegExp(`(?:^|\\D)${money(50000)}${CUR}`), name: { cs: 'SEO start na 3 měsíce', en: '3-month SEO start', ru: 'SEO-старт на 3 месяца', uk: 'SEO-старт на 3 місяці' } },
  { id: 'full-seo', unit: 'MON', from: true, amountFromPage: true, test: new RegExp(`(?:od|from|от|від)\\s*(\\d{2}${SEP}000)${CUR}${PER_MONTH}`, 'i'), name: { cs: 'Full SEO na rok (od, za měsíc)', en: 'Full SEO for a year (from, per month)', ru: 'Full SEO на год (от, в месяц)', uk: 'Full SEO на рік (від, на місяць)' } },
  { id: 'maps-full', price: 1800, unit: 'MON', test: new RegExp(`(?:^|\\D)${money(1800)}${CUR}${PER_MONTH}`, 'i'), name: { cs: 'Balíček Full pro mapy (za měsíc, 1 profil)', en: 'Full maps package (per month, 1 profile)', ru: 'Full-пакет для карт (в месяц, 1 профиль)', uk: 'Full-пакет для карт (на місяць, 1 профіль)' } },
];
// Which offers a page may carry (and only the ones whose price is visible on it).
const OFFERS_BY_KEY = (key: string): string[] => {
  if (key === 'consulting') return ['consultation', 'consultation-audit'];
  if (key === 'start') return ['start'];
  if (key === 'fullSeo') return ['full-seo'];
  if (key === 'maps') return ['maps-full'];
  if (key === 'home' || /^niche[A-Z]/.test(key)) return ['consultation', 'consultation-audit', 'start', 'full-seo', 'maps-full'];
  return [];
};

const plain = (h: string) => h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&#160;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');

export const offersFor = (key: string, lang: Lang, url: string, body: string) => {
  const text = plain(body);
  const out: any[] = [];
  for (const id of OFFERS_BY_KEY(key)) {
    const d = DEFS.find((x) => x.id === id)!;
    const m = text.match(d.test);
    if (!m) continue;
    const price = d.amountFromPage ? Number((m[1] ?? '').replace(/\D/g, '')) : d.price!;
    if (!price) continue;
    out.push({
      '@type': 'Offer',
      '@id': `${url}#offer-${id}`,
      name: d.name[lang],
      price,
      priceCurrency: 'CZK',
      ...(d.unit ? { priceSpecification: { '@type': 'UnitPriceSpecification', price, ...(d.from ? { minPrice: price } : {}), priceCurrency: 'CZK', unitCode: d.unit, unitText: d.unit === 'HUR' ? 'hour' : 'month' } } : {}),
      url,
      seller: { '@id': PROFESSIONAL_SERVICE_ID(new URL(url)) },
    });
  }
  return out;
};

// Applied to the finished graph of a page (Base.astro): adds ProfessionalService, links the page's Service to it, adds the Offers found in the visible text.
// The home page has no Service of its own, so one is created there (the same offers, provider = the business).
export function enrichGraph(site: URL, key: string | undefined, lang: Lang, pagePath: string, graph: any[], body: string, description?: string): any[] {
  if (!hasBusinessNode(key)) return graph;
  const url = abs(site, pagePath);
  const biz = professionalServiceNode(site, lang);
  const out = [...graph, biz];
  const offers = offersFor(key!, lang, url, body).map((o) => ({ ...o, seller: { '@id': biz['@id'] } }));
  let svc = out.find((n) => n && n['@type'] === 'Service');
  // A service or niche page without its own Service gets one (name = the visible H1, description = the meta description of the page, provider = the business) so that the Offers have a parent.
  if (!svc && offers.length && key !== 'about' && key !== 'contact') {
    const h1 = plain((body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, ''])[1]).trim();
    svc = { '@type': 'Service', '@id': `${url}#service`, name: h1 || SERVICE_NAME[lang], serviceType: 'SEO, GEO/AEO', ...(description ? { description } : {}), url, provider: { '@id': biz['@id'] }, areaServed: { '@type': 'Country', name: 'Czech Republic' } };
    out.push(svc);
  }
  // An existing Service keeps its own provider (the Person) and its own, richer Offer markup (consulting, Start, Full SEO, maps); the offers found in the text are added only where it has none.
  if (svc && !svc.offers && offers.length) svc.offers = offers.length === 1 ? offers[0] : offers;
  return out;
}
