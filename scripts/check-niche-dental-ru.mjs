// Post-build check of the Russian niche landing /ru/seo-dlya-stomatologij-praga/ (brief of 19.12.2026): the localisation of /seo-pro-zubni-ordinace-praha/.
// meta, H1 and section order, hreflang pair cs ↔ ru (+ x-default = cs, in the head and in the sitemap), links to the Czech research / articles (Russian ones do not exist yet),
// the same observation date and the same capacity date as the Czech page, FAQ = JSON-LD, Service without Offer, no guarantee phrases, inbound hreflang from the Czech page.
import { readFileSync } from './fs-clean.mjs';

const BASE = 'https://seo-eranosian.com';
const URL_PATH = '/ru/seo-dlya-stomatologij-praga/';
const CS_PATH = '/seo-pro-zubni-ordinace-praha/';
const H1 = 'SEO и GEO/AEO для стоматологий в Праге: заявки из Google и ИИ';
const TITLE = 'SEO для стоматологий Прага от 24 000 Kč/мес';
const SECTIONS = [H1, 'Что я делаю для стоматологии?', 'Как проходит сотрудничество?', 'Сколько это стоит?', 'Что я увидел на сайтах стоматологий в Праге?', 'Кому SEO имеет смысл, а кому нет?', 'Что такое запись через ZnamyLekar.cz и почему я учитываю её у клиники?', 'Частые вопросы', 'Другие статьи', 'Хотите узнать, какие технические ошибки есть на вашем сайте?'];
// 19.12.2026: kolik-stoji and slabe-seo have Russian translations now (RU_BLOG_LINKS); the other three stay Czech
const RU_BLOG_LINKS = ['/ru/blog/skolko-stoit-seo-dlya-stomatologii/', '/ru/blog/slabaya-seo-konkurenciya-stomatologii/', '/ru/blog/stomatologiya-na-kartah-chto-ya-obnaruzhil/'];
const CS_LINKS = ['/blog/jak-ziskat-pacienty-pro-zubni-ordinaci/', '/blog/web-ordinace-nebo-mapy-a-katalogy/', '/blog/faq-na-webu-zubni-ordinace/'];
const RU_LINKS = ['/ru/besplatnyj-audit/', '/ru/konsultacii/', '/ru/start-3-mesyaca/', '/ru/full-seo/', '/ru/karty/', '/ru/obo-mne/'];
const FORBIDDEN = ['(?<!не )гарантирую', 'гарантированно(?![а-я])', 'первое место', 'SEO агентств', 'лучш', 'рекомендуем', 'заруча'];
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const norm = (s) => s.replace(/[\s\u00a0]+/g, ' ').trim();
const txt = (s) => norm(dec(s.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/ ([.,:;!?)»])/g, '$1').replace(/([«(]) /g, '$1'));
const errors = [];
const e = (m) => errors.push(m);

const h = readFileSync('dist/ru/seo-dlya-stomatologij-praga/index.html', 'utf8');
const cs = readFileSync('dist/seo-pro-zubni-ordinace-praha/index.html', 'utf8');
const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
const mainTxt = txt(main);
const title = norm(dec(h.match(/<title>([\s\S]*?)<\/title>/)[1]));
const desc = norm(dec(h.match(/<meta name="description" content="([^"]*)"/)[1]));
if (title !== TITLE || title.length > 55) e(`title: ${title} (${title.length})`);
if (desc.length < 60 || desc.length > 150) e(`description length ${desc.length}`);
if (!h.includes(`<link rel="canonical" href="${BASE}${URL_PATH}">`)) e('canonical');
if (!/<html lang="ru"/.test(h) || /<meta name="robots"[^>]*noindex/.test(h)) e('lang ru, indexable');
const pair = (x) => JSON.stringify([...x.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => m[1] + ' ' + m[2]));
const wantPair = JSON.stringify([`cs ${BASE}${CS_PATH}`, `ru ${BASE}${URL_PATH}`, `x-default ${BASE}${CS_PATH}`]);
if (pair(h) !== wantPair) e('hreflang of the Russian page: ' + pair(h));
if (pair(cs) !== wantPair) e('hreflang of the Czech page: ' + pair(cs));
const sm = readFileSync('dist/sitemap.xml', 'utf8');
for (const p of [URL_PATH, CS_PATH]) {
  const blk = (sm.match(new RegExp(`<url><loc>${BASE}${p}</loc>[\\s\\S]*?</url>`)) || [''])[0];
  for (const x of [`hreflang="cs" href="${BASE}${CS_PATH}"`, `hreflang="ru" href="${BASE}${URL_PATH}"`, `hreflang="x-default" href="${BASE}${CS_PATH}"`]) if (!blk.includes(x)) e(`sitemap ${p}: ${x}`);
}
const h1s = [...h.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => txt(m[1]));
if (h1s.length !== 1 || h1s[0] !== H1) e(`H1: ${JSON.stringify(h1s)}`);
const hs = [...h.matchAll(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/g)].map((m) => txt(m[1])).filter((x) => SECTIONS.includes(x));
if (JSON.stringify(hs) !== JSON.stringify(SECTIONS)) e(`section order: ${JSON.stringify(hs)}`);
for (const f of FORBIDDEN) if (new RegExp(f, 'i').test(mainTxt)) e(`forbidden text: ${f}`);
// links: Russian service pages in Russian, research and articles in Czech (marked lang="cs"), no links to Russian dental articles that do not exist
const links = [...main.matchAll(/<a [^>]*href="([^"#]+)"[^>]*>/g)];
const hrefs = links.map((m) => m[1]);
for (const l of RU_LINKS) if (!hrefs.includes(l)) e(`missing link ${l}`);
for (const l of CS_LINKS) {
  const m = links.find((x) => x[1] === l);
  if (!m) e(`missing Czech link ${l}`); else if (!/lang="cs"/.test(m[0])) e(`Czech link without lang="cs": ${l}`);
}
for (const l of RU_BLOG_LINKS) if (!hrefs.includes(l)) e(`missing Russian article link ${l}`);
if (hrefs.some((l) => /^\/ru\/blog\//.test(l) && !RU_BLOG_LINKS.includes(l) && l !== '/ru/blog/')) e('link to an unexpected Russian blog page');
if (hrefs.some((l) => /^\/(?!ru\/)/.test(l) && !CS_LINKS.includes(l) && l !== '/blog/')) e(`unexpected Czech link: ${hrefs.filter((l) => /^\/(?!ru\/)/.test(l) && !CS_LINKS.includes(l) && l !== '/blog/')}`);
// same dates as the Czech page
const csTxt = txt((cs.match(/<main[\s\S]*?<\/main>/) || [cs])[0]);
const csDate = (csTxt.match(/K (\d+)\. (\d+)\. (\d{4}) obor zubní ordinace: volno/) || [])[0];
const [, d1, m1, y1] = csTxt.match(/K (\d+)\. (\d+)\. (\d{4}) obor zubní ordinace: volno/) || [];
if (!d1) e('no capacity date on the Czech page');
else if (!mainTxt.includes(`На ${d1.padStart(2, '0')}.${m1.padStart(2, '0')}.${y1} ниша стоматологий свободна.`)) e(`capacity date differs from the Czech page (${csDate})`);
if (!mainTxt.includes('На 15. 11. 2026 я просмотрел по 30 результатов Google и Seznam') || !csTxt.includes('K 15. 11. 2026 jsem na Googlu a na Seznamu prošel po 30 výsledcích')) e('observation date / numbers differ from the Czech page');
// JSON-LD
const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => { const j = JSON.parse(m[1]); return j['@graph'] || [j]; });
const faq = [...main.matchAll(/<div><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/div>/g)].map((m) => [txt(m[1]), txt(m[2])]);
const fp = ld.find((x) => x['@type'] === 'FAQPage');
if (!fp || faq.length !== 6 || JSON.stringify(fp.mainEntity.map((x) => [x.name, norm(x.acceptedAnswer.text)])) !== JSON.stringify(faq.map(([q, a]) => [q, norm(a)]))) e(`FAQPage must equal the visible FAQ (6, got ${faq.length})`);
const sv = ld.find((x) => x['@type'] === 'Service');
if (!sv || sv.offers) e('Service missing or has an Offer');
if (ld.some((x) => ['Offer', 'Product', 'Review', 'AggregateRating', 'LocalBusiness', 'ProfessionalService'].includes(x['@type']))) e('forbidden JSON-LD type');
if (!ld.some((x) => x['@type'] === 'WebPage' && x.inLanguage === 'ru')) e('WebPage inLanguage ru');
// the Czech page is linked from the language switcher, the menu knows the Russian page
if (!readFileSync('dist/ru/index.html', 'utf8').includes(URL_PATH)) e('Russian page is not linked from the Russian home page menu');

if (errors.length) { console.error('✗ check-niche-dental-ru:\n  - ' + errors.join('\n  - ')); process.exit(1); }
console.log('✓ check-niche-dental-ru: ok (hreflang cs ↔ ru, 6 FAQ, links to the Czech research)');
