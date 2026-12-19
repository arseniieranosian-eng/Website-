// Post-build check of the niche landing page /seo-pro-zubni-ordinace-praha/ (cs, brief of 01.11.2026). While NICHE_READY.nicheDental is false the page must be absent
// (no file, not in the sitemap, not linked). When it is true the page is checked against the brief (with the author's standing rules: no guarantee phrases, no "no results in the niche").
import { readFileSync, existsSync } from './fs-clean.mjs';

const BASE = 'https://seo-eranosian.com';
const URL_PATH = '/seo-pro-zubni-ordinace-praha/';
const FILE = 'dist/seo-pro-zubni-ordinace-praha/index.html';
const H1 = 'SEO a GEO/AEO pro zubní ordinace v Praze: poptávky z Googlu a AI';
const TITLE = 'SEO pro zubní ordinace Praha od 24 000 Kč/měs';
const DESC = 'Dělám SEO a GEO/AEO pro zubní ordinace v Praze: technický základ webu, stránky služeb, FAQ. Požádejte o bezplatný technický audit.';
const ready = /nicheDental: true/.test(readFileSync('src/i18n/routes.ts', 'utf8').split('NICHE_READY =')[1].split('\n')[0]);
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const norm = (s) => s.replace(/[\s ]+/g, ' ').trim();
const txt = (s) => norm(dec(s.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/ ([.,:;!?)])/g, '$1').replace(/\( /g, '('));
const words = (s) => s.split(/\s+/).filter(Boolean).length;
const errors = [];
const e = (m) => errors.push(m);
const done = () => {
  if (errors.length) { console.error('✗ check-niche-dental-cs:\n  - ' + errors.join('\n  - ')); process.exit(1); }
};

if (!ready) {
  if (existsSync(FILE)) e('page built although NICHE_READY.nicheDental is false');
  if (readFileSync('dist/sitemap.xml', 'utf8').includes('seo-pro-zubni-ordinace')) e('page in the sitemap');
  for (const f of ['dist/index.html']) if (readFileSync(f, 'utf8').includes('seo-pro-zubni-ordinace')) e(`link to the unpublished page in ${f}`);
  done();
  console.log('✓ check-niche-dental-cs: page not published (flag off), nothing leaks');
  process.exit(0);
}

const h = readFileSync(FILE, 'utf8');
const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
const mainTxt = txt(main).replace(/\u00a0/g, " ");
const title = norm(dec(h.match(/<title>([\s\S]*?)<\/title>/)[1]));
const desc = norm(dec(h.match(/<meta name="description" content="([^"]*)"/)[1]));
if (title !== TITLE || title.length > 50) e(`title: ${title} (${title.length})`);
if (desc !== DESC || desc.length > 150) e(`description: ${desc} (${desc.length})`);
if (!h.includes(`<link rel="canonical" href="${BASE}${URL_PATH}">`)) e('canonical');
const alts = [...h.matchAll(/<link rel="alternate" hreflang="([^"]+)"/g)].map((m) => m[1]);
// 19.12.2026: the Russian version /ru/seo-dlya-stomatologij-praga/ exists, so the pair cs + ru + x-default is expected (the Russian page is checked in check-niche-dental-ru.mjs).
if (alts.join(',') !== 'cs,ru,x-default') e(`hreflang: ${alts}`);
if ((main.match(/<h1[ >]/g) || []).length !== 1 || txt((main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, ''])[1]) !== H1) e('H1');
const hs = [...main.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => txt(m[1]));
const ZL = /ZNAMYLEKAR_PUBLISHED = true/.test(readFileSync('src/data/niche-dental-cs.ts', 'utf8')); // block of the brief of 05.11.2026 (blocked until S1–S3)
const ZL_H2 = 'Co je objednání přes ZnamyLekar.cz a proč ho u ordinace řeším?';
// order of 04.12.2026: what I do → cooperation → price → observation → for whom → ZnamyLekar.cz → FAQ → articles → final block
const SECTIONS = ['Co pro zubní ordinaci konkrétně dělám?', 'Jak probíhá spolupráce?', 'Kolik to stojí?', 'Co jsem zjistil na webech zubních ordinací v Praze?', 'Pro koho SEO dává smysl a pro koho ne?', ZL_H2, 'Časté otázky', 'Další články', 'Chcete vědět, jaké technické chyby má váš web?'];
if (JSON.stringify(hs) !== JSON.stringify(SECTIONS)) e(`section order (D2 not published yet): ${JSON.stringify(hs)}`);
// line under the H1 exactly, then the summary box, both before the first H2
// 09.11.2026 (retro-audit P1 E): the line under the H1 has no result of another niche and no numbers.
if (!mainTxt.includes('Technický základ webu, stránky služeb a FAQ pro zubní ordinace. Bez slibů výsledku.') || main.indexOf('Technický základ webu, stránky služeb') > main.indexOf('summary-box') || /65[–-]70/.test(mainTxt)) e('line under the H1 / order');
const SUM = JSON.parse(readFileSync('src/data/niche-summaries.json', 'utf8'))[URL_PATH];
const sum = txt((main.match(/<div class="summary-box"><p class="lead">([\s\S]*?)<\/p><\/div>/) || [, ''])[1]);
if (sum.replace(/ /g, ' ') !== SUM || main.indexOf('summary-box') > main.indexOf('<h2')) e('summary block: text and position');
for (const m of main.matchAll(/<p class="answer">([\s\S]*?)<\/p>/g)) { const n = words(txt(m[1])); if (n < 6 || n > (/^ZnamyLekar/.test(txt(m[1])) ? 80 : 60)) e(`answer length ${n}: ${txt(m[1]).slice(0, 50)}`); }
// D1 exact figures
// brief of 15.11.2026: the observation of 15.11.2026 (Google + Seznam, "stomatologie v Praze") with the numbers of the article; nothing of the old observation of 31. 10. 2026
for (const s of ['K 15. 11. 2026 jsem na Googlu a na Seznamu prošel po 30 výsledcích dotazu „stomatologie v Praze“. Jasnou krátkou odpověď na stránce služby neměl žádný z 10 sledovaných výsledků. Je to můj pozorovací vzorek, ne průzkum trhu.', 'Celé pozorování: Co jsem zjistil ve výsledcích Googlu a Seznamu pro „stomatologie v Praze“']) if (!mainTxt.replace(/ /g, ' ').includes(s)) e(`D1 text missing: ${s}`);
if (/\d+ z \d+ webů|Z katalogů|Strukturovaná data mělo|zubní lékař v Praze|5\. 11\. 2026, 10|na 3\. místě/.test(mainTxt.replace('ověřeno',''))) e('site counters, catalogue numbers and the portal query observation must be gone');
if (!/<a href="\/blog\/slabe-seo-konkurence-zubni-ordinace\/">Co jsem zjistil ve výsledcích Googlu a Seznamu/.test(main) || (main.match(/href="\/blog\/slabe-seo-konkurence-zubni-ordinace\/"/g) || []).length !== 1) e('one link to the study, in the observation block');
if (!mainTxt.includes('K 4. 12. 2026 obor zubní ordinace: volno.') || (mainTxt.match(/K 4\. 12\. 2026 obor zubní ordinace: volno\./g) || []).length !== 2 || /9\. 11\. 2026/.test(mainTxt)) e('status K 4. 12. 2026 twice (cooperation, final block)');
if ((main.match(/>Domluvit konzultaci</g) || []).length !== 2 || (main.match(/>Chci bezplatný audit</g) || []).length !== 3) e('CTA: consultation 2x, audit 3x (intro, after the cards, final)');
if (/<img[^>]*znamylekar/.test(main)) e('no portal screenshot');
if (!/<a href="\/blog\/#dental">Všechny články pro zubní ordinace<\/a>/.test(main)) e('link to the dental group in /blog/');
if (/31\. 10\. 2026|14 webů|u 11 z 14|slabé SEO|Domněnkou|Mým cílem je|nedostatečné|žádný nemá strukturovaná data/.test(mainTxt)) e('old observation / weak-competition text must be gone');
if (!mainTxt.includes('Full SEO pro zubní ordinace začíná na 24 000 Kč měsíčně.') || /15 000/.test(mainTxt)) e('price block: Full SEO for dental = 24 000 Kč, one version only');
// FAQ = JSON-LD 1:1 (f1 and f5 are not written: guarantee rule, capacity date S4; the price FAQ is added by the brief of 01.11.2026)
const faqHtml = [...main.matchAll(/<div class="faq-open">([\s\S]*?)<\/div>\s*<\/div>\s*<\/section>/g)][0]?.[1] || '';
const vis = [...faqHtml.matchAll(/<h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p>/g)].map((m) => [txt(m[1]), txt(m[2])]);
const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const nodes = ld.flatMap((x) => x['@graph'] || [x]);
const faq = nodes.find((n) => n['@type'] === 'FAQPage');
if (vis.length !== (ZL ? 6 : 5) || !faq || JSON.stringify(faq.mainEntity.map((q) => [q.name, q.acceptedAnswer.text].map(txt))) !== JSON.stringify(vis)) e('FAQ must be 5 questions (6 with the ZnamyLekar.cz block) and equal to the JSON-LD');
const types = nodes.map((n) => n['@type']);
for (const need of ['Person', 'WebPage', 'Service', 'BreadcrumbList', 'FAQPage']) if (!types.includes(need)) e(`JSON-LD: ${need} missing`);
if (/"(Review|AggregateRating|HowTo|VideoObject|Product|Offer|Quotation|LocalBusiness|MedicalBusiness|Dentist)"/.test(JSON.stringify(nodes))) e('forbidden schema types');
const svc = nodes.find((n) => n['@type'] === 'Service');
if (!svc || svc.areaServed !== 'Praha' || svc.offers || svc.provider?.['@id'] !== `${BASE}/#arsenii`) e('Service: provider Person, areaServed Praha, no offers');
const wp = nodes.find((n) => n['@type'] === 'WebPage' && n.url === BASE + URL_PATH);
if (!wp || wp.name !== H1) e('WebPage name = H1');
// content rules
for (const w of ['bezbolestně', 'nejlepší', 'účinnost', 'hodně pacientů', 'noví pacienti', 'udělám z vás', 'vyvedu do topu', 'jen proto', 'pouze protože', 'zubař', 'DPH', 'zaručuj', 'záruk', 'garant', 'slib', 'neručí']) if (new RegExp(w, 'i').test(mainTxt.replace('Bez slibů výsledku.', '').replace('Výsledek ani termín nezaručuji.', ''))) e(`forbidden text: ${w}`);
if (/zatím nemám|výsledky nemám|případovou studii nemám/.test(mainTxt)) e('no "no results in the niche" statements');
if (/\b(jsem|moje|naše|moji)\b[^.]{0,30}\bagentur/i.test(mainTxt.replace(/pro překladatelskou agenturu|U překladatelské agentury/g, ''))) e('"agentura" about the author');
if (/(^|[^A-Za-z])GEO(?!\/AEO| a AEO)/.test(mainTxt)) e('bare GEO (use GEO/AEO)');
if (/[Ѐ-ӿ]/.test(mainTxt)) e('Cyrillic letters in the Czech text');
if (/B2B|×\s?3|\+200/.test(mainTxt)) e('no B2B ×3 / +200 %');
// links
const cnt = (re) => (main.match(re) || []).length;
if (cnt(/href="\/audit-zdarma\/"/g) < 3 || cnt(/href="\/konzultace\/"/g) < 1 || cnt(/href="\/lokalni-seo-mapy\/"/g) !== 2 || cnt(/href="\/start-3-mesice\/"/g) < 1) e('links: audit-zdarma (≥3), konzultace, lokalni-seo-mapy twice (text + format card), start');
if (/href="\/seo-pro-(?!zubni)/.test(main)) e('no links to other niche pages');
if (/<form|<video/.test(main) || (main.match(/class="card card--link post-card/g) || (main.match(/class="post-card/g) || [])).length !== 4) e('no form / video; four article cards');
const dcards = [...((main.match(/related-posts[\s\S]*?<\/section>/) || [''])[0]).matchAll(/href="(\/blog\/[^"#]+\/)"/g)].map((m) => m[1]);
if (JSON.stringify(dcards) !== JSON.stringify(['/blog/kolik-stoji-seo-pro-zubni-ordinaci/', '/blog/jak-ziskat-pacienty-pro-zubni-ordinaci/', '/blog/web-ordinace-nebo-mapy-a-katalogy/', '/blog/faq-na-webu-zubni-ordinace/'])) e('cards order (price article first, 05.12 brief): ' + dcards);
if (!readFileSync('dist/sitemap.xml', 'utf8').includes(`<loc>${BASE}${URL_PATH}</loc>`)) e('sitemap');
done();
console.log(`✓ check-niche-dental-cs: ok (${words(mainTxt)} words)`);

if (ZL) {
  const blk = (main.match(/id="znamylekar"[\s\S]*?<\/section>/) || [''])[0];
  const bt = txt(blk);
  if (/\d\s?%|největší|widget|vidžet|backlink|zpětn|nejlepší|bezbolestně|zaručuj|slib/i.test(bt)) e('ZnamyLekar block: forbidden word');
  if (!/5\. 11\. 2026/.test(bt)) e('ZnamyLekar block: dated observation / source');
}

// 04.12.2026 patch: the price block under the cards (H3 + paragraph + text link), the same price as the Full SEO card and the Title
{
  const hh = readFileSync(FILE, 'utf8').replace(/\u00a0|&nbsp;/g, ' ');
  if (!hh.includes('<h3>Proč od 24 000 Kč měsíčně?</h3>') || !hh.includes('Cena Full SEO závisí na rozsahu práce a oboru. U zubní ordinace ji nejvíc určuje, kolik služeb a lékařů je třeba popsat a kolik profilů na mapách je potřeba vést. Pevné hranice neuvádím, přesný rozsah poznám až po bezplatném auditu technických chyb. Roční smlouvu uzavírám teprve po něm.')) { console.error('✗ check-niche-dental-cs: price block "Proč od 24 000 Kč měsíčně?" missing'); process.exit(1); }
  if (!/Celé vysvětlení a kalkulačka: <a href="\/blog\/kolik-stoji-seo-pro-zubni-ordinaci\/">Kolik stojí SEO pro zubní ordinaci\?<\/a>/.test(hh)) { console.error('✗ check-niche-dental-cs: link to the price article missing'); process.exit(1); }
}
