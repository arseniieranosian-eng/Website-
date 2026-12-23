// /blog/soukroma-klinika-praha-google-seznam/ (cs only, brief of 23.12.2026): meta, no hreflang, banned words, answer lengths, key numbers, 1 quote, 1 CTA, 6 FAQ, TOC ids, no links to other articles in the text,
// charts with a text alternative, closed <details>, JSON-LD = visible text. The "__DATUM__" placeholder is a WARNING (the author fills it in by hand), not an error.
import { readFileSync, existsSync } from 'node:fs';
const errors = []; const warns = [];
const e = (m) => errors.push(m);
const f = 'dist/blog/soukroma-klinika-praha-google-seznam/index.html';
if (!existsSync(f)) { console.error('✗ check-post-private-clinics-serp-cs: page missing'); process.exit(1); }
const h = readFileSync(f, 'utf8');
const nb = (s) => s.replace(/\u00a0|&nbsp;/g, ' ');
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const txt = (s) => nb(dec(s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()));
const wc = (s) => txt(s).split(' ').filter(Boolean).length;
const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
const title = dec(h.match(/<title>([^<]*)<\/title>/)?.[1] || ''), desc = dec(h.match(/<meta name="description" content="([^"]*)"/)?.[1] || '');
if (title !== 'Soukromá klinika Praha: Google a Seznam se liší' || title.length > 50) e(`title: ${title} (${title.length})`);
if (!desc.startsWith('U dotazu „soukromá klinika Praha“ se na Googlu a Seznamu shoduje jen 12 z 40 webů.') || desc.length > 130) e(`description: ${desc} (${desc.length})`);
const h1 = txt(main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] || '');
if (h1 !== 'Soukromá klinika v Praze: Google a Seznam sdílejí jen 12 z 40 webů') e(`H1: ${h1}`);
if (!h.includes('<link rel="canonical" href="https://seo-eranosian.com/blog/soukroma-klinika-praha-google-seznam/"')) e('canonical');
if (/<link rel="alternate" hreflang/.test(h)) e('hreflang <link> present');
const body = txt(main);
for (const w of ['zaručíme', 'zaručujeme', 'zaručuji', 'nejlepší', 'doporučujeme', 'doporučíme', 'doporuč']) if (new RegExp(w, 'i').test(body)) e(`banned word: ${w}`);
// H2: 7 questions + FAQ + "Další články"
const h2 = [...main.matchAll(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/g)].map((m) => ({ id: (m[1].match(/\bid="([^"]*)"/) || [, ''])[1], text: txt(m[2]) }));
if (h2.length !== 9) e(`9 H2 expected (7 + Časté dotazy + Další články), found ${h2.length}: ${h2.map((x) => x.text).join(' | ')}`);
// answers: the first <p class="answer"> after each H2 of the 7: 40–60 words
const secs = main.split(/<h2\b/).slice(1);
secs.slice(0, 7).forEach((s, i) => { const a = s.match(/<p class="answer">([\s\S]*?)<\/p>/)?.[1]; const n = a ? wc(a) : 0; if (n < 40 || n > 60) e(`H2 #${i + 1} answer: ${n} words`); });
// FAQ
const faq = [...(main.match(/<div class="faq-open">[\s\S]*?<\/div>\s*<\/div>\s*<\/section>/) || [''])[0].matchAll(/<h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p>/g)].map((m) => ({ q: txt(m[1]), a: txt(m[2]) }));
if (faq.length !== 6) e(`6 FAQ expected, found ${faq.length}`);
faq.forEach((x, i) => { const n = x.a.split(' ').length; if (n < 40 || n > 60) e(`FAQ ${i + 1}: ${n} words`); });
// key numbers
for (const n of ['12 z 40', 'Google ukazuje 28 domén, Seznam 24', '31 stránek z 28 domén', '36 výsledků z 24 domén', '29 z 31', '15 stránek katalogů', '11 z 31', '14 z 35', '15 z 36', 'Společných je 12']) if (!body.includes(n)) e(`key number missing: ${n}`);
// one quote, one CTA button, charts, details
if ((main.match(/<blockquote/g) || []).length !== 1) e('exactly one blockquote expected');
const btns = [...main.matchAll(/<a [^>]*class="[^"]*\bbtn\b[^"]*"[^>]*>/g)];
if (btns.length !== 1 || !/href="\/audit-zdarma\/"/.test(btns[0][0])) e(`exactly one CTA button to /audit-zdarma/ expected, found ${btns.length}`);
if (/<button\b/.test(main)) e('no <button> in the article');
if ((main.match(/<figure class="stack-chart/g) || []).length !== 2) e('2 charts expected');
if ((main.match(/<div class="sr-only"><table/g) || []).length !== 2) e('text table alternative for each chart');
if ((main.match(/role="img" aria-label="[^"]+"/g) || []).length < 2) e('charts need role=img + aria-label');
const det = main.match(/<details[^>]*>/g) || [];
if (det.length !== 1 || /\bopen\b/.test(det[0])) e('one closed <details>');
// links: no other articles in the text; only the service page in the closing paragraph + about + contact
const links = [...main.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1]);
const inText = links.filter((l) => /^\/blog\//.test(l));
const cards = [...(main.match(/<div class="grid grid-4 related-posts">[\s\S]*?<\/div>\s*<\/div>\s*<\/section>/) || [''])[0].matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
if (cards.join() !== '/blog/slabe-seo-konkurence-zubni-ordinace/,/blog/jak-ziskat-pacienty-pro-zubni-ordinaci/') e(`related cards: ${cards}`);
if (inText.filter((l) => !cards.includes(l)).length) e(`links to other articles in the text: ${inText}`);
if (!links.includes('/seo-pro-soukrome-kliniky-praha/')) e('link to the clinics service page');
// forbidden claims
if (/\b(Review|AggregateRating|Dataset)\b/.test(h.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g)?.join('') || '')) e('Dataset / Review / AggregateRating must not be in JSON-LD');
// JSON-LD
const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => { const j = JSON.parse(m[1]); return j['@graph'] || [j]; });
const types = new Set(ld.flatMap((n) => [].concat(n['@type'])));
for (const t of ['BlogPosting', 'BreadcrumbList', 'FAQPage', 'Person', 'WebSite']) if (!types.has(t)) e(`JSON-LD ${t}`);
const fq = ld.find((n) => n['@type'] === 'FAQPage');
if (!fq || fq.mainEntity.length !== 6 || fq.mainEntity.some((q, i) => nb(q.name) !== faq[i]?.q || nb(q.acceptedAnswer.text) !== faq[i]?.a)) e('FAQPage must equal the visible FAQ');
const bp = ld.find((n) => n['@type'] === 'BlogPosting');
if (!bp || nb(bp.headline) !== h1 || bp.author?.['@id'] === undefined) e('BlogPosting headline = H1, author');
if (bp && (bp.datePublished || bp.dateModified)) warns.push('dates are set in the markup (the author sets them by hand)');
const bc = ld.find((n) => n['@type'] === 'BreadcrumbList');
if (!bc || bc.itemListElement.length !== 3 || bc.itemListElement.at(-1).name === undefined) e('breadcrumb: Domů > Blog > article');
// TOC ids
const toc = [...(h.match(/<nav class="toc"[\s\S]*?<\/nav>/) || [''])[0].matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
if (toc.length !== 9 || h2.some((x) => !x.id)) e(`TOC: ${toc.length} links, every H2 needs an id`);
// placeholder → WARNING
if (/__DATUM__/.test(body)) warns.push('the placeholder __DATUM__ is still in the text (under the charts, under "Jak jsem výsledky sbíral?"); the author fills SERP_DATUM in data/post-private-clinics-serp-cs.ts');
for (const w of warns) console.warn('WARNING check-post-private-clinics-serp-cs: ' + w);
if (errors.length) { console.error('✗ check-post-private-clinics-serp-cs:\n' + errors.map((x) => '  - ' + x).join('\n')); process.exit(1); }
console.log(`✓ check-post-private-clinics-serp-cs: ok (7 answers, 6 FAQ, 2 charts, 1 quote, 1 CTA${warns.length ? `, ${warns.length} warning(s)` : ''})`);
