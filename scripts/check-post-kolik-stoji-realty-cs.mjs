// Check of the blog article /blog/kolik-stoji-seo-pro-realitni-kancelar/ (brief of 03.12.2026): meta lengths (47 / 111 / 62), every H2 and FAQ question is a question, answers 40-60 words, prices as on the service pages,
// one quote, the calculator (markup, constants, no storage / network), noscript fallback, JSON-LD = Article + FAQPage (no Product / Offer / Service / HowTo / Review / prices), no reviewer, no forbidden words,
// the contents (8 items), the three cards at the end, the byline with the publication date only, no hreflang link tags.
import { readFileSync } from './fs-clean.mjs';
import { readFileSync as rawRead } from 'node:fs';
const errs = []; const e = (m) => errs.push(m);
const h = rawRead('dist/blog/kolik-stoji-seo-pro-realitni-kancelar/index.html', 'utf8');
const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
const txt = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;| /g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').replace(/ ([.,:;!?)])/g, '$1').trim();
const title = txt(h.match(/<title>([\s\S]*?)<\/title>/)[1]);
const desc = h.match(/<meta name="description" content="([^"]*)"/)[1];
const h1 = txt((main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, ''])[1]);
if (title !== 'Cena SEO pro realitní kancelář od 24 000 Kč/měs' || title.length !== 47) e(`title ${title.length}: ${title}`);
if (desc.length !== 111 || desc !== 'Ceny SEO pro realitní kanceláře: konzultace, Start na 3 měsíce a Full SEO. Z čeho se cena skládá a co zahrnuje.') e(`description ${desc.length}`);
if (h1 !== 'Kolik stojí SEO pro realitní kancelář a z čeho se cena skládá?' || h1.length !== 62) e(`H1 ${h1.length}`);
if (title === h1) e('title differs from H1');
if (!h.includes('<link rel="canonical" href="https://seo-eranosian.com/blog/kolik-stoji-seo-pro-realitni-kancelar/">')) e('canonical');
if (/<link[^>]*rel="alternate"[^>]*hreflang/.test(h)) e('no hreflang link tags');
// questions and answers
const h2s = [...main.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => txt(m[1]));
if (h2s.length !== 8 || h2s.some((x) => !x.endsWith('?') && x !== 'Časté otázky' && x !== 'Další články')) e('H2: ' + JSON.stringify(h2s));
const answers = [...main.matchAll(/<p class="answer">([\s\S]*?)<\/p>/g)].map((m) => txt(m[1]).split(' ').length);
if (answers.length !== 6 || answers.some((n) => n < 40 || n > 60)) e(`answers 40-60: ${answers}`);
const faq = [...main.matchAll(/<div><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p>/g)].map((m) => [txt(m[1]), txt(m[2])]);
if (faq.length !== 5 || faq.some(([q, a]) => !q.endsWith('?') || a.split(' ').length < 40 || a.split(' ').length > 60)) e(`FAQ 5 questions with answers 40-60: ${faq.map(([, a]) => a.split(' ').length)}`);
// byline: publication date only
if (!/Publikováno: <time datetime="2026-12-03">3\. 12\. 2026<\/time>/.test(h) || /Aktualizováno/.test(main)) e('byline: Publikováno 3. 12. 2026, no Aktualizováno');
if (!/Autor: <a href="\/o-mne\/">Arsenii Eranosian<\/a>/.test(main)) e('byline author link');
// prices and forbidden content
const mt = txt(main);
for (const p of ['2 000 Kč', '3 000 Kč', '50 000 Kč', '25 000 Kč', '24 000 Kč']) if (!mt.includes(p)) e(`price ${p}`);
for (const f of ['15 000', '18 000', '20 000', '30 000', 'DPH', 'za výsledek', 'platba za výsledek', 'Heureka', 'Sreality', 'Bezrealitky', 'Reality.cz', 'garantuji', 'zaručuji, že', 'Katariina', 'AggregateRating']) if (mt.includes(f)) e(`forbidden: ${f}`);
if (!mt.includes('Zdroj: stránky Konzultace, SEO Start a Full SEO na tomto webu, stav k 3. 12. 2026.')) e('source line K4');
if ((main.match(/<blockquote/g) || []).length !== 1 || !mt.includes('Cena Full SEO závisí na tom, kolik stránek je potřeba udržet v pořádku.')) e('one quote');
if (!mt.includes('Jsem SEO specialista, proto může být moje hodnocení zaujaté.') || !/Našli jste chybu\? <a href="\/kontakt\/">Napište mi\.<\/a>/.test(main)) e('K5 / K7');
const tbl = [...main.matchAll(/<table[\s\S]*?<\/table>/g)].map((m) => m[0]);
if (tbl.length !== 2 || (tbl[0].match(/<tr>/g) || []).length !== 6 || (tbl[1].match(/<tr>/g) || []).length !== 5) e('two tables: 6 rows (header + 5 factors) and 5 rows (header + 4)');
if (/mapy|mapách|Mapy/.test(txt(tbl[0]))) e('maps are not a price factor');
// links
const hrefs = [...main.matchAll(/href="([^"#]*)"/g)].map((m) => m[1]);
const blog = hrefs.filter((x) => x.startsWith('/blog/'));
if (JSON.stringify(blog) !== JSON.stringify(['/blog/ma-seo-smysl-pro-malou-realitni-kancelar/', '/blog/proc-web-realitni-kancelare-neprinasi-poptavky/', '/blog/vlastni-web-nebo-realitni-portaly/'])) e('only the three cards link to articles: ' + blog);
const cnt = (u) => hrefs.filter((x) => x === u).length;
if (cnt('/seo-pro-realitni-kancelare-praha/') !== 1 || cnt('/seo-pro-realitni-kancelare-brno/') !== 1 || cnt('/audit-zdarma/') !== 1 || cnt('/konzultace/') !== 1 || cnt('/start-3-mesice/') !== 1 || cnt('/full-seo/') !== 1) e('links: niche Praha / Brno once, audit once (the closing CTA), the three services once (K4)');
if ((main.match(/class="btn btn--primary/g) || []).length !== 1) e('one CTA');
// contents
const toc = [...main.matchAll(/<li><a href="#([^"]+)">/g)].map((m) => m[1]);
if (JSON.stringify(toc) !== JSON.stringify(['cena', 'slozeni', 'formaty', 'start-full', 'nezahrnuje', 'provize', 'faq', 'dalsi-clanky'])) e('contents: ' + toc);
// calculator
const mainN = main.replace(/\u00a0|&nbsp;/g, ' ');
if (!/data-consulting="3000"[^>]*data-start="50000"[^>]*data-full="288000"/.test(mainN) || !/<label for="calc-commission">Vaše průměrná provize za jeden obchod \(Kč\)<\/label>/.test(mainN) || !/inputmode="numeric"[^>]*autocomplete="off"[^>]*placeholder="např\. 100 000"/.test(mainN) || /<input[^>]*value=/.test(mainN.match(/<div class="field">[\s\S]*?<\/div>/)[0]) || /<button/.test(mainN.match(/data-calc[\s\S]*?<\/noscript>/)[0])) e('calculator markup: constants, label, placeholder, no default, no button');
if (!/aria-live="polite"/.test(main) || !/<noscript>[\s\S]*Kalkulačka potřebuje JavaScript\. Postup: vydělte cenu svou průměrnou provizí\.[\s\S]*<\/noscript>/.test(main)) e('aria-live and noscript');
const js = (h.match(/<script>\(function \(\) \{\s*var box = document\.querySelector\('\[data-calc\]'\)[\s\S]*?<\/script>/) || h.match(/<script[^>]*>[^<]*data-calc-input[\s\S]*?<\/script>/) || [''])[0];
if (!js || /localStorage|sessionStorage|document\.cookie|fetch\(|XMLHttpRequest|sendBeacon|gtag|dataLayer/.test(js)) e('calculator script: present, no storage / network / analytics');
if (!mt.includes('Ilustrační příklad: při provizi 100 000 Kč vychází Start na 0,5 provize a Full SEO na rok na 2,9 provize. Číslo je jen pro ukázku, není to průměr trhu.')) e('static example');
// JSON-LD
let ld = [];
for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { const g = JSON.parse(m[1]); ld = ld.concat(g['@graph'] || [g]); }
const types = ld.map((n) => n['@type']);
if (types.some((t) => ['Product', 'Offer', 'Service', 'AggregateRating', 'Review', 'HowTo', 'VideoObject', 'Quotation', 'Person'].includes(t) && t !== 'Person') || !types.includes('BlogPosting') || !types.includes('FAQPage')) e('JSON-LD: BlogPosting + FAQPage, nothing forbidden: ' + types);
const fq = ld.find((n) => n['@type'] === 'FAQPage');
if (!fq || fq.mainEntity.length !== 5 || fq.mainEntity.some((q, i) => q.name !== faq[i][0] || txt(q.acceptedAnswer.text) !== faq[i][1])) e('FAQPage = the visible FAQ');
if (/Kč|\d{2} ?000/.test(JSON.stringify(ld.filter((n) => ['BlogPosting', 'WebPage'].includes(n['@type']))))) e('no price in the Article / WebPage markup');
// the three cards
const rel = (main.match(/related-posts[\s\S]*?<\/section>/) || [''])[0];
if ([...rel.matchAll(/href="(\/blog\/[^"]+)"/g)].length !== 3) e('three cards');
// the new article is linked from the blog index, the Praha and the Brno niche pages
if (!rawRead('dist/blog/index.html', 'utf8').includes('/blog/kolik-stoji-seo-pro-realitni-kancelar/')) e('blog index');
for (const f of ['dist/seo-pro-realitni-kancelare-praha/index.html', 'dist/seo-pro-realitni-kancelare-brno/index.html']) if (!rawRead(f, 'utf8').includes('href="/blog/kolik-stoji-seo-pro-realitni-kancelar/"')) e(`card on ${f}`);
if (!rawRead('dist/sitemap.xml', 'utf8').includes('<loc>https://seo-eranosian.com/blog/kolik-stoji-seo-pro-realitni-kancelar/</loc>')) e('sitemap');
if (errs.length) { console.error('✗ check-post-kolik-stoji-realty-cs:\n  - ' + errs.join('\n  - ')); process.exit(1); }
console.log(`✓ check-post-kolik-stoji-realty-cs: ok (${mt.split(/\s+/).length} words)`);
