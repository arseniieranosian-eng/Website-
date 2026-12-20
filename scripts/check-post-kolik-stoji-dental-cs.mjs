// Check of the blog article /blog/kolik-stoji-seo-pro-zubni-ordinaci/ (brief of 04.12.2026, dental, YMYL): meta lengths (44 / 107 / 59), every H2 and FAQ question is a question, answers 40-60 words, prices as on the service pages,
// one quote, the calculator (markup, constants, no storage / network), noscript fallback, JSON-LD = Article + FAQPage (no Product / Offer / Service / HowTo / Review / prices), no reviewer, no forbidden words,
// the contents (8 items), the cards at the end, the byline with the publication date only, no hreflang link tags.
import { readFileSync } from './fs-clean.mjs';
import { readFileSync as rawRead } from 'node:fs';
const errs = []; const e = (m) => errs.push(m);
const h = rawRead('dist/blog/kolik-stoji-seo-pro-zubni-ordinaci/index.html', 'utf8');
const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
const txt = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;| /g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').replace(/ ([.,:;!?)])/g, '$1').trim();
const title = txt(h.match(/<title>([\s\S]*?)<\/title>/)[1]);
const desc = h.match(/<meta name="description" content="([^"]*)"/)[1];
const h1 = txt((main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, ''])[1]);
if (title !== 'Cena SEO pro zubní ordinaci od 24 000 Kč/měs' || title.length !== 44) e(`title ${title.length}: ${title}`);
if (desc.length !== 107 || desc !== 'Ceny SEO pro zubní ordinace: konzultace, Start na 3 měsíce a Full SEO. Z čeho se cena skládá a co zahrnuje.') e(`description ${desc.length}`);
if (h1 !== 'Kolik stojí SEO pro zubní ordinaci a z čeho se cena skládá?' || h1.length !== 59) e(`H1 ${h1.length}`);
if (title === h1) e('title differs from H1');
if (!h.includes('<link rel="canonical" href="https://seo-eranosian.com/blog/kolik-stoji-seo-pro-zubni-ordinaci/">')) e('canonical');
// 19.12.2026: the RU translation exists, so the pair is exactly cs + ru + x-default (before it: none)
if ((h.match(/<link[^>]*rel="alternate"[^>]*hreflang="[^"]+"/g) || []).map((x) => x.match(/hreflang="([^"]+)"/)[1]).sort().join(',') !== 'cs,ru,x-default') e('hreflang: cs,ru,x-default');
// questions and answers
const h2s = [...main.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => txt(m[1]));
if (h2s.length !== 8 || h2s.some((x) => !x.endsWith('?') && x !== 'Časté otázky' && x !== 'Další články')) e('H2: ' + JSON.stringify(h2s));
const answers = [...main.matchAll(/<p class="answer">([\s\S]*?)<\/p>/g)].map((m) => txt(m[1]).split(' ').length);
if (answers.length !== 6 || answers.some((n) => n < 40 || n > 60)) e(`answers 40-60: ${answers}`);
const faq = [...main.matchAll(/<div><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p>/g)].map((m) => [txt(m[1]), txt(m[2])]);
if (faq.length !== 5 || faq.some(([q, a]) => !q.endsWith('?') || a.split(' ').length < 40 || a.split(' ').length > 60)) e(`FAQ 5 questions with answers 40-60: ${faq.map(([, a]) => a.split(' ').length)}`);
// byline: publication date only
if (!/Publikováno: <time datetime="2026-12-04">4\. 12\. 2026<\/time>/.test(h) || /Aktualizováno/.test(main)) e('byline: Publikováno 4. 12. 2026, no Aktualizováno');
if (!/Autor: <a href="\/o-mne\/">Arsenii Eranosian<\/a>/.test(main)) e('byline author link');
// prices and forbidden content
const mt = txt(main);
for (const p of ['3 000 Kč', '5 000 Kč', '50 000 Kč', '24 000 Kč', '288 000 Kč']) if (!mt.includes(p)) e(`price ${p}`);
for (const f of ['15 000', '18 000', '30 000', 'DPH', 'za výsledek', 'platba za výsledek', 'ZnamyLekar', 'Znamy', 'Heureka', 'garantuji', 'zaručuji, že', 'AggregateRating', 'předělán', 'vývoj', 'Dentist', 'MedicalBusiness']) if (mt.includes(f)) e(`forbidden: ${f}`);
if (!mt.includes('Zdroj: stránky Konzultace, SEO Start a Full SEO na tomto webu, stav k 4. 12. 2026.')) e('source line K4');
if ((main.match(/<blockquote/g) || []).length !== 1 || !mt.includes('Cena roste s tím, kolik stránek a profilů je potřeba udržet v pořádku.')) e('one quote');
if (!mt.includes('Jsem SEO specialista, proto může být moje hodnocení zaujaté.') || !/Našli jste chybu\? <a href="\/kontakt\/">Napište mi\.<\/a>/.test(main)) e('K5 / K7');
const tbl = [...main.matchAll(/<table[\s\S]*?<\/table>/g)].map((m) => m[0]);
if (tbl.length !== 2 || (tbl[0].match(/<tr>/g) || []).length !== 4 || (tbl[1].match(/<tr>/g) || []).length !== 5) e('two tables: 4 rows (header + 3 factors) and 5 rows (header + 4)');
if (/\d+ (produkt|kategori)/.test(txt(tbl[0])) || /(do|nad|přes) \d/.test(txt(tbl[0]))) e('no size thresholds');
// links
const hrefs = [...main.matchAll(/href="([^"#]*)"/g)].map((m) => m[1]);
const blog = hrefs.filter((x) => x.startsWith('/blog/'));
if (JSON.stringify(blog) !== JSON.stringify(['/blog/jak-ziskat-pacienty-pro-zubni-ordinaci/', '/blog/web-ordinace-nebo-mapy-a-katalogy/', '/blog/faq-na-webu-zubni-ordinace/'])) e('only the three cards link to articles: ' + blog);
const cnt = (u) => hrefs.filter((x) => x === u).length;
if (cnt('/seo-pro-zubni-ordinace-praha/') !== 1 || cnt('/seo-pro-zubni-ordinace-brno/') !== 1 || cnt('/audit-zdarma/') !== 1 || cnt('/konzultace/') !== 1 || cnt('/start-3-mesice/') !== 1 || cnt('/full-seo/') !== 1) e('links: niche page once, audit once (the closing CTA), the three services once (K4)');
if ((main.match(/class="btn btn--primary/g) || []).length !== 1) e('one CTA');
// contents
const toc = [...main.matchAll(/<li><a href="#([^"]+)">/g)].map((m) => m[1]);
if (JSON.stringify(toc) !== JSON.stringify(['cena', 'slozeni', 'formaty', 'start-full', 'nezahrnuje', 'kalkulacka', 'faq', 'dalsi-clanky'])) e('contents: ' + toc);
// calculator
const mainN = main.replace(/\u00a0|&nbsp;/g, ' ');
if (!/data-consulting="5000"[^>]*data-start="50000"[^>]*data-fullmonth="24000"[^>]*data-fullyear="288000"/.test(mainN) || !/<label for="calc-order">Průměrný zisk ordinace z jednoho nového pacienta \(Kč\)<\/label>/.test(mainN) || !/inputmode="numeric"[^>]*autocomplete="off"[^>]*placeholder="např\. 5 000"/.test(mainN) || /id="calc-margin"/.test(mainN) || (mainN.match(/<input[^>]*value=/g) || []).length || /<button/.test(mainN.match(/data-calc[\s\S]*?<\/noscript>/)[0])) e('calculator markup: constants, one label, placeholder, no margin field, no default, no button');
for (const r of ['Konzultace s auditem a plánem (5 000 Kč) — pacientů:', 'SEO Start (50 000 Kč) — pacientů:', 'Full SEO za měsíc (od 24 000 Kč) — pacientů:', 'Full SEO na 12 měsíců (od 24 000 Kč × 12 = 288 000 Kč) — pacientů:', 'Zadejte zisk v Kč, např. 5 000', 'Ziskem se myslí příjem z léčby po odečtení nákladů na ni, před daněmi.']) if (!txt(mainN).includes(r)) e('calculator text: ' + r);
if (!/aria-live="polite"/.test(main) || !/<noscript>[\s\S]*Kalkulačka potřebuje JavaScript\. Postup: cenu vydělte svým průměrným ziskem z jednoho nového pacienta\.[\s\S]*<\/noscript>/.test(main)) e('aria-live and noscript');
const js = (h.match(/<script>\(function \(\) \{\s*var box = document\.querySelector\('\[data-calc\]'\)[\s\S]*?<\/script>/) || h.match(/<script[^>]*>[^<]*data-calc-order[\s\S]*?<\/script>/) || [''])[0];
if (!js || /localStorage|sessionStorage|document\.cookie|fetch\(|XMLHttpRequest|sendBeacon|gtag|dataLayer/.test(js)) e('calculator script: present, no storage / network / analytics');
if (!mt.includes('Ilustrační příklad: při průměrném zisku 5 000 Kč z jednoho nového pacienta vychází Start na 10 pacientů a Full SEO za jeden měsíc na 5 pacientů. Číslo je jen pro ukázku, není to průměr trhu.')) e('static example');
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
// the new article is linked from the blog index and the dental page (price block + the FIRST card)
if (!rawRead('dist/blog/index.html', 'utf8').includes('/blog/kolik-stoji-seo-pro-zubni-ordinaci/')) e('blog index');
const nz = rawRead('dist/seo-pro-zubni-ordinace-praha/index.html', 'utf8');
if (!/Proč od 24(\u00a0| |&nbsp;)000(\u00a0| |&nbsp;)Kč měsíčně\?/.test(nz) || (nz.match(/href="\/blog\/kolik-stoji-seo-pro-zubni-ordinaci\/"/g) || []).length !== 2) e('Praha page: price block + link line + card');
const nzCards = [...((nz.match(/related-posts[\s\S]*?<\/section>/) || [''])[0]).matchAll(/href="(\/blog\/[^"#]+\/)"/g)].map((m) => m[1]);
if (JSON.stringify(nzCards) !== JSON.stringify(['/blog/kolik-stoji-seo-pro-zubni-ordinaci/', '/blog/jak-ziskat-pacienty-pro-zubni-ordinaci/', '/blog/web-ordinace-nebo-mapy-a-katalogy/', '/blog/faq-na-webu-zubni-ordinace/'])) e('Praha cards order: ' + nzCards);
if (/kolik-stoji-seo-pro-zubni-ordinaci/.test(rawRead('dist/seo-pro-zubni-ordinace-brno/index.html', 'utf8'))) e('the Brno page must not link to the article yet');
if (!rawRead('dist/sitemap.xml', 'utf8').includes('<loc>https://seo-eranosian.com/blog/kolik-stoji-seo-pro-zubni-ordinaci/</loc>')) e('sitemap');
if (errs.length) { console.error('✗ check-post-kolik-stoji-dental-cs:\n  - ' + errs.join('\n  - ')); process.exit(1); }
console.log(`✓ check-post-kolik-stoji-dental-cs: ok (${mt.split(/\s+/).length} words)`);
