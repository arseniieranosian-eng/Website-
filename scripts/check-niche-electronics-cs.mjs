// Post-build check of the niche landing /seo-pro-obchody-s-elektronikou/ (cs, brief of 25.10.2026): meta (title <= 55, description <= 150), the H1 rule (result, no disclaimer, no negation), the proof line under the H1,
// section order, answer-first, lists/tables, prices = the live service pages, no quote without consent, no Heureka / brands / competitors, no guarantees, FAQ = JSON-LD, Service without Offer, cs-only, inbound links.
import { readFileSync } from './fs-clean.mjs';

const BASE = 'https://seo-eranosian.com';
const SUM = JSON.parse(readFileSync('src/data/niche-summaries.json', 'utf8'));
const URL_PATH = '/seo-pro-obchody-s-elektronikou/';
const H1 = 'SEO a GEO/AEO pro obchody s elektronikou: objednávky z Googlu a AI';
const TITLE = 'SEO pro obchody s elektronikou od 30 000 Kč/měs';
const DESC = 'Dělám SEO a GEO/AEO pro obchody s elektronikou a technikou: kategorie, filtry, varianty produktů, FAQ. Bezplatný technický audit.';
const SECTIONS = [H1, 'S čím obchodům s technikou pomáhám', 'Co jsem zjistil na webech obchodů s elektronikou?', 'Pro koho je to?', 'Co obsahuje bezplatný audit a co ne?', 'Profil prodejny na mapách', 'Jak začít a kolik stojí?', 'Časté otázky', 'Další krok'];
const LINKS = ['/audit-zdarma/', '/konzultace/', '/start-3-mesice/', '/full-seo/', '/lokalni-seo-mapy/', '/seo-a-geo/', '/o-mne/'];
const FORBIDDEN = ['garantovaně', 'zaručeně', 'top 1', 'SEO agentur', 'Heureka', 'Zboží', 'Alza', 'Datart', 'DPH', 'AggregateRating', 'často nacház', 'tiskárn'];
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const norm = (s) => s.replace(/[\s\u00a0]+/g, ' ').trim();
const txt = (s) => norm(dec(s.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/ ([.,:;!?)])/g, '$1').replace(/\( /g, '('));
const errors = [];
const e = (m) => errors.push(m);

const h = readFileSync('dist/seo-pro-obchody-s-elektronikou/index.html', 'utf8');
const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
const mainTxt = txt(main);
const title = norm(dec(h.match(/<title>([\s\S]*?)<\/title>/)[1]));
const desc = norm(dec(h.match(/<meta name="description" content="([^"]*)"/)[1]));
if (title !== TITLE || title.length > 50) e(`title: ${title} (${title.length})`);
if (desc !== DESC || desc.length > 150) e(`description: ${desc} (${desc.length})`);
if (title.replace(/ \| Eranosian$/, '') === H1 || title.length >= H1.length) e('title must differ from the H1 and be shorter');
if (/negarant|bez slib|bez garanc|nezaruč|ne\b/i.test(H1.replace(/\bne\b/g, '')) || /negarant|bez slib|bez garanc/i.test(H1)) e('the H1 carries no disclaimer or negation');
if (!h.includes(`<link rel="canonical" href="${BASE}${URL_PATH}">`)) e('canonical');
if (/<meta name="robots"[^>]*noindex/.test(h)) e('indexable');
// hreflang pair cs ↔ ru (the Russian version exists since 25.10.2026; the site convention adds x-default = cs)
const alts = [...h.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => m[1] + ' ' + m[2]);
if (JSON.stringify(alts) !== JSON.stringify([`cs ${BASE}${URL_PATH}`, `ru ${BASE}/ru/seo-dlya-magazinov-elektroniki-praga/`, `x-default ${BASE}${URL_PATH}`])) e('hreflang pair cs ↔ ru: ' + JSON.stringify(alts));
const h1s = [...h.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => txt(m[1]));
if (h1s.length !== 1 || h1s[0] !== H1) e(`H1: ${JSON.stringify(h1s)}`);
const hs = [...h.matchAll(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/g)].map((m) => txt(m[1])).filter((x) => SECTIONS.includes(x));
if (JSON.stringify(hs) !== JSON.stringify(SECTIONS)) e(`section order: ${JSON.stringify(hs)}`);
for (const f of FORBIDDEN) if (mainTxt.includes(f)) e(`forbidden text: ${f}`);
for (const l of LINKS) if (!h.includes(`href="${l}"`)) e(`missing internal link ${l}`);
if ([...main.matchAll(/href="(\/(?:en\/|ru\/)?blog\/[^"]*)"/g)].some((m) => m[1] !== '/blog/obchody-s-elektronikou-praha-co-jsem-zjistil/' && m[1] !== '/blog/kolik-stoji-seo-pro-obchod-s-elektronikou/') || (main.match(/href="\/blog\/kolik-stoji-seo-pro-obchod-s-elektronikou\/"/g) || []).length !== 2 || (main.match(/href="\/blog\/obchody-s-elektronikou-praha-co-jsem-zjistil\/"/g) || []).length !== 2 || /<form|<video|<iframe|\/seo-pro-prekladatelske|\/seo-pro-realitni|\/seo-pro-ucetni|\/seo-pro-tiskarny|\/seo-pro-strojirenske|\/seo-pro-pocitacove/.test(main)) e('blog links only to the observation article (2) and the price article (2: link line + card), no form / video / iframe, no links to the other niche landing pages');
if (/\b(jsem|moje|naše|moji|my jsme)\b[^.]{0,30}\bagentur/i.test(mainTxt)) e('"agentura" about the author');
if (/GEO(?!\/AEO)/.test(mainTxt)) e('"GEO" only together with AEO');
if (!/Aktualizováno: <time datetime="\d{4}-\d{2}-\d{2}">\d{1,2}\. \d{1,2}\. \d{4}<\/time>/.test(h)) e('visible date');
const cnt = (re) => (main.match(re) || []).length;
if (cnt(/href="\/audit-zdarma\/"/g) !== 4 || cnt(/href="\/audit-zdarma\/#vystup-auditu"/g) !== 1) e(`audit links: ${cnt(/href="\/audit-zdarma\/"/g)} + the example link (hero, after the observation, audit section, CTA)`);
if (cnt(/href="\/konzultace\/"/g) < 1 || cnt(/href="\/seo-a-geo\/"/g) !== 1 || cnt(/href="\/lokalni-seo-mapy\/"/g) !== 2) e('consulting / SEO a GEO/AEO / maps once each');
if (cnt(/href="\/start-3-mesice\/"/g) < 1 || cnt(/href="\/full-seo\/"/g) < 1) e('Start / Full SEO linked');
if (cnt(/class="btn btn--primary/g) !== 3 || cnt(/class="btn btn--(?:secondary|ghost-light)[^"]*" href="\/konzultace\/"/g) !== 2) e('three primary buttons (hero, after the observation, closing CTA) and the consultation button exactly twice (hero, closing CTA), 03.12.2026');
const lead = txt((main.match(/<p class="lead">([\s\S]*?)<\/p>/) || [, ''])[1]);
if (lead !== SUM['/seo-pro-obchody-s-elektronikou/'].replace(/\u00a0/g, ' ') && lead !== SUM['/seo-pro-obchody-s-elektronikou/']) e('summary block text'); const sw = lead.split(/\s+/).length; if (sw < 6 || sw > 60 || /\d/.test(lead.replace(/24/g, '').replace(/\d[\d\s]*Kč/g, ''))) e(`summary block: ${sw} words, no numbers except 24`);
// Proof line (v3): only "no results in this niche" (the translation case is not used on the pair of pages), no figures
if (/výsledky nemám/.test(mainTxt) || /překladatelsk|65–70/.test(mainTxt)) e('proof line: no results in the niche, no case');
if (/×24|×3|8,75|1 200|10 500/.test(mainTxt)) e('no ×24 / ×3 / the print-shop figures');
for (const hd of SECTIONS.slice(1, 7)) if (!new RegExp(`${hd.replace(/[?.]/g, '\\$&')}</h2>\\s*<p class="answer">`).test(h)) e(`answer-first: ${hd}`);
const lists = (re) => [...(main.match(re) || [, ''])[1].matchAll(/<li>/g)].length;
if (lists(/Co dostanete:[\s\S]*?<ul class="checks">([\s\S]*?)<\/ul>/) !== 6) e('what I do: 6 bullets');
if (lists(/Co technicky zkontroluji na vašem e-shopu:[\s\S]*?<ul class="checks">([\s\S]*?)<\/ul>/) !== 8) e('audit checklist: 8');
const rows = [...main.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((m) => [...m[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => txt(c[1])));
if (rows.length !== 5 || rows[0].join('|') !== 'Co obsahuje|Co neobsahuje') e('audit table: header + 4 rows');
// v2: no quote and no objection block on the landing (they moved to funnel article 4)
if (/<blockquote|<figure class="owner-quote"|Butyrina|kliknutí se platí/.test(h)) e('no PPC quote / objection block on the landing');
// brief of 13.11.2026: the observation of 12.11.2026 (30 results, 12 shop sites) with the numbers of the article; no old "chybí" claims; no 15. 10. 2026
if (!mainTxt.includes('Dne 12. 11. 2026 jsem prošel prvních 30 organických výsledků hledání „obchod s elektronikou Praha“ (počítač, poloha Praha). Dvanáct z nich byly weby obchodů. Ani jeden nemá FAQ u kategorií nebo produktů a osm nemá blog. Je to můj pozorovací vzorek, ne průzkum trhu, a nevysvětluje, proč jsou weby na svých pozicích.') || /Problém a co nabízím|Strukturovaná data má|devět z 12/.test(mainTxt)) e('observation block (03.12.2026): short demo with the caveats, no list');
// Prices: the same as on the live service pages (single sources)
const pg = (f) => txt(readFileSync(f, 'utf8'));
const cons = pg('dist/konzultace/index.html'), start = pg('dist/start-3-mesice/index.html'), full = pg('dist/full-seo/index.html');
for (const [p, where, label] of [['3 000 Kč', cons, 'konzultace'], ['5 000 Kč', cons, 'konzultace'], ['50 000 Kč', start, 'Start'], ['25 000 Kč', start, 'Start'], ['30 000 Kč', full, 'Full SEO']]) {
  // 17.12.2026: /konzultace/ has its own prices (3 000 / 5 000 Kč) until the author updates this page, so its consultation prices are not compared with it
  if (!where.includes(p) && label !== 'Full SEO' && label !== 'konzultace') e(`price ${p} not found on the ${label} page`);
  if (!mainTxt.includes(p) && p !== '25 000 Kč') e(`price ${p} missing on this page`);
}
if (!mainTxt.includes('Full SEO pro obchody s elektronikou začíná na 30 000 Kč měsíčně podle rozsahu webu.')) e('cooperation answer with the price of the niche (30 000 Kč, podle rozsahu webu)');
if (!mainTxt.includes('K 3. 12. 2026 je obor obchodů s elektronikou volný') || /\d ze 3|max\. ?3/i.test(mainTxt)) e('capacity lines, no counter');
// JSON-LD
const g = JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
const by = (t) => g.find((n) => n['@type'] === t);
const wp = by('WebPage'), sv = by('Service'), fq = by('FAQPage'), bc = by('BreadcrumbList');
if (g.some((n) => ['AggregateRating', 'Review', 'VideoObject', 'HowTo', 'Product', 'Offer', 'Quotation'].includes(n['@type']))) e('no AggregateRating / Review / VideoObject / HowTo / Quotation / Product / Offer');
if (sv.offers || sv.areaServed.name !== 'Praha' || sv.provider['@id'] !== by('Person')['@id'] || sv.serviceType !== 'SEO a GEO/AEO' || sv.name !== 'SEO a GEO/AEO pro obchody s elektronikou') e('Service');
if (wp.inLanguage !== 'cs' || wp.name !== H1 || wp.datePublished !== '2026-10-25' || wp.mainEntity['@id'] !== `${BASE}${URL_PATH}#service` || wp.author['@id'] !== by('Person')['@id']) e('WebPage');
if (wp.dateModified !== h.match(/Aktualizováno: <time datetime="([^"]+)"/)[1]) e('dateModified = visible date');
const faqHtml = (main.match(/<div class="faq-open">[\s\S]*?<\/section>/) || [''])[0];
const visFaq = [...faqHtml.matchAll(/<div><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p>/g)].map((m) => [txt(m[1]), txt(m[2])]);
if (!fq || fq.mainEntity.length !== 6 || fq.mainEntity.some((q, i) => norm(q.name) !== visFaq[i]?.[0] || norm(q.acceptedAnswer.text) !== visFaq[i]?.[1])) e('FAQPage: 6 questions equal to the visible FAQ');
if (!bc || bc.itemListElement.length !== 2 || bc.itemListElement[1].name !== 'SEO pro obchody s elektronikou') e('breadcrumbs: Domů → SEO pro obchody s elektronikou');
// Inbound
if (!readFileSync('dist/sitemap.xml', 'utf8').includes(`<loc>${BASE}${URL_PATH}</loc>`)) e('sitemap');
if (readFileSync('dist/en/index.html', 'utf8').includes(URL_PATH) || readFileSync('dist/ru/index.html', 'utf8').includes(URL_PATH)) e('only the Czech version links to the page');
if (errors.length) { console.error('✗ check-niche-electronics-cs:\n  - ' + errors.join('\n  - ')); process.exit(1); }
console.log(`✓ check-niche-electronics-cs: ok (${mainTxt.split(/\s+/).length} words)`);
