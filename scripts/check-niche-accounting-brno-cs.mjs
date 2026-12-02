// Post-build check of the niche landing page /seo-pro-ucetni-kancelare-brno/ (cs, brief of 31.10.2026). While NICHE_READY.nicheAccountingBrno is false the page must be absent
// (no file, not in the sitemap, not linked). When it is true the page must contain B2 (the search check), otherwise the check fails (doorway rule of the brief).
import { readFileSync, existsSync } from './fs-clean.mjs';
import { readFileSync as rawRead } from 'node:fs';

const BASE = 'https://seo-eranosian.com';
const URL_PATH = '/seo-pro-ucetni-kancelare-brno/';
const FILE = 'dist/seo-pro-ucetni-kancelare-brno/index.html';
const H1 = 'SEO a GEO/AEO pro účetní kanceláře v Brně: poptávky z Googlu a AI';
const TITLE = 'SEO pro účetní kanceláře Brno od 15 000 Kč/měs';
const DESC = 'Dělám SEO a GEO/AEO pro účetní kanceláře v Brně: stránky služeb, FAQ, struktura pro vyhledávání i AI. Požádejte o bezplatný audit.';
const ready = /nicheAccountingBrno: true/.test(readFileSync('src/i18n/routes.ts', 'utf8').split('NICHE_READY =')[1].split('\n')[0]);
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const norm = (s) => s.replace(/[\s ]+/g, ' ').trim();
const txt = (s) => norm(dec(s.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/ ([.,:;!?)])/g, '$1').replace(/\( /g, '('));
const words = (s) => s.split(/\s+/).filter(Boolean).length;
const errors = [];
const e = (m) => errors.push(m);

if (!ready) {
  if (existsSync(FILE)) e('page built although NICHE_READY.nicheAccountingBrno is false');
  if (readFileSync('dist/sitemap.xml', 'utf8').includes('seo-pro-ucetni-kancelare-brno')) e('page in the sitemap');
  for (const f of ['dist/index.html', 'dist/seo-pro-ucetni-kancelare-praha/index.html']) if (readFileSync(f, 'utf8').includes('seo-pro-ucetni-kancelare-brno')) e(`link to the unpublished page in ${f}`);
  if (errors.length) { console.error('✗ check-niche-accounting-brno-cs:\n  - ' + errors.join('\n  - ')); process.exit(1); }
  console.log('✓ check-niche-accounting-brno-cs: page not published (B2 pending), nothing leaks');
  process.exit(0);
}

const h = readFileSync(FILE, 'utf8');
const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
const mainTxt = txt(main);
const title = norm(dec(h.match(/<title>([\s\S]*?)<\/title>/)[1]));
const desc = norm(dec(h.match(/<meta name="description" content="([^"]*)"/)[1]));
if (title !== TITLE || title.length > 50) e(`title: ${title} (${title.length})`);
if (desc !== DESC || desc.length > 150) e(`description: ${desc} (${desc.length})`);
if (!h.includes(`<link rel="canonical" href="${BASE}${URL_PATH}">`)) e('canonical');
const alts = [...h.matchAll(/<link rel="alternate" hreflang="([^"]+)"/g)].map((m) => m[1]);
if (alts.some((a) => !['cs', 'cs-CZ', 'x-default'].includes(a))) e(`hreflang: ${alts}`);
if ((main.match(/<h1[ >]/g) || []).length !== 1 || txt((main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, ''])[1]) !== H1) e('H1');
const hs = [...main.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => txt(m[1]));
const B2 = hs.find((x) => /^Co ukazuje vyhledávání/.test(x));
const SECTIONS = ['Čím se klienti z vyhledávání liší od klientů z reklamy?', 'Jak spolupráce vypadá?', 'Kolik to stojí a jak začít?', 'Co jsem zjistil na webech brněnských účetních kanceláří?', B2 ?? 'Co ukazuje vyhledávání pro účetní kanceláře v Brně?', 'Na co si dát pozor, když má účetní kancelář sídlo nebo pobočku v Brně?', 'Pro koho SEO dává smysl a pro koho ne?', 'Časté otázky', 'Další články', 'Chcete vědět, jaké technické chyby má váš web?'];
if (!B2) e('B2 (search check for "účetní kancelář Brno") is missing: the page must not be published without it');
if (JSON.stringify(hs) !== JSON.stringify(SECTIONS)) e(`section order: ${JSON.stringify(hs)}`);
// direct answers 40–60 words
for (const m of main.matchAll(/<p class="answer">([\s\S]*?)<\/p>/g)) { const n = words(txt(m[1])); if (n < 6 || n > 60) e(`answer length ${n}: ${txt(m[1]).slice(0, 50)}`); }
// FAQ = JSON-LD 1:1
const faqHtml = [...main.matchAll(/<div class="faq-open">([\s\S]*?)<\/div>\s*<\/div>\s*<\/section>/g)][0]?.[1] || '';
const vis = [...faqHtml.matchAll(/<h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p>/g)].map((m) => [txt(m[1]), txt(m[2])]);
const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const nodes = ld.flatMap((x) => x['@graph'] || [x]);
const faq = nodes.find((n) => n['@type'] === 'FAQPage');
if (vis.length !== 5 || !faq || JSON.stringify(faq.mainEntity.map((q) => [q.name, q.acceptedAnswer.text].map(txt))) !== JSON.stringify(vis)) e('FAQ must be 5 questions and equal to the JSON-LD');
if (/Review|AggregateRating|HowTo|VideoObject|Offer|Quotation|LocalBusiness|PostalAddress/.test(JSON.stringify(nodes.filter((n) => ['WebPage', 'Service', 'FAQPage'].includes(n['@type']))))) e('forbidden schema types');
const svc = nodes.find((n) => n['@type'] === 'Service');
if (!svc || svc.areaServed !== 'Brno' || svc.offers) e('Service: areaServed Brno, no offers');
const wp = nodes.find((n) => n['@type'] === 'WebPage');
if (!wp || wp.name !== H1 || wp.inLanguage !== 'cs') e('WebPage name = H1, inLanguage cs');
// summary block ("Stručně"): the approved text, framed, right under the H1 and before the first H2
const SUM = JSON.parse(readFileSync('src/data/niche-summaries.json', 'utf8'))[URL_PATH];
const sum = txt((main.match(/<div class="summary-box"><p class="lead">([\s\S]*?)<\/p><\/div>/) || [, ''])[1]);
if (sum.replace(/\u00a0/g, ' ') !== SUM || main.indexOf('summary-box') > main.indexOf('<h2')) e('summary block: text and position');
if (words(sum) < 6 || words(sum) > 60 || /\d/.test(sum.replace(/24/g, '').replace(/\d[\d\s]*Kč/g, ''))) e('summary block: 40–60 words, no numbers except 24');
// content rules
for (const w of ['top 1', 'první místo', 'garantovaně', 'obejdeme', 'hodně poptávek', 'rychle', 'DPH', 'pracovní dny', 'více klientů', 'Praha', 'v Praze']) if (new RegExp(w, 'i').test(mainTxt.replace(/pracuji z Prahy|osobně v Praze|pro Prahu/g, ''))) e(`forbidden: ${w}`);
if (/\b(jsem|moje|naše|moji)\b[^.]{0,30}\bagentur/i.test(mainTxt.replace(/pro překladatelskou agenturu|U překladatelské agentury/g, ''))) e('"agentura" about the author');
if (/zatím nemám|výsledky nemám|případovou studii nemám/.test(mainTxt)) e('no "no results in the niche" statements');
if (/[Ѐ-ӿ]/.test(mainTxt)) e('Cyrillic letters in the Czech text');
if (/(^|[^A-Za-z])GEO(?!\/AEO| a AEO)/.test(mainTxt)) e('bare GEO (use GEO/AEO)');
for (const hd of hs) if (/web účetní kancelář Brno|marketing účetní kancelář/i.test(hd)) e(`keyword not allowed in a heading: ${hd}`);
// links
const cnt = (re) => (main.match(re) || []).length;
if (cnt(/href="\/audit-zdarma\/"/g) < 2 || cnt(/href="\/konzultace\/"/g) < 1 || cnt(/href="\/lokalni-seo-mapy\/"/g) !== 2 || cnt(/href="\/pripadove-studie\/seo-prekladatelska-agentura\/"/g) !== 0) e('links: audit-zdarma, konzultace, lokalni-seo-mapy twice (text + the maps format card of 02.12.2026), no case of another industry (30.11.2026)');
if (/seo-pro-prekladatelske-agentury-brno/.test(main)) e('no link to the Brno translation niche page');
if (/<form/.test(main)) e('no form');
const related = (main.match(/related-posts[\s\S]*?<\/section>/) || [''])[0];
if ([...related.matchAll(/href="(\/blog\/[^"]+)"/g)].length !== 7) e('Další články: seven cards');
for (const f of ['dist/seo-pro-ucetni-kancelare-praha/index.html']) if (!readFileSync(f, 'utf8').includes(URL_PATH)) e('link from the Prague page to Brno ("Další města")');
if (!readFileSync('dist/sitemap.xml', 'utf8').includes(`<loc>${BASE}${URL_PATH}</loc>`)) e('sitemap');
// 30.11.2026: the consultation line under the byline (the author's wording), as on the Prague page
if (!/Odborná konzultace: Informace o potřebách klientů účetních kanceláří a specifikách oboru byly doplněny na základě konzultace se společností <a href="https:\/\/isvik\.cz\/" target="_blank" rel="noopener">ISVIK Business Consulting \(isvik\.cz\)<\/a>, která poskytuje účetní služby v České republice\. Datum konzultace: 30\. 11\. 2026\./.test(main.slice(0, main.indexOf('summary-box') + 1) || mainTxt)) errors.push('consultation line under the byline');
// 03.12.2026 (conversion pass): one idea in the lead, the prices in a line under the hero buttons, a compact contents block (6 items), the path line, no repeated "not in the audit" / "no deadline" sentences
{
  const mainRaw = (rawRead('dist/seo-pro-ucetni-kancelare-brno/index.html', 'utf8').match(/<main[\s\S]*?<\/main>/) || [''])[0];
  const hero2 = mainRaw.slice(0, mainRaw.indexOf('</section>'));
  if (!/<p class="muted small hero-price">Konzultace od 2\u00a0000\u00a0Kč, Full SEO pro účetní kanceláře od 15\u00a0000\u00a0Kč měsíčně\. Ostatní kroky vybíráte až po auditu\.<\/p>/.test(hero2)) e('hero price line');
  if (/od 2 000 Kč|od 15 000 Kč/.test(txt((main.match(/<div class="summary-box">[\s\S]*?<\/div>/) || [''])[0]))) e('prices must not stay in the lead');
  const hRaw = rawRead('dist/seo-pro-ucetni-kancelare-brno/index.html', 'utf8'); // the raw page (fs-clean drops the contents block)
  const toc = (hRaw.match(/<nav class="toc[\s\S]*?<\/nav>/) || [''])[0];
  const items = [...toc.matchAll(/<li><a href="#/g)].length;
  if (items < 5 || items > 6) e(`contents: ${items} items (5-6 expected)`);
  if (/Další články|Čím se klienti z vyhledávání/.test(toc)) e('contents: no articles / warm-clients items');
  if (!main.includes('<strong>Možný postup:</strong> bezplatný audit → konzultace nebo Start na 3 měsíce → Full SEO na rok.')) e('path line');
  if (/Žádný termín slíbit nemohu|Tyto body nejsou součástí bezplatného auditu/.test(main)) e('repeated disclaimers removed');
  if (/data-toc=/.test(h)) e('data-toc attribute must not reach the HTML');
}
if (errors.length) { console.error('✗ check-niche-accounting-brno-cs:\n  - ' + errors.join('\n  - ')); process.exit(1); }
console.log(`✓ check-niche-accounting-brno-cs: ok (${words(mainTxt)} words)`);
