// Check of the English article /en/blog/dental-clinics-prague-serp-audit/ (brief of 21.12.2026): meta (Title 50, Description 125), one H1, 11 H2, answers 40-60 words, FAQ 4 (40-60) = JSON-LD,
// no hreflang pair, no forbidden words / names / prices, charts with EN texts and a text duplicate (no concatenated numbers), the self-check block (7 checkboxes, none checked, aria-live, noscript,
// no network / storage / analytics), the three Google sources with the check date, ONE related card, ONE button, K5 / K7.
import { readFileSync, existsSync } from 'node:fs';
const errs = [];
const e = (m) => errs.push(m);
const f = 'dist/en/blog/dental-clinics-prague-serp-audit/index.html';
if (!existsSync(f)) { console.error('✗ check-post-dental-serp-en: page missing'); process.exit(1); }
const html = readFileSync(f, 'utf8');
const txt = (s) => s.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const wc = (s) => s.split(' ').filter(Boolean).length;
const main = (html.match(/<main[\s\S]*?<\/main>/) || [''])[0];
const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
if (title !== 'Dentistry in Prague: Google.cz and Seznam.cz audit' || title.length !== 50) e(`Title: ${title} (${title?.length})`);
if (!desc || desc.length !== 125 || desc.length > 130) e(`Description length ${desc?.length}`);
if ((html.match(/<h1[ >]/g) || []).length !== 1) e('exactly one H1');
if ((html.match(/<html lang="en"/g) || []).length !== 1) e('html lang="en"');
if (/rel="alternate"[^>]*hreflang/.test(html)) e('no hreflang pair is allowed');
if (!html.includes('<link rel="canonical" href="https://seo-eranosian.com/en/blog/dental-clinics-prague-serp-audit/"')) e('canonical');
const h2 = [...main.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => txt(m[1]));
if (h2.length !== 11) e(`11 H2 expected, found ${h2.length}`);
// answers
const answers = [...main.matchAll(/<p class="answer">([\s\S]*?)<\/p>/g)].map((m) => txt(m[1]));
answers.forEach((a, i) => { const n = wc(a); if (n < 40 || n > 60) e(`answer ${i + 1} has ${n} words (40-60)`); });
if (answers.length !== 8) e(`8 answers under H2 expected, found ${answers.length}`);
const faqBlock = (main.match(/<div class="faq-open">([\s\S]*?)<\/div>\s*<p class="small muted">/) || [, ''])[1];
const faq = [...faqBlock.matchAll(/<h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p>/g)].map((m) => [txt(m[1]), txt(m[2])]);
if (faq.length !== 4) e(`4 FAQ expected, found ${faq.length}`);
faq.forEach(([q, a], i) => { const n = wc(a); if (n < 40 || n > 60) e(`FAQ ${i + 1} has ${n} words (40-60)`); });
// JSON-LD
const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch { e('JSON-LD does not parse'); return null; } }).filter(Boolean);
const nodes = ld.flatMap((x) => (x['@graph'] ? x['@graph'] : [x]));
const types = nodes.map((n) => [].concat(n['@type']).join(','));
for (const t of ['WebPage', 'BlogPosting', 'FAQPage']) if (!types.includes(t)) e(`JSON-LD ${t} missing`);
if (types.some((t) => /Quotation|HowTo|ProfessionalService|LocalBusiness|MedicalBusiness|Dentist|Product/.test(t))) e('forbidden JSON-LD type');
if (types.includes('Article')) e('the Article node must not be on the EN page');
const fq = nodes.find((n) => n['@type'] === 'FAQPage');
if (fq && fq.mainEntity.length !== 4) e('FAQPage has 4 questions');
if (fq && fq.mainEntity.some((q, i) => q.acceptedAnswer.text !== faq[i]?.[1])) e('FAQ JSON-LD text equals the visible FAQ');
if (nodes.find((n) => n['@type'] === 'BlogPosting')?.inLanguage !== 'en') e('inLanguage en');
// texts
const body = txt(main);
for (const w of [/\bguarantee/i, /\bbest\b/i, /recommend/i, /will bring/i, /free slot/i, /volno/i, /\bKč\b|€|\bCZK\b/, /market share/i]) if (w.test(body.replace(/Google Search Central[^.]*\./g, ''))) e(`forbidden word ${w}`);
for (const [n, c] of [['Quick self-check for your clinic’s website', 1], ['Composition of the 30 results', 1], ['Catalog share of the 30 results', 1], ['Structured data on websites', 1], ['What was missing on the pages', 1], ['Domain overlap between Google.cz and Seznam.cz', 1]]) if ((body.split(n).length - 1) < c) e(`missing: ${n}`);
for (const s of ['Google.cz: 25 clinic websites, 2 catalogs, 3 institutions. Seznam.cz: 17 clinic websites, 12 catalogs, 1 institution.', 'Data collected on 15 November 2026.', 'The author offers SEO services to dental practices. The study is descriptive and does not assess the quality of individual websites.', 'Found a mistake? Write to me.', 'checked 21 December 2026']) if (!body.includes(s)) e(`missing text: ${s}`);
if (/2523|17121/.test(body)) e('concatenated numbers in the text');
if (/ ([0-9]+)\s%/.test(body)) e('percent with a space');
for (const u of ['ranking-systems-guide', 'url-structure', 'ai-features']) if (!html.includes(`developers.google.com/search/docs/`) || !html.includes(u)) e(`Google source ${u}`);
if (!/The query is Czech/.test(body)) e('the query note');
if ((main.match(/<article[ >]/g) || []).length !== 1 && !main.includes('class="card')) e('one related card');
if ((main.match(/class="btn btn--primary btn--lg"/g) || []).length !== 1 || !main.includes('href="/en/free-audit/"')) e('ONE closing button to /en/free-audit/');
if (!main.includes('/en/blog/service-page-accounting-firm/')) e('related card');
// self-check
const sc = (main.match(/data-selfcheck[\s\S]*?<\/script>/) || [''])[0];
const boxes = sc.match(/<input type="checkbox"/g) || [];
if (boxes.length !== 7) e(`7 checkboxes expected, found ${boxes.length}`);
if (/<input[^>]*checked/.test(sc)) e('no checkbox may be checked by default');
if (!/<fieldset/.test(sc) || !/<legend/.test(sc)) e('fieldset + legend');
if (!/aria-live="polite"/.test(sc)) e('aria-live');
if (!main.includes('Enable JavaScript to use the self-check, or go through the four steps above.')) e('noscript text');
if (/<h2[^>]*>[^<]*self-check/i.test(main) || !/<h3[^>]*>Quick self-check/.test(main)) e('self-check is an H3');
const script = (sc.match(/<script[\s\S]*?<\/script>/) || [''])[0];
if (/fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB|document\.cookie|gtag|dataLayer|ym\(/.test(script)) e('self-check script must not use network / storage / analytics');
if (/<a [^>]*class="btn/.test(sc)) e('no CTA button inside the self-check');
if (errs.length) { console.error('✗ check-post-dental-serp-en:\n  - ' + errs.join('\n  - ')); process.exit(1); }
console.log(`✓ check-post-dental-serp-en: ok (answers ${answers.map(wc)}; FAQ ${faq.map(([, a]) => wc(a))})`);
