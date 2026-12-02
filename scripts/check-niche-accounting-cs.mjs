// Post-build check of the niche landing page /seo-pro-ucetni-kancelare-praha/ (cs, brief of 23.10.2026): meta, section order, answer-first, the two tables, the checklist, no prices,
// no search volumes, no guarantees, no "agentura" about the author, FAQ = JSON-LD, no Offer / Quotation / video / HowTo, hreflang pair with the Russian page (since 31.10.2026), inbound links.
import { readFileSync } from './fs-clean.mjs';
import { readFileSync as rawRead } from 'node:fs';

const BASE = 'https://seo-eranosian.com';
const SUM = JSON.parse(readFileSync('src/data/niche-summaries.json', 'utf8'));
const URL_PATH = '/seo-pro-ucetni-kancelare-praha/';
const NAME = 'SEO pro účetní kanceláře v Praze'; // the breadcrumb label (META name)
const H1 = 'SEO a GEO/AEO pro účetní kanceláře v Praze: poptávky z Googlu a AI';
const TITLE = 'SEO pro účetní kanceláře Praha od 15 000 Kč/měs';
const DESC = 'Dělám SEO a GEO/AEO pro účetní kanceláře v Praze: stránky služeb, FAQ a struktura webu. Bezplatný audit technických chyb.';
const SECTIONS = [H1, 'Co klienty účetních trápí nejvíc?', 'Čím se klienti z vyhledávání liší od klientů z reklamy?', 'Jak spolupráce vypadá?', 'Kolik to stojí?', 'Co jsem zjistil na webech účetních kanceláří?', 'Pro koho SEO dává smysl a pro koho ne?', 'Časté otázky', 'Chcete vědět, jaké technické chyby má váš web?'];
const LINKS = ['/audit-zdarma/', '/konzultace/', '/start-3-mesice/', '/full-seo/', '/lokalni-seo-mapy/', '/seo-a-geo/', '/o-mne/'];
const BRNO_READY = /nicheAccountingBrno: true/.test(readFileSync('src/i18n/routes.ts', 'utf8').split('NICHE_READY =')[1].split('\n')[0]); // the prices appear on both pages once the Brno page is published
const FORBIDDEN = ['více klientů', 'garantovaně', 'za 24 hodin', 'top 1', 'první místo', 'SEO agentur', 'Max 3', ...(BRNO_READY ? [] : ['Kč']), 'Sklik:', ' my ', 'AggregateRating', 'reels', 'rilsu', 'reel'];

const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const norm = (s) => s.replace(/[\s\u00a0]+/g, ' ').trim();
const txt = (s) => norm(dec(s.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/ ([.,:;!?)])/g, '$1').replace(/\( /g, '('));
const errors = [];
const e = (m) => errors.push(m);

const h = readFileSync('dist/seo-pro-ucetni-kancelare-praha/index.html', 'utf8');
const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
const mainTxt = txt(main);
const title = norm(dec(h.match(/<title>([\s\S]*?)<\/title>/)[1]));
const desc = norm(dec(h.match(/<meta name="description" content="([^"]*)"/)[1]));
if (title !== TITLE || title.length > 50) e(`title: ${title} (${title.length})`);
if (desc !== DESC || desc.length > 150) e(`description: ${desc} (${desc.length})`);
if (title.replace(/ \| Eranosian$/, '') === H1) e('title must differ from H1');
if (/více klientů|garantovaně|za 24 hodin/i.test(title + ' ' + desc)) e('no "více klientů / garantovaně / za 24 hodin" in the meta');
if (!h.includes(`<link rel="canonical" href="${BASE}${URL_PATH}">`)) e('canonical');
const alts = [...h.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => m[1] + ' ' + m[2]);
if (/<meta name="robots"[^>]*noindex/.test(h) || JSON.stringify(alts) !== JSON.stringify([`cs ${BASE}${URL_PATH}`, `en ${BASE}/en/seo-for-accounting-firms-prague/`, `ru ${BASE}/ru/seo-dlya-buhgalterskih-kompanij-praga/`, `x-default ${BASE}${URL_PATH}`])) e('indexable; hreflang cs ↔ en ↔ ru (+ x-default = cs; the English page since 28.11.2026)');
const h1s = [...h.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => txt(m[1]));
if (h1s.length !== 1 || h1s[0] !== H1) e(`H1: ${JSON.stringify(h1s)}`);
const hs = [...h.matchAll(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/g)].map((m) => txt(m[1])).filter((x) => SECTIONS.includes(x));
if (JSON.stringify(hs) !== JSON.stringify(SECTIONS)) e(`section order: ${JSON.stringify(hs)}`);
for (const f of FORBIDDEN) if (mainTxt.includes(f)) e(`forbidden text: ${f}`);
for (const l of LINKS) if (!h.includes(`href="${l}"`)) e(`missing internal link ${l}`);
if (/href="\/(?:en\/|ru\/)?blog\/(?!(?:jak-ziskat-klienty-pro-ucetni-kancelar|proc-web-ucetni-kancelare-neprinasi-poptavky|ma-seo-smysl-pro-malou-ucetni-kancelar|lokalni-pritomnost-ucetni-kancelare|stranky-sluzeb-ucetni-kancelare|jak-dlouho-trva-seo-pro-ucetni-kancelar|slabe-seo-konkurence-ucetni-kancelare)\/")|<form|\/seo-pro-prekladatelske|\/seo-pro-realitni/.test(main)) e('no blog links, no form, no links to the other niche landing pages');
if (/\b(jsem|moje|naše|moji|my jsme)\b[^.]{0,30}\bagentur/i.test(mainTxt)) e('"agentura" about the author');
if (/GEO(?!\/AEO)/.test(mainTxt)) e('"GEO" only together with AEO');
if (!/Aktualizováno: <time datetime="\d{4}-\d{2}-\d{2}">\d{1,2}\. \d{1,2}\. \d{4}<\/time>/.test(h)) e('visible date');
const lead = txt((main.match(/<p class="lead">([\s\S]*?)<\/p>/) || [, ''])[1]);
if (lead !== SUM['/seo-pro-ucetni-kancelare-praha/'].replace(/\u00a0/g, ' ') && lead !== SUM['/seo-pro-ucetni-kancelare-praha/']) e('summary block text'); const sw = lead.split(/\s+/).length; if (sw < 6 || sw > 60 || /\d/.test(lead.replace(/24/g, '').replace(/\d[\d\s]*Kč/g, ''))) e(`summary block: ${sw} words, no numbers except 24`);
const hero = main.slice(0, main.indexOf(SECTIONS[1]));
// 30.11.2026: consultation with a working accounting firm shown under the byline (only "consulted", no reward sentence until the author confirms it) and the three pains of the clients of accountants
if (!/Odborná konzultace: Informace o potřebách klientů účetních kanceláří a specifikách oboru byly doplněny na základě konzultace se společností <a href="https:\/\/isvik\.cz\/" target="_blank" rel="noopener">ISVIK Business Consulting \(isvik\.cz\)<\/a>, která poskytuje účetní služby v České republice\. Datum konzultace: 30\. 11\. 2026\./.test(hero) || /věcně zkontrolovala|nedostala odměnu/.test(mainTxt)) e('consultation line under the byline (the author\'s wording of 30.11.2026, no "checked", no reward sentence)');
const warm = (main.match(/Čím se klienti z vyhledávání liší od klientů z reklamy\?<\/h2>\s*<p class="answer">([\s\S]*?)<\/p>/) || [, ''])[1].replace(/<[^>]+>/g, '');
if (!warm.includes('Podle konzultace s ISVIK Business Consulting') || !warm.includes('často vstřícnější než z reklamy') || !warm.includes('nelze zaručit')) e('warm clients: attributed, hedged, no promise');
const pain = (main.match(/Co klienty účetních trápí nejvíc\?<\/h2>[\s\S]*?<\/section>/) || [''])[0];
if ((pain.match(/<li>/g) || []).length !== 3 || !pain.includes('Chybí zpětná vazba.') || !pain.includes('Cena.') || !pain.includes('Chyby v účetnictví.') || /půjčk|daňov|finančn\w+ úřad|zákon/i.test(pain)) e('three pains, no tax or legal statements');
if (!/href="\/audit-zdarma\/">Chci bezplatný audit<\/a>/.test(hero) || !/href="\/konzultace\/">Domluvit konzultaci<\/a>/.test(hero)) e('hero buttons');
for (const hd of SECTIONS.slice(1, 7)) if (!new RegExp(`${hd.replace(/[?.]/g, '\\$&')}</h2>\\s*<p class="answer">`).test(h)) e(`answer-first: ${hd}`);
// Tables: queries (header + 5), formats (header + 5 with a link in every row)
const tbl = (from) => [...(main.match(new RegExp(`${from.replace(/[?.]/g, '\\$&')}[\\s\\S]*?</table>`)) || [''])[0].matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((m) => [...m[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => txt(c[1])));
const t2 = tbl('Jak spolupráce vypadá?');
if (t2.length !== 6 || t2[0].join('|') !== 'Krok|Co obsahuje|Odkaz') e('formats table: header + 5 rows');
// Checklist of 6, the honest experience block, the capacity status
// 30.11.2026 (the author): no experience block where the niche has no own experience: nothing about experience and no case of another industry on this page
if (/Jaké mám zkušenosti|případov[áou]+ studi|jiného oboru|65–70 %/.test(mainTxt)) e('no experience block and no case of another industry');
if (!mainTxt.includes('Stav pro obor účetnictví k 31. 10. 2026: volno.') || /zbývá|\d ze 3/.test(mainTxt)) e('capacity status (volno, dated), no counter');
// 09.11.2026 (retro-audit P1 G): the query „účetní kancelář Praha“ is named in the dated sentence (confirmed by the author).
if (!mainTxt.includes('K 25. 10. 2026 jsem si na dotaz „účetní kancelář Praha“ prohlédl 16 webů účetních kanceláří. U 14 z nich chybí blog.') || !mainTxt.includes('U všech 16 webů chybí strukturovaná data')) e('observation block: 16 sites, 14 without a blog, dated');
// JSON-LD
const ld = JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
const by = (t) => ld.filter((n) => n['@type'] === t);
const wp = by('WebPage').find((n) => n['@id'] === `${BASE}${URL_PATH}#webpage`);
const sv = by('Service').find((n) => n['@id'] === `${BASE}${URL_PATH}#service`);
if (!wp || wp.name !== TITLE || wp.description !== DESC || wp.about['@id'] !== sv?.['@id'] || wp.author['@id'] !== `${BASE}/#arsenii` || !wp.datePublished) e('WebPage');
if (!sv || sv.areaServed !== 'Praha' || sv.serviceType !== 'SEO a GEO/AEO pro účetní kanceláře' || sv.offers) e('Service: Praha, serviceType, no Offer');
const fq = by('FAQPage')[0];
const visFaq = [...main.matchAll(/<div><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/div>/g)].map((m) => [txt(m[1]), txt(m[2])]);
if (!fq || fq.mainEntity.length !== 6 || fq.mainEntity.some((q, i) => norm(q.name) !== visFaq[i]?.[0] || norm(q.acceptedAnswer.text) !== visFaq[i]?.[1])) e('FAQPage = the visible 6 questions');
if (ld.some((n) => ['Offer', 'Quotation', 'VideoObject', 'HowTo', 'AggregateRating', 'Review'].includes(n['@type']))) e('no Offer / Quotation / video / HowTo / ratings / Review');
const bc = by('BreadcrumbList')[0];
if (!bc || bc.itemListElement.map((x) => x.name).join('|') !== `Domů|${NAME}`) e('breadcrumb: Domů → the page');
// Inbound links, sitemap
for (const [f, what] of [['dist/index.html', 'home'], ['dist/audit-zdarma/index.html', 'free audit page']]) if (!readFileSync(f, 'utf8').includes(`href="${URL_PATH}"`)) e(`inbound link missing on the ${what}`);
if (!readFileSync('dist/sitemap.xml', 'utf8').includes(`<loc>${BASE}${URL_PATH}</loc>`)) e('sitemap');
const wc = mainTxt.split(/\s+/).length;
if (wc < 450) e(`too short: ${wc} words`);

// 03.12.2026 (conversion pass): one idea in the lead, the prices in a line under the hero buttons, a compact contents block (6 items), the path line, no repeated "not in the audit" / "no deadline" sentences
{
  const mainRaw = (rawRead('dist/seo-pro-ucetni-kancelare-praha/index.html', 'utf8').match(/<main[\s\S]*?<\/main>/) || [''])[0];
  const hero2 = mainRaw.slice(0, mainRaw.indexOf('</section>'));
  if (!/<p class="muted small hero-price">Konzultace od 2\u00a0000\u00a0Kč, Full SEO pro účetní kanceláře od 15\u00a0000\u00a0Kč měsíčně\. Ostatní kroky vybíráte až po auditu\.<\/p>/.test(hero2)) e('hero price line');
  if (/od 2 000 Kč|od 15 000 Kč/.test(txt((main.match(/<div class="summary-box">[\s\S]*?<\/div>/) || [''])[0]))) e('prices must not stay in the lead');
  const hRaw = rawRead('dist/seo-pro-ucetni-kancelare-praha/index.html', 'utf8'); // the raw page (fs-clean drops the contents block)
  const toc = (hRaw.match(/<nav class="toc[\s\S]*?<\/nav>/) || [''])[0];
  const items = [...toc.matchAll(/<li><a href="#/g)].length;
  if (items < 5 || items > 6) e(`contents: ${items} items (5-6 expected)`);
  if (/Další články|Čím se klienti z vyhledávání/.test(toc)) e('contents: no articles / warm-clients items');
  if (!main.includes('<strong>Možný postup:</strong> bezplatný audit → konzultace nebo Start na 3 měsíce → Full SEO na rok.')) e('path line');
  if (/Žádný termín slíbit nemohu|Tyto body nejsou součástí bezplatného auditu/.test(main)) e('repeated disclaimers removed');
  if (/data-toc=/.test(h)) e('data-toc attribute must not reach the HTML');
}
if (errors.length) { console.error('✗ check-niche-accounting-cs:\n  - ' + errors.join('\n  - ')); process.exit(1); }
console.log(`✓ check-niche-accounting-cs: ok (${wc} words)`);
