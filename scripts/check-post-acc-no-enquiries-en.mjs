// Check of the English article /en/blog/accounting-firm-website-no-enquiries/ (brief of 28.11.2026, funnel to the accounting page, article 1; published 29.11.2026): meta (Title 47, Description 110, H1 63), the lead (55), 7 direct answers (52/47/54/52/50/54/52) + the order answer (42) with a table
// (header + 7 rows x 2 columns), 6 FAQ (50/50/45/42/51/52) = JSON-LD, one quote (57), the Google source with the check date, one card (article 2), ONE button to the accounting page, K5 / K7, no hreflang, no Czech page linked, no tax / legal statement.
import { checkEnArticle, finish } from './lib-en-funnel-check.mjs';
const SECT = ['Does Google list your pages at all?', 'Is it clear who the firm works for?', 'Is it clear what the firm does and how you work together?', 'What happens after the first contact?', 'Why would a visitor trust the firm?', 'Do people search the way your site names the service?', 'Do you know where the enquiries come from?'];
const cfg = {
  slug: 'accounting-firm-website-no-enquiries',
  title: 'Accounting Firm Site, No Enquiries? | Eranosian', titleLen: 47,
  h1: 'Why does an accounting firm website in Prague get no enquiries?', h1Len: 63,
  desc: 'Why an accounting firm website gets no enquiries: service pages, English visitors, contact, maps. No promises.', descLen: 110,
  lead: "Usually there is no single reason, but a few small ones along the visitor's path: whether Google lists your pages, whether it is clear who you work for and what you do, what happens after the first contact, and whether you can tell where enquiries come from. I cannot promise a result or a date.",
  quote: 'Do not invent ratings or references that you do not have.',
  answerCounts: [52, 47, 54, 52, 50, 54, 52, 42], answerTexts: [],
  h2: [...SECT, 'What should I check first?', 'Frequently asked questions', 'Sources', 'Related articles'],
  h2Plain: ['What should I check first?', 'Frequently asked questions', 'Sources', 'Related articles'],
  faq: [['How do I know that my accounting firm\'s website is not working?', 50], ['Why does my accounting firm\'s website have no visitors?', 50], ['Is it enough that clients come by recommendation?', 45], ['Does every service need its own page?', 42], ['How long does it take for changes to show?', 51], ['What does the free audit check?', 52]],
  relatedHref: '/en/blog/service-page-accounting-firm/',
  moreLead: 'Another article on writing the service pages of an accounting firm.',
  sources: ['https://support.google.com/webmasters/answer/9012289'],
  date: '2026-11-29', dateText: '29 November 2026', // the author's publication date; the Google sources stay "checked on 28 November 2026"
  cta: '/en/seo-for-accounting-firms-prague/', ctaLabel: 'SEO for accounting firms in Prague',
  ymylAllowed: ['Say which clients you work with, for example sole traders, limited companies, VAT payers or non-payers', 'Do not explain obligations or rules on the page, because those statements must be written or approved by your firm.'],
};
const { errs, main, answers } = checkEnArticle(cfg);
const tables = [...main.matchAll(/<table[\s\S]*?<\/table>/g)].map((m) => m[0]);
if (tables.length !== 1 || (tables[0].match(/<tr>/g) || []).length !== 8 || (tables[0].match(/<th scope="col">/g) || []).length !== 2) errs.push('one table: header + 7 rows x 2 columns');
else if (![...tables[0].matchAll(/<th scope="col">([\s\S]*?)<\/th>/g)].map((m) => m[1]).every((x, i) => x === ['Symptom', 'What to check'][i])) errs.push('table header: Symptom / What to check');
if (!main.includes('Google documentation, checked on 28 November 2026.')) errs.push('sources: the check date');
if (/\b(8|nine|9) checks\b|Check · What to look at/i.test(main)) errs.push('article 1 must not repeat the nine-check skeleton of the translation-agency article B');
finish('check-post-acc-no-enquiries-en', errs, `answers ${answers.map((a) => a.split(' ').length)}`);
