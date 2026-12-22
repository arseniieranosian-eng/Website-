import { META } from '../i18n/meta';
import { path } from '../i18n/routes';
import { ids } from './schema';
import { PAGE_CLINICS_PUBLISHED } from '../data/page-private-clinics-cs';

// JSON-LD of /seo-pro-soukrome-kliniky-praha/: WebPage (about → Service) + Service (provider → Person, areaServed Praha, audience) + FAQPage. BreadcrumbList, Person, WebSite and ImageObject come from the layout;
// ProfessionalService and the Offers (prices read from the visible text) are added by the layout (lib/schema-service.ts). No rating, no review, no invented data.
export function pagePrivateClinicsSchemas(site: URL, C: any, opts: { modified: string }) {
  const abs = (p: string) => new URL(p, site).href;
  const url = abs(path('nicheClinics', 'cs'));
  const m = META.nicheClinics.cs;
  const id = ids(site);
  return [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: m.h1, description: m.description, inLanguage: 'cs', datePublished: PAGE_CLINICS_PUBLISHED, dateModified: opts.modified, author: { '@id': id.person }, breadcrumb: { '@id': `${url}#breadcrumb` }, about: { '@id': `${url}#service` } },
    { '@type': 'Service', '@id': `${url}#service`, name: C.schema.serviceName, serviceType: C.schema.serviceType, provider: { '@id': id.person }, areaServed: C.schema.areaServed, audience: { '@type': 'Audience', audienceType: C.schema.audience }, url },
    { '@type': 'FAQPage', mainEntity: C.faq.map((f: any) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];
}
