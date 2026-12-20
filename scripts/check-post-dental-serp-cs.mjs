// Check of the linkable-asset page /blog/stomatologie-v-praze-serp-audit/ (brief of 20.12.2026): H1, abstract (3-4 sentences), 7 findings with numbers, method section, 4 embedded charts with alt texts,
// disclosure (exact), call for editors (exact + mailto), Article JSON-LD (author, datePublished, description), no hreflang pair, no names / forbidden words, numbers equal to the weak-SEO article.
import { readFileSync } from './fs-clean.mjs';
const errs = []; const e = (m) => errs.push(m);
const h = readFileSync('dist/blog/stomatologie-v-praze-serp-audit/index.html', 'utf8');
const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const txt = (s) => dec(s.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/[\s\u00a0]+/g, ' ').trim();
const mt = txt(main);
const h1 = txt((main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, ''])[1]);
if (h1 !== 'Stomatologie v Praze: jak vypadají výsledky vyhledávání na Google.cz a Seznam.cz — datový audit listopad 2026') e(`H1: ${h1}`);
if (!h.includes('<link rel="canonical" href="https://seo-eranosian.com/blog/stomatologie-v-praze-serp-audit/">')) e('canonical');
if (/<link[^>]*rel="alternate"[^>]*hreflang="(?!cs"|x-default")/.test(h)) e('no hreflang pair expected (Czech only)');
// abstract: the lead, 3-4 sentences, the main numbers
const lead = txt((main.match(/<p class="lead">([\s\S]*?)<\/p>/) || [, ''])[1]);
const sentences = lead.split(/(?<=[.!?])\s+(?=[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ])/).length;
if (sentences < 3 || sentences > 4) e(`abstract sentences: ${sentences}`);
for (const n of ['56 URL', '46 doménách', '8 domén z 46', '17 %', '40 %', '7 %', '64 %', '5 %']) if (!lead.includes(n)) e(`abstract lacks ${n}`);
// findings
const fin = [...(main.match(/<ol class="serp-findings">([\s\S]*?)<\/ol>/) || [, ''])[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => txt(m[1]));
if (fin.length < 5 || fin.length > 7) e(`findings: ${fin.length}`);
if (fin.some((f) => !/\d/.test(f))) e('every finding needs a number');
for (const n of ['8 domén ze 46', '12 z 30', '2 z 30', '13 %', '64 %', '5 %', '17 %', '14 %']) if (!fin.join(' ').includes(n)) e(`findings lack ${n}`);
// method + accordion
if (!/<h2[^>]*>Metodika/.test(main) || !/<details class="serp-details">/.test(main)) e('method section + accordion');
for (const n of ['15. 11. 2026', 'notebook', 'Praha', '56 URL na 46 doménách', 'Měřeno skriptem', 'Posouzeno ručně', 'Bez katalogů']) if (!mt.includes(n)) e(`method lacks ${n}`);
// charts: 3 bar charts + 1 SVG, each with an alt text
const roles = [...main.matchAll(/<div class="serp-chart__rows" role="img" aria-label="([^"]+)"/g)];
if (roles.length !== 3) e(`bar charts with aria-label: ${roles.length}`);
if (!/<svg class="serp-venn"[^>]*role="img"[\s\S]*?<title id="venn-title">[^<]+<\/title>\s*<desc id="venn-desc">[^<]{20,}<\/desc>/.test(main)) e('SVG diagram with title + desc');
if ((main.match(/<figure class="serp-chart">/g) || []).length !== 4) e('4 figures');
// disclosure and the call for editors (exact)
if (!mt.includes('Autor studie nabízí SEO služby pro zubní ordinace. Studie je popisná a nehodnotí kvalitu jednotlivých webů.')) e('disclosure');
if (!/Data z této studie můžete citovat s odkazem na tuto stránku\. Pro komentář nebo doplňující data kontaktujte autora na <a href="mailto:arseniieranosian@gmail\.com">arseniieranosian@gmail\.com<\/a>\./.test(main.replace(/\u00a0/g, ' '))) e('call for editors + mailto');
// JSON-LD
const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => { try { const j = JSON.parse(m[1]); return j['@graph'] || [j]; } catch { e('JSON-LD does not parse'); return []; } });
const art = ld.find((n) => n['@type'] === 'Article');
if (!art || !art.author || art.datePublished !== '2026-12-20' || !art.description) e('Article: author, datePublished, description');
if (!ld.some((n) => n['@type'] === 'Person')) e('Person in the graph');
if (ld.some((n) => ['FAQPage', 'HowTo', 'Dentist', 'LocalBusiness', 'Review', 'Quotation'].includes(n['@type']))) e('forbidden JSON-LD type');
// same sample as the weak-SEO article: numbers must agree
const weak = txt((readFileSync('dist/blog/slabe-seo-konkurence-zubni-ordinace/index.html', 'utf8').match(/<main[\s\S]*?<\/main>/) || [''])[0]);
for (const n of ['8 webů ze 46', '12 z katalogů', '2 z katalogů', 'bylo 25 z webů ordinací', '17 výsledků z webů ordinací']) if (!weak.replace(/\u00a0/g, ' ').includes(n)) e(`weak-SEO article no longer contains "${n}" (this page must stay consistent)`);
// forbidden wording / names
for (const f of ['zaručíme', 'zaručujeme', 'nejlepší', 'doporučujeme', 'doporučíme', 'garantujeme']) if (new RegExp(f, 'i').test(mt)) e(`forbidden: ${f}`);
if (/[А-Яа-яЁё]/.test(mt)) e('Cyrillic on the Czech page');
if (errs.length) { console.error('✗ check-post-dental-serp-cs:\n' + errs.map((x) => '  - ' + x).join('\n')); process.exit(1); }
console.log('✓ check-post-dental-serp-cs: ok');
