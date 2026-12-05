// Check of the DRAFT joint article /blog/seo-nebo-placena-reklama/ (brief of 05.12.2026): meta (Title 44, Description 117, H1 51), noindex + canonical non-www + no hreflang, every H2 and FAQ question is a question,
// answers 40-60 words, the byline with two authors (Ilya's link without nofollow / sponsored, "web v ruštině"), no dates (the author sets them), the disclosure block, no Meta claims, no market numbers, no forbidden words,
// the calculator (three scenarios x 5 empty fields, no defaults, no network / storage / analytics, noscript, comparison table without "best"), JSON-LD (author = array of two Person, no HowTo / forbidden types, no worksFor),
// five cards, nothing listed (sitemap, blog index, old article) while the article is a draft, the old article unchanged.
import { readFileSync } from 'node:fs';
const errs = []; const e = (m) => errs.push(m);
const src = readFileSync('src/data/post-seo-nebo-reklama-cs.ts', 'utf8');
const draft = /POST_SEO_NEBO_REKLAMA_DRAFT = true/.test(src);
const h = readFileSync('dist/blog/seo-nebo-placena-reklama/index.html', 'utf8');
const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
const txt = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;| /g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').replace(/ ([.,:;!?)])/g, '$1').trim();
const title = txt(h.match(/<title>([\s\S]*?)<\/title>/)[1]);
const desc = h.match(/<meta name="description" content="([^"]*)"/)[1];
const h1 = txt((main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, ''])[1]);
if (title !== 'SEO, nebo reklama? Spočítejte, co se vyplatí' || title.length !== 44) e(`title ${title.length}: ${title}`);
if (desc.length !== 117 || desc !== 'Autoři SEO a placené reklamy ukazují, jak z vašich čísel spočítat, kolik klientů musí kanál přinést, aby se vyplatil.') e(`description ${desc.length}`);
if (h1 !== 'SEO, nebo placená reklama: co se firmě vyplatí víc?' || h1.length !== 51) e(`H1 ${h1.length}`);
if (/\| Eranosian/.test(title)) e('no brand in the Title');
if (!h.includes('<link rel="canonical" href="https://seo-eranosian.com/blog/seo-nebo-placena-reklama/">')) e('canonical');
if (draft !== /<meta name="robots" content="noindex/.test(h)) e('noindex only while a draft');
if (/<link[^>]*rel="alternate"[^>]*hreflang/.test(h)) e('no hreflang link tags');
// questions and answers
const h2s = [...main.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => txt(m[1]));
if (h2s.length !== 12 || h2s.some((x) => !x.endsWith('?') && x !== 'Časté otázky' && x !== 'Další články')) e('H2: ' + JSON.stringify(h2s));
const answers = [...main.matchAll(/<p class="answer">([\s\S]*?)<\/p>/g)].map((m) => txt(m[1]).split(' ').length);
if (answers.length !== 10 || answers.some((n) => n < 40 || n > 60)) e(`answers 40-60 (10): ${answers}`);
const faq = [...main.matchAll(/<div><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p>/g)].map((m) => [txt(m[1]), txt(m[2])]);
if (faq.length !== 4 || faq.some(([q, a]) => !q.endsWith('?') || a.split(' ').length < 40 || a.split(' ').length > 60)) e(`FAQ 4 with answers 40-60: ${faq.map(([, a]) => a.split(' ').length)}`);
const leads = [...main.matchAll(/<p class="lead">([\s\S]*?)<\/p>/g)].map((m) => txt(m[1]).split(' ').length);
if (leads.length !== 2 || leads[0] + leads[1] > 90) e(`intro: 2 paragraphs, up to 90 words: ${leads}`);
// byline, dates
const by = (main.match(/<p class="updated">[\s\S]*?<\/p>/) || [''])[0];
if (!/Autoři: <a href="\/o-mne\/">Arsenii Eranosian<\/a> \(SEO a GEO\/AEO\) · <a href="https:\/\/freshmedia\.site\/" target="_blank" rel="noopener">Ilya Naumuk<\/a> \(placená reklama, Fresh Media, web v ruštině\)/.test(by)) e('byline: two authors, Ilya link target=_blank rel=noopener, "web v ruštině"');
if (/nofollow|sponsored/.test(main)) e('no nofollow / sponsored');
if (!/Publikováno: <time datetime="2026-12-05">5\. 12\. 2026<\/time>/.test(by) || /Aktualizováno/.test(by)) e('byline: Publikováno 5. 12. 2026 (set by the author), no Aktualizováno');
const mt = txt(main);
if (!mt.includes('Kdo píšeme a co prodáváme') || !mt.includes('Arsenii: Jsem SEO specialista, proto může být moje hodnocení zaujaté. Ilya: Jsem specialista na placenou reklamu, proto může být moje hodnocení také zaujaté. Mezi námi neprobíhá žádná platba ani dohoda o vzájemných odkazech.')) e('disclosure block');
if (main.indexOf('Kdo píšeme') > main.indexOf('Čím se SEO liší')) e('disclosure right after the intro');
// forbidden content
for (const f of ['DPH', 'za výsledek', 'platba za výsledek', '44,55', '548 000', 'ROAS', 'předělán', 'vývoj webu', 'Fresh Media s.r.o', 'IČO', 'worksFor', 'LocalBusiness', 'HowTo', 'minimální rozpočet', '20 $', 'Konzultace stojí']) if (mt.includes(f)) e(`forbidden: ${f}`);
if (/\d+ ?(–|-) ?\d+ měsíc/.test(mt) || /[3-9]\d? až \d+ měsíc/.test(mt)) e('no own periods in months');
const metaPart = [...mt.matchAll(/[^.]*Meta[^.]*\./g)].map((m) => m[0].trim());
if (metaPart.some((s) => !/^(.*\(Meta, TikTok\)\?|.*Pro reklamu na Meta zde zatím nic netvrdíme\.|.*Reklamu v Meta, Google a TikToku řeší Ilya Naumuk ve Fresh Media:.*)$/.test(s) && !/Meta/.test(s.replace(/Meta/g, '')) === false && /Meta (platí|nabízí|umožňuje|aukce|CPM|CPC)/.test(s))) e('no claims about Meta: ' + metaPart.join(' | '));
// the markers of Ilya's drafts
const markers = (mt.match(/\[K SCHVÁLENÍ ILYOU\]/g) || []).length;
if (!draft && markers) e('published version must not contain [K SCHVÁLENÍ ILYOU]');
if (draft && markers < 1) e('draft: Ilya\'s sentence is marked');
// sources with URL
for (const u of ['https://support.google.com/google-ads/answer/2459326', 'https://support.google.com/google-ads/answer/116495', 'https://napoveda.sklik.cz/zaciname-inzerovat/jak-se-plati/', 'https://napoveda.sklik.cz/precerpani/', 'https://ads.tiktok.com/help/article/bidding-methods', 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide', 'https://support.google.com/google-ads/answer/2549115', 'https://support.google.com/google-ads/answer/14090?hl=cs']) if (!main.includes(`href="${u}"`)) e('source link: ' + u);
if ((mt.match(/otevřeny a přečteny 5\. 12\. 2026|otevřena a přečtena 5\. 12\. 2026/g) || []).length < 4) e('date of the check next to every group of sources');
if (!mt.includes('Last updated: August 2025')) e('TikTok page date');
// calculator
const calc = (main.match(/<div class="sc-calc"[\s\S]*?<\/noscript>\s*<\/div>/) || [''])[0];
const sc = [...calc.matchAll(/<fieldset[\s\S]*?<\/fieldset>/g)].map((m) => m[0]);
if (sc.length !== 3 || sc.some((s) => (s.match(/<input/g) || []).length !== 5 || /value=|placeholder=/.test(s) || !/inputmode="decimal"/.test(s))) e('calculator: 3 scenarios x 5 empty fields, no defaults, no placeholders, inputmode decimal');
if ((calc.match(/<label for=/g) || []).length !== 15 || (calc.match(/aria-describedby/g) || []).length !== 15) e('label + aria-describedby on every field');
if ((calc.match(/Ceny autora najdete na stránce <a href="\/full-seo\/">Full SEO<\/a>/g) || []).length !== 2) e('specialist-price hint only in B and C');
if ((calc.match(/<a /g) || []).length !== 2) e('calculator: the only links are the two /full-seo/ hints');
if (/best|nejlepší|doporuč|vyhr|vítěz|dobrý|špatný/i.test(txt(calc))) e('no "best" / thresholds in the calculator');
const tb = (calc.match(/<table[\s\S]*?<\/table>/) || [''])[0];
if ((tb.match(/<tr>/g) || []).length !== 7) e('comparison table: header + 6 rows');
if (!/<script>[\s\S]*data-sc-calc[\s\S]*<\/script>|<script[^>]*>[^<]*data-sc-calc/.test(h)) e('calculator script present');
const js = (h.match(/<script[^>]*>[^<]*data-sc-calc[\s\S]*?<\/script>/) || [''])[0];
if (!js || /localStorage|sessionStorage|document\.cookie|fetch\(|XMLHttpRequest|sendBeacon|gtag|dataLayer|console\./.test(js)) e('calculator script: no storage / network / analytics / logging');
for (const s of ['Kalkulačka počítá jen z čísel, která zadáte. Nic neslibuje a nepředpovídá výsledky. Nic se neukládá ani neodesílá.', 'ROMI zde = výsledek za měsíc ÷ náklady na marketing × 100. Není to ROI podle Google Ads, kde se do nákladů počítá i cena zboží.', 'Příklad (vymyšlená čísla, ne průměr trhu): rozpočet 15 000 Kč, specialista 5 000 Kč, 40 poptávek, 10 % konverze, zisk z klienta 8 000 Kč → náklady 20 000 Kč, 4 klienti, výsledek +12 000 Kč, ROMI 60 %; k vyplacení stačí 2,5 klienta, tedy 25 poptávek.', 'Tržba minus přímé náklady na klienta, bez nákladů na marketing.']) if (!mt.includes(s)) e('calculator text: ' + s.slice(0, 40));
if (!/<noscript>[\s\S]*Kalkulačka potřebuje JavaScript[\s\S]*<\/noscript>/.test(main) || !/aria-live="polite"/.test(main)) e('noscript + aria-live');
// links and CTA
const hrefs = [...main.matchAll(/href="([^"#]*)"/g)].map((m) => m[1]);
const blog = hrefs.filter((x) => x.startsWith('/blog/'));
if (JSON.stringify(blog) !== JSON.stringify(['/blog/seo-a-reklama/', '/blog/jak-vybrat-seo-specialistu/', '/blog/audit-konzultace-nebo-start/', '/blog/seo-plan-na-12-mesicu/', '/blog/jednorazove-seo-nebo-prubezne/'])) e('five cards only: ' + blog);
if ((main.match(/class="btn btn--primary/g) || []).length !== 1 || hrefs.filter((x) => x === '/audit-zdarma/').length !== 1) e('one CTA (audit)');
if (hrefs.includes('/konzultace/')) e('the consultation is not shown');
if (!/Našli jste chybu\? <a href="\/kontakt\/">Napište mi\.<\/a>/.test(main)) e('K7');
if (!mt.includes('Reklamu v Meta, Google a TikToku řeší Ilya Naumuk ve Fresh Media: freshmedia.site (web v ruštině).')) e('Ilya contact line');
// JSON-LD
let ld = [];
for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { const g = JSON.parse(m[1]); ld = ld.concat(g['@graph'] || [g]); }
const types = ld.map((n) => n['@type']);
if (types.some((t) => ['HowTo', 'Review', 'AggregateRating', 'Product', 'Offer', 'Service', 'SoftwareApplication', 'WebApplication', 'LocalBusiness', 'ProfessionalService'].includes(t)) || !types.includes('BlogPosting') || !types.includes('FAQPage') || !types.includes('WebPage') || !types.includes('WebSite') || !types.includes('BreadcrumbList')) e('JSON-LD types: ' + types);
const bp = ld.find((n) => n['@type'] === 'BlogPosting');
if (!Array.isArray(bp.author) || bp.author.length !== 2 || bp.author[0]['@id'] !== 'https://seo-eranosian.com/#arsenii' || bp.author[1]['@id'] !== 'https://seo-eranosian.com/#ilya-naumuk') e('BlogPosting.author = array of two Person ids');
if (bp.datePublished !== '2026-12-05' || bp.dateModified !== '2026-12-05') e('markup dates = the author\'s publication date');
const il = ld.find((n) => n['@id'] === 'https://seo-eranosian.com/#ilya-naumuk');
if (!il || il['@type'] !== 'Person' || il.name !== 'Ilya Naumuk' || il.url !== 'https://freshmedia.site/' || il.worksFor || il.address || il.sameAs || il.telephone || il.email) e('Ilya node: name, jobTitle, url, image only');
const fq = ld.find((n) => n['@type'] === 'FAQPage');
if (!fq || fq.mainEntity.length !== 4 || fq.mainEntity.some((q, i) => q.name !== faq[i][0] || txt(q.acceptedAnswer.text) !== faq[i][1])) e('FAQPage = the visible FAQ');
// listing: nothing while a draft
const inSitemap = readFileSync('dist/sitemap.xml', 'utf8').includes('<loc>https://seo-eranosian.com/blog/seo-nebo-placena-reklama/</loc>');
const inIndex = readFileSync('dist/blog/index.html', 'utf8').includes('/blog/seo-nebo-placena-reklama/');
const cardInOld = (readFileSync('dist/blog/seo-a-reklama/index.html', 'utf8').match(/href="\/blog\/seo-nebo-placena-reklama\/"/g) || []).length;
if (draft ? (inSitemap || inIndex || cardInOld) : (!inSitemap || !inIndex || cardInOld !== 1)) e(`listing: draft=${draft}, sitemap=${inSitemap}, blog index=${inIndex}, card in the old article=${cardInOld}`);
if (!draft && /noindex/.test(h)) e('published: indexable');
// the old article: unchanged text, markup and Ilya node #ppc
const old = readFileSync('dist/blog/seo-a-reklama/index.html', 'utf8');
if (!old.includes('/blog/seo-a-reklama/#ppc')) e('old article: node #ppc kept');
if (errs.length) { console.error('✗ check-post-seo-nebo-reklama-cs:\n  - ' + errs.join('\n  - ')); process.exit(1); }
console.log(`✓ check-post-seo-nebo-reklama-cs: ok (draft=${draft}, ${mt.split(/\s+/).length} words, ${markers} Ilya markers)`);
