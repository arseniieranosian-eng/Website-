// Check of the blog article /blog/slabe-seo-konkurence-zubni-ordinace/ (rewritten 15.11.2026 as a neutral observation "stomatologie v Praze", Google + Seznam): meta (Title 49, Description 128, H1 73),
// summary 56, direct answers (51/44/49/50/46/43), FAQ (38/50/44/55) = JSON-LD, the author's numbers, no old claims (14 webů, 31. 10. 2026 only in the update line, "Domněnkou", weak competition), no site names,
// the allowed links only (three Google pages, the landing page, the related articles), one CTA button, no Cyrillic.
import { readFileSync } from './fs-clean.mjs';
const errs = []; const e = (m) => errs.push(m);
const h = readFileSync('dist/blog/slabe-seo-konkurence-zubni-ordinace/index.html', 'utf8');
const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
const txt = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;| /g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const inl = (s) => txt(s.replace(/<[^>]+>/g, ''));
const title = txt(h.match(/<title>([\s\S]*?)<\/title>/)[1]);
const desc = h.match(/<meta name="description" content="([^"]*)"/)[1];
const h1 = txt((main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, ''])[1]);
if (title !== 'Stomatologie v Praze: co jsem zjistil | Eranosian' || title.length !== 49) e(`title ${title.length}`);
if (h1 !== 'Co jsem zjistil ve výsledcích Googlu a Seznamu pro „stomatologie v Praze“' || h1.length !== 73) e('H1');
if (desc.length !== 128 || !desc.startsWith('K 15. 11. 2026 jsem na Googlu a Seznamu prošel po 30 výsledcích')) e(`description ${desc.length}`);
if (!h.includes('<link rel="canonical" href="https://seo-eranosian.com/blog/slabe-seo-konkurence-zubni-ordinace/">')) e('canonical');
if ((h.match(/<link[^>]*rel="alternate"[^>]*hreflang="[^"]+"/g) || []).map((x) => x.match(/hreflang="([^"]+)"/)[1]).sort().join(',') !== 'cs,ru,x-default') e('hreflang: cs,ru,x-default (RU translation 19.12.2026)');
// 20.12.2026: the linkable-asset part (findings, method details, 4 charts, how to quote) was merged into this article; the last edit date is set by hand
if (!/Aktualizováno: <time datetime="2026-12-20">20\. 12\. 2026<\/time>/.test(h)) e('dates: 20. 12. 2026');
if (!main.includes('Aktualizace 20. 12. 2026: doplnil jsem souhrn, klíčová zjištění, metodiku, čtyři grafy a pokyny k citování.')) e('update line 20.12.2026');
if (!main.includes('Aktualizace 15. 11. 2026: původní pozorování z 31. 10. 2026 (14 webů) jsem nahradil širším vzorkem z Googlu a Seznamu.')) e('update line');
const lead = inl((main.match(/<p class="lead">([\s\S]*?)<\/p>/) || [, ''])[1]).split(' ').length;
if (lead !== 64) e(`summary ${lead}`);
const answers = [...main.matchAll(/<p class="answer">([\s\S]*?)<\/p>/g)].map((m) => inl(m[1]).split(' ').length);
if (answers.join() !== '28,51,44,49,50,23,46,43,20') e(`direct answers: ${answers}`);
const h2 = [...main.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => txt(m[1]));
if (h2.slice(0, -1).some((x) => !x.endsWith('?') && x !== 'Časté otázky') || h2.length !== 11) e(`H2: ${h2}`);
const faq = [...main.matchAll(/<h3>((?:(?!<h3>)[\s\S])*?)<\/h3><p>([\s\S]*?)<\/p>/g)].map((m) => [inl(m[1]), inl(m[2])]);
if (faq.length !== 4 || faq.map(([, a]) => a.split(' ').length).join() !== '38,50,44,55') e('FAQ 4 questions: 38/50/44/55');
const steps = [...main.matchAll(/<ol class="steps">([\s\S]*?)<\/ol>/g)];
if (steps.length !== 2 || (steps[0][1].match(/<li>/g) || []).length !== 5 || (steps[1][1].match(/<li>/g) || []).length !== 4) e('two numbered lists: 5 method steps (accordion) + 4 check steps');
const tables = [...main.matchAll(/<table[\s\S]*?<\/table>/g)].map((m) => m[0]);
if (tables.length !== 1) e('one table');
else {
  const rows = [...tables[0].matchAll(/<tr><th scope="row">([\s\S]*?)<\/th><td>([\s\S]*?)<\/td><td>([\s\S]*?)<\/td><\/tr>/g)].map((m) => [txt(m[2]), txt(m[3])].join('|'));
  if (rows.join(';') !== '7 / 1|3 / 0;12 / 3|8 / 1;17|11;2|1;0 / 2 / 2|0 / 1 / 5') e(`table: ${rows}`);
}
if ((main.match(/<blockquote/g) || []).length !== 1) e('one quote');
// D1: methodology line + chart (numbers = the table: 25/2/3 and 17/12/1), caption, aria-label with the numbers, no links inside, no libraries
if (!main.includes('Metodika a limity: jeden dotaz, jeden den, jedno zařízení (notebook, Praha); výsledky se mění podle osoby, polohy a času.') || main.indexOf('Metodika a limity') > main.indexOf('<blockquote') || main.indexOf('Metodika a limity') < main.indexOf('</table>')) e('methodology line after the table, before the quote');
const chart = (main.match(/<figure class="stack-chart">[\s\S]*?<\/figure>/) || [''])[0];
const segs = [...chart.matchAll(/<span class="stack-chart__seg stack-chart__seg--\d" style="flex: (\d+) 1 0">(\d+)<\/span>/g)].map((m) => +m[2]);
if (segs.join() !== '25,2,3,17,12,1' || (chart.match(/flex: (\d+) 1 0/g) || []).join() !== ['25', '2', '3', '17', '12', '1'].map((n) => `flex: ${n} 1 0`).join()) e(`chart numbers: ${segs}`);
if (!/aria-label="Složení 30 výsledků pro „stomatologie v Praze“, 15\. 11\. 2026: weby ordinací, katalogy, instituce \(Google a Seznam\)\. Google: weby ordinací 25, katalogy 2, instituce 3; Seznam: weby ordinací 17, katalogy 12, instituce 1\./.test(chart) || !chart.includes('Složení 30 výsledků pro „stomatologie v Praze“, 15. 11. 2026: weby ordinací, katalogy, instituce (Google a Seznam).') || /<a |<script|<img|<svg/.test(chart) || /výzkum|průzkum/i.test(chart)) e('chart caption / aria-label / no links');
let ld = [];
for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { const g = JSON.parse(m[1]); ld = ld.concat(g['@graph'] || [g]); }
const types = ld.map((x) => x['@type']);
if (types.some((t) => /Quotation|HowTo|Review|Rating|VideoObject|Product|Offer|LocalBusiness|ProfessionalService|MedicalBusiness|Dentist/.test(String(t))) || types.filter((t) => t === 'Person').length !== 1) e(`forbidden JSON-LD type: ${types}`);
const fp = ld.find((x) => x['@type'] === 'FAQPage');
if (!fp || JSON.stringify(fp.mainEntity.map((q) => [q.name, q.acceptedAnswer.text])) !== JSON.stringify(faq)) e('FAQPage must equal the visible FAQ');
const bp = ld.find((x) => x['@type'] === 'BlogPosting');
if (!bp || bp.inLanguage !== 'cs-CZ' || bp.headline !== h1 || bp.datePublished !== '2026-11-04' || bp.dateModified !== '2026-12-20' || bp.description !== desc) e('BlogPosting');
const wp = ld.find((x) => x['@type'] === 'WebPage');
if (!wp || wp.name !== 'Stomatologie v Praze: co jsem zjistil' || wp.dateModified !== '2026-12-20') e('WebPage');
const links = [...main.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1]).filter((l) => !l.startsWith('#'));
const okLinks = ['/o-mne/', 'mailto:arseniieranosian@gmail.com', 'https://developers.google.com/search/docs/appearance/ranking-systems-guide', 'https://developers.google.com/search/docs/crawling-indexing/url-structure', 'https://developers.google.com/search/docs/appearance/ai-features', '/kontakt/', '/seo-pro-zubni-ordinace-praha/', '/blog/jak-ziskat-pacienty-pro-zubni-ordinaci/', '/blog/faq-na-webu-zubni-ordinace/', '/blog/stomatologie-v-mapach-co-jsem-zjistil/', '/blog/stomatologie-v-brne-co-jsem-zjistil/'];
if (links.some((l) => !okLinks.includes(l)) || okLinks.some((l) => !links.includes(l)) || (main.match(/class="btn btn--primary/g) || []).length !== 1 || /<form/.test(main)) e(`links / one button: ${links}`);
const body = txt(main);
const UPD = /Aktualizace 15\. 11\. 2026: původní pozorování z 31\. 10\. 2026 \(14 webů\) jsem nahradil širším vzorkem z Googlu a Seznamu\./;
if (/\bTOP\b|nejlepší|slabé SEO|slabá konkurence|silný konkurent|Domněnkou|mezera na trhu|nikdo nemá|lépe než|snáz|rychleji|HowTo|(?<!ne)zaručuj(?!i)|Kč|volno|u 11 z 14/i.test(body.replace(UPD, ''))) e('forbidden word');
if (/Zoner|Dentist|Dentalni|Zdravotnictví|Znamylekar|ZnamyLekar|Doktor|Heureka|Firmy\.cz|Mapy\.com|Alza/i.test(body.replaceAll('Mapy.com', ''))) e('named site');
if (/14 webů|31\. 10\. 2026/.test(body.replace(UPD, ''))) e('old numbers outside the update line');
if (/[Ѐ-ӿ]/.test(body.replace('(rozhraní v ruštině)', ''))) e('Cyrillic in the Czech text');
for (const k of ['aktualizováno 10. 12. 2025', 'aktualizováno 21. 10. 2026']) if (!body.includes(k)) e(`source / date: ${k}`);
if (!body.includes('Autor studie nabízí SEO služby pro zubní ordinace. Studie je popisná a nehodnotí kvalitu jednotlivých webů.') || !body.includes('Našli jste chybu? Napište mi.') || body.indexOf('Autor studie nabízí SEO služby') > body.indexOf('Chcete, aby byl web vaší zubní ordinace')) e('K5 before CTA, K7');
const body0 = txt(main);
// 20.12.2026: the merged linkable-asset part: 7 findings with numbers, 3 bar charts + 1 SVG diagram with alt texts, the call for editors (exact) with the mailto, the disclosure of the brief
const fin = [...(main.match(/<ol class="serp-findings">([\s\S]*?)<\/ol>/) || [, ''])[1].matchAll(/<li>/g)].length;
if (fin !== 7 || !body0.includes('V obou vyhledávačích se objevilo jen 8 domén ze 46 různých (17 %).') || !body0.includes('Katalogy tvořily 12 z 30 výsledků na Seznamu (40 %) a 2 z 30 na Googlu (7 %).')) e('7 findings');
if ((main.match(/<div class="serp-chart__rows" role="img" aria-label="[^"]{20,}"/g) || []).length !== 3 || !/<svg class="serp-venn"[^>]*role="img"[\s\S]*?<title id="venn-title">[^<]+<\/title>\s*<desc id="venn-desc">[^<]{20,}<\/desc>/.test(main)) e('3 bar charts + SVG diagram with alt texts');
if (!/Data z této studie můžete citovat s odkazem na tuto stránku\. Pro komentář nebo doplňující data kontaktujte autora na <a href="mailto:arseniieranosian@gmail\.com">arseniieranosian@gmail\.com<\/a>\./.test(main.replace(/\u00a0/g, ' '))) e('call for editors + mailto');
if (!/<details class="serp-details">/.test(main) || !body0.includes('Měřeno skriptem') || !body0.includes('Posouzeno ručně') || !body0.includes('Bez katalogů')) e('method details');
if (errs.length) { console.error('✗ check-post-weak-seo-dental-cs:\n  - ' + errs.join('\n  - ')); process.exit(1); }
console.log(`✓ check-post-weak-seo-dental-cs: ok (answers ${answers})`);
