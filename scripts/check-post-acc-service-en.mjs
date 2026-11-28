// Check of the English article /en/blog/service-page-accounting-firm/ (brief of 28.11.2026, funnel to the accounting page, article 2): meta (Title 41, Description 114, H1 61), the lead (60, with the tax-advice sentence), 8 direct answers
// (56/52/58/60/56/59/56/51) with two tables (5 and 6 rows) and the template of the introduction, 6 FAQ (53/45/50/53/47/48) = JSON-LD, one quote (90), the two Google sources with the check date, one card (article 1), ONE button to the accounting page, K5 / K7,
// no hreflang, no Czech page linked, and no sentence about taxes / law outside the ones the brief allows.
import { checkEnArticle, finish } from './lib-en-funnel-check.mjs';
const cfg = {
  slug: 'service-page-accounting-firm',
  title: 'Accounting Firm Service Pages | Eranosian', titleLen: 41,
  h1: 'How should an accounting firm in Prague write a service page?', h1Len: 61,
  desc: 'What an accounting firm service page needs: who it is for, what it includes, the process and a FAQ. No tax advice.', descLen: 114,
  lead: 'A service page needs a clear title, a short introduction, a description of who the service is for, the steps of the cooperation, the documents you need and a contact. Write only what you can stand behind. I do not give tax or legal advice; statements about taxes, accounting rules and deadlines must be written or approved by your firm.',
  quote: 'Decide by whether a page gives the client new information, not by how many pages you want.',
  answerCounts: [56, 52, 58, 60, 56, 59, 56, 51], answerTexts: [],
  h2: ['When does a service get its own page?', 'What does a service page consist of?', 'How should I write the introduction?', 'How should I describe who the service is for?', 'How should I describe the process and the documents?', 'How should I choose the name, headings and address of the page?', 'How should service pages link to each other and to the contact?', 'What should I avoid when writing service pages?', 'Frequently asked questions', 'Sources', 'Related articles'],
  h2Plain: ['Frequently asked questions', 'Sources', 'Related articles'],
  faq: [['How many service pages do I need?', 53], ['Do I need a separate page for each type of client?', 45], ['How long should a service page be?', 50], ['Should I show a price on the page?', 53], ['Can I use one text for several services?', 47], ['How do I know that a service page works?', 48]],
  relatedHref: '/en/blog/accounting-firm-website-no-enquiries/',
  moreLead: 'Another article on why an accounting firm website gets no enquiries.',
  sources: ['https://developers.google.com/search/docs/essentials/spam-policies', 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content'],
  date: '2026-11-29', dateText: '29 November 2026', // the author's publication date; the Google sources stay "checked on 28 November 2026"
  cta: '/en/seo-for-accounting-firms-prague/', ctaLabel: 'SEO for accounting firms in Prague',
  ymylAllowed: ['I do not give tax or legal advice', 'Name the type of client as a label, such as a sole trader, a limited company (s.r.o.), a VAT payer or a non-payer.', "Do not explain the client's obligations or the rules, because that is a tax statement and it must come from your firm.", 'Do not write legal deadlines or what the law requires.', 'Avoid statements about taxes and deadlines unless your firm writes or approves them.'],
};
const { errs, main, answers } = checkEnArticle(cfg);
const tables = [...main.matchAll(/<table[\s\S]*?<\/table>/g)].map((m) => m[0]);
const rows = tables.map((t) => (t.match(/<tr>/g) || []).length - 1);
const heads = tables.map((t) => [...t.matchAll(/<th scope="col">([\s\S]*?)<\/th>/g)].map((m) => m[1]).join('|'));
if (tables.length !== 2 || rows.join() !== '5,6' || heads.join(' ; ') !== 'Situation|Decision ; Part|Question it answers') errs.push(`two tables (5 and 6 rows): ${rows} ${heads}`);
if (!main.includes('Template to edit:') || !main.includes('[Service] for [type of client]. [What we do, in one sentence.] First step: [step]. We need from you: [documents]. Write or call us: [contact].')) errs.push('template of the introduction');
const disc = (main.match(/I do not give tax or legal advice/g) || []).length;
if (disc !== 2) errs.push(`the tax-advice sentence must stand in the lead and in the "avoid" answer (found ${disc}); the checklist of the brief also names FAQ 4, but the FAQ text of the brief does not contain it`);
if (!main.includes('Google documentation, checked on 28 November 2026.')) errs.push('sources: the check date');
finish('check-post-acc-service-en', errs, `answers ${answers.map((a) => a.split(' ').length)}`);
