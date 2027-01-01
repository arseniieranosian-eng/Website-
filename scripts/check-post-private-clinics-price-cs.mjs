// /blog/kolik-stoji-seo-pro-soukromou-kliniku/ (cs only, brief of 01.01.2027): meta lengths and texts, no hreflang, banned words, H2 answers and FAQ 40-60 words, prices 3 000 / 5 000 / 50 000 / 30 000,
// the scope calculator (radios, checkbox, reset, noscript, disclaimer, no storage / network), ONE CTA button, the clinics page link, cards, JSON-LD (= visible FAQ), TOC.
// A missing publication date (the author sets it by hand) and a placeholder are WARNINGS, not errors.
import { readFileSync, existsSync } from 'node:fs';
const errors = []; const warns = [];
const e = (m) => errors.push(m);
const f = 'dist/blog/kolik-stoji-seo-pro-soukromou-kliniku/index.html';
if (!existsSync(f)) { console.error('✗ check-post-private-clinics-price-cs: page missing'); process.exit(1); }
const h = readFileSync(f, 'utf8');
const nb = (s) => s.replace(/\u00a0|&nbsp;/g, ' ');
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const txt = (s) => nb(dec(s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/ ([.,:;!?)])/g, '$1').trim()));
const wc = (s) => txt(s).split(' ').filter(Boolean).length;
const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
const title = dec(h.match(/<title>([^<]*)<\/title>/)?.[1] || ''), desc = dec(h.match(/<meta name="description" content="([^"]*)"/)?.[1] || '');
if (title !== 'Kolik stojí SEO pro soukromou kliniku v Praze?' || title.length > 50) e(`title: ${title} (${title.length})`);
if (desc !== 'Cena SEO pro soukromou kliniku s více odděleními: z čeho se skládá, co zahrnuje a orientační kalkulačka rozsahu prací.' || desc.length > 130) e(`description: ${desc} (${desc.length})`);
const h1 = txt(main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] || '');
if (h1 !== 'Kolik stojí SEO pro soukromou kliniku a z čeho se cena skládá?' || h1.length > 70) e(`H1: ${h1} (${h1.length})`);
if (!h.includes('<link rel="canonical" href="https://seo-eranosian.com/blog/kolik-stoji-seo-pro-soukromou-kliniku/"')) e('canonical');
if (/<link rel="alternate" hreflang/.test(h)) e('hreflang <link> present');
const body = txt(main);
for (const w of ['zaručíme', 'zaručujeme', 'nejlepší', 'doporučujeme', 'doporučíme']) if (new RegExp(w, 'i').test(body)) e(`banned word: ${w}`);
// H2: 6 questions + FAQ + Další články, answers 40-60 words
const h2 = [...main.matchAll(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/g)].map((m) => ({ id: (m[1].match(/\bid="([^"]*)"/) || [, ''])[1], text: txt(m[2]) }));
const want = ['Kolik stojí SEO pro soukromou kliniku?', 'Z čeho se skládá cena SEO pro kliniku s více odděleními?', 'Co dostanete v jednotlivých formátech spolupráce?', 'Čím se liší SEO Start od Full SEO pro kliniku?', 'Co cena SEO pro kliniku nezahrnuje?', 'Kolik práce znamená web vaší kliniky?', 'Časté otázky', 'Další články'];
if (h2.map((x) => x.text).join('|') !== want.join('|')) e(`H2: ${h2.map((x) => x.text).join(' | ')}`);
const secs = main.split(/<h2\b/).slice(1);
const nums = [];
secs.slice(0, 6).forEach((s, i) => { const a = s.match(/<p class="answer">([\s\S]*?)<\/p>/)?.[1]; const n = a ? wc(a) : 0; nums.push(n); if (n < 40 || n > 60) e(`H2 #${i + 1} answer: ${n} words`); });
const faq = [...(main.match(/<div class="faq-open">[\s\S]*?<\/div>\s*<\/div>\s*<\/section>/) || [''])[0].matchAll(/<h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p>/g)].map((m) => ({ q: txt(m[1]), a: txt(m[2]) }));
if (faq.length !== 5) e(`5 FAQ expected, found ${faq.length}`);
const fn = faq.map((x) => x.a.split(' ').length);
fn.forEach((n, i) => { if (n < 40 || n > 60) e(`FAQ ${i + 1}: ${n} words`); });
// prices
for (const p of ['3 000 Kč', '5 000 Kč', '50 000 Kč', '30 000 Kč']) if (!body.includes(p)) e(`price ${p}`);
for (const p of ['24 000', '15 000', '18 000', 'DPH', 'za výsledek']) if (body.includes(p)) e(`unexpected: ${p}`);
// one quote, one CTA button, K4/K5/K7
if ((main.match(/<blockquote/g) || []).length !== 1 || !body.includes('Cenu neurčuje diagnóza ani specializace, ale počet oddělení, služeb a profilů, které na webu a v mapách udržujete.')) e('exactly one quote');
const btnLinks = [...main.matchAll(/<a [^>]*class="[^"]*\bbtn\b[^"]*"[^>]*>/g)];
if (btnLinks.length !== 1 || !/href="\/audit-zdarma\/"/.test(btnLinks[0][0])) e(`exactly one CTA (link button to /audit-zdarma/), found ${btnLinks.length}`);
if (!body.includes('Chcete vědět, jaké technické chyby má web vaší kliniky? Pošlu vám prezentaci do 24 hodin, bez telefonátu a bez závazků.') || !body.includes('Chci bezplatný audit')) e('CTA text');
if (!body.includes('Jsem SEO specialista, ne lékař ani ekonomický poradce. Ceny v tomto článku jsou orientační a vycházejí z mé praxe. Přesnou cenu stanovím individuálně po auditu. Výsledky SEO nezaručuji.')) e('K5 disclaimer');
if (!/Našli jste chybu\? <a href="\/kontakt\/">Napište mi\.<\/a>/.test(nb(main))) e('K7');
// tables
const tbl = [...main.matchAll(/<table[\s\S]*?<\/table>/g)].map((m) => m[0]);
if (tbl.length !== 2 || (tbl[0].match(/<tr>/g) || []).length !== 4 || (tbl[1].match(/<tr>/g) || []).length !== 5) e('two tables: 4 rows (header + 3 factors) and 5 rows (header + 4)');
if (!txt(tbl[0]).startsWith('Faktor Jak se projeví Jak to zjistit Počet oddělení a služeb stránky služeb, ceníky kolik oddělení má web Počet lékařů profily lékařů, schvalování kolik lékařů je na webu Profily na mapách Google Maps + Mapy.com kolik profilů klinika má')) e('table 1 text');
// calculator
const calc = (main.match(/<div class="scope-calc"[\s\S]*?<\/div>\s*<\/div>\s*<noscript>/) || [''])[0];
if (!calc) e('calculator markup');
if ((calc.match(/<input type="radio" name="sc-dept"/g) || []).length !== 6 || /\bchecked\b/.test(calc)) e('6 radios, none pre-selected');
if ((calc.match(/<input type="checkbox" name="sc-maps"/g) || []).length !== 1) e('maps checkbox');
if (!/data-sc-reset>Resetovat<\/button>/.test(calc)) e('reset button');
if (!txt(calc).includes('Chci optimalizaci Google Maps a Mapy.com') || !txt(calc).includes('Orientační odhad, ne nabídka ani závazek.')) e('calculator texts / disclaimer');
if (!/<noscript><p class="muted">Pro zobrazení kalkulačky je potřeba zapnout JavaScript\.<\/p><\/noscript>/.test(main)) e('noscript fallback');
const js = (main.match(/<script>\s*\(function \(\) \{\s*var root = document\.querySelector\('\[data-scope-calc\]'\)[\s\S]*?<\/script>/) || [''])[0];
if (!js) e('calculator script'); else if (/localStorage|sessionStorage|document\.cookie|fetch\(|XMLHttpRequest|sendBeacon|gtag|dataLayer|innerHTML/.test(js)) e('calculator script: no storage / network / analytics / innerHTML');
if (!/"pagesPer":3,"doctorsPer":2/.test(calc.replace(/&quot;|&#34;/g, '"'))) e('multipliers N=3, M=2');
// links
const links = [...main.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1]);
for (const l of ['/audit-zdarma/', '/konzultace/', '/start-3-mesice/', '/full-seo/', '/lokalni-seo-mapy/', '/seo-pro-soukrome-kliniky-praha/']) if (!links.includes(l)) e(`link ${l}`);
const cards = [...(main.match(/<div class="grid grid-4 related-posts">[\s\S]*?<\/div>\s*<\/div>\s*<\/section>/) || [''])[0].matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
if (cards.join() !== '/blog/soukroma-klinika-praha-google-seznam/,/blog/jak-ziskat-pacienty-pro-zubni-ordinaci/') e(`cards: ${cards}`);
if (cards.length > 3) e('max 3 cards');
if (links.filter((l) => /^\/blog\//.test(l) && !cards.includes(l)).length) e('links to articles in the text (rule F)');
// JSON-LD
const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => { const j = JSON.parse(m[1]); return j['@graph'] || [j]; });
const types = new Set(ld.flatMap((n) => [].concat(n['@type'])));
for (const t of ['BlogPosting', 'BreadcrumbList', 'FAQPage', 'Person', 'WebSite']) if (!types.has(t)) e(`JSON-LD ${t}`);
for (const t of ['Review', 'AggregateRating', 'Product', 'Offer', 'Service', 'HowTo']) if (types.has(t) && ld.filter((n) => [].concat(n['@type']).includes(t) && /kolik-stoji-seo-pro-soukromou/.test(JSON.stringify(n))).length) e(`JSON-LD must not have ${t} here`);
const fq = ld.find((n) => n['@type'] === 'FAQPage');
if (!fq || fq.mainEntity.length !== 5 || fq.mainEntity.some((q, i) => nb(q.name) !== faq[i]?.q || nb(q.acceptedAnswer.text) !== faq[i]?.a)) e('FAQPage must equal the visible FAQ (5)');
const bp = ld.find((n) => n['@type'] === 'BlogPosting');
if (!bp || nb(bp.headline) !== h1) e('BlogPosting headline = H1');
const bc = ld.find((n) => n['@type'] === 'BreadcrumbList');
if (!bc || bc.itemListElement.length !== 3) e('breadcrumb: Domů > Blog > article');
// TOC
const toc = [...(h.match(/<nav class="toc"[\s\S]*?<\/nav>/) || [''])[0].matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
if (toc.length !== 8 || h2.some((x) => !x.id)) e(`TOC: ${toc.length} links, every H2 needs an id`);
// warnings
if (!bp || !bp.datePublished) warns.push('no publication date yet (the author sets POST_PRIVATE_CLINICS_PRICE_PUBLISHED; the blog card is hidden while POST_PRIVATE_CLINICS_PRICE_DRAFT = true)');
if (/__DATUM__|\[DATUM\]/.test(body)) warns.push('placeholder for the date is still in the text');
for (const w of warns) console.warn('WARNING check-post-private-clinics-price-cs: ' + w);
if (errors.length) { console.error('✗ check-post-private-clinics-price-cs:\n' + errors.map((x) => '  - ' + x).join('\n')); process.exit(1); }
console.log(`✓ check-post-private-clinics-price-cs: ok (answers ${nums.join(',')}; FAQ ${fn.join(',')}; 1 CTA, calculator${warns.length ? `, ${warns.length} warning(s)` : ''})`);
