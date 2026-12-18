// Post-build check of /konzultace/ (cs) against its brief of 19.10.2026 and the brief of 17.12.2026 (prices 3 000 / 5 000 Kč, topic selector).
import { readFileSync } from './fs-clean.mjs';

const BASE = 'https://seo-eranosian.com';
const URL_PATH = '/konzultace/';
const H1 = 'SEO konzultace';
const SECTIONS = [H1, 'Kolik stojí SEO konzultace?', 'Pro koho je SEO konzultace vhodná?', 'Nevíte, co na konzultaci řešit?', 'Co je součástí SEO konzultace?', 'Jak probíhá SEO konzultace?', 'V jakých jazycích konzultace probíhá?', 'Konzultace, audit zdarma, nebo Start a Full SEO?', 'Co může SEO plán přinést?', 'Co říkají klienti?', 'Související články', 'Časté otázky o SEO konzultaci', 'Nezávazná poptávka', 'Další služby'];
const LINKS = ['/audit-zdarma/', '/start-3-mesice/', '/full-seo/', '/lokalni-seo-mapy/', '/seo-a-geo/', '/pripadove-studie/seo-prekladatelska-agentura-4-mesice/', '/recenze/', '/caste-dotazy/', '/ochrana-osobnich-udaju/'];
const FORBIDDEN = ['60–90', '60-90', 'Marketingové týmy', 'in-house', 'nahrávk', 'Jak probíhá spolupráce'];

const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
// Visible text only: <script> / <style> contents (incl. the JSON-LD itself) are removed first.
const txt = (s) => dec(s.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const errors = [];
const e = (m) => errors.push(m);

const h = readFileSync('dist/konzultace/index.html', 'utf8');
const body = txt(h);
const title = dec(h.match(/<title>([\s\S]*?)<\/title>/)[1]);
const desc = dec(h.match(/<meta name="description" content="([^"]*)"/)[1]);
if (title !== 'SEO konzultace — od 3 000 Kč za hodinu | Eranosian' || title.length < 35 || title.length > 55) e(`title: ${title} (${title.length})`);
if (desc.length < 120 || desc.length > 150) e(`description length ${desc.length}`);
if (title.replace(/ \| Eranosian$/, '') === H1) e('title must differ from H1');
if (!h.includes(`<link rel="canonical" href="${BASE}${URL_PATH}">`)) e('canonical must be the www URL');
if (!h.includes(`<meta property="og:url" content="${BASE}${URL_PATH}">`)) e('og:url must be the www URL');
if (/(?:href|content)="https:\/\/www\.seo-eranosian\.com/.test(h)) e('www absolute URL found: the canonical host is seo-eranosian.com');
for (const [l, p] of [['cs', URL_PATH], ['en', '/en/consulting/'], ['ru', '/ru/konsultacii/'], ['x-default', URL_PATH]]) {
  if (!h.includes(`hreflang="${l}" href="${BASE}${p}"`)) e(`hreflang ${l} -> ${p}`);
}
const h1s = [...h.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => txt(m[1]));
if (h1s.length !== 1 || h1s[0] !== H1) e(`H1: ${JSON.stringify(h1s)}`);
const hs = [...h.matchAll(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/g)].map((m) => txt(m[1])).filter((x) => SECTIONS.includes(x));
if (JSON.stringify(hs) !== JSON.stringify(SECTIONS)) e(`section order: ${JSON.stringify(hs)}`);
if (!body.includes('od 3 000 Kč · online nebo v Praze')) e('price badge missing');
for (const f of FORBIDDEN) if (body.includes(f)) e(`forbidden text: ${f}`);
for (const l of LINKS) if (!h.includes(`href="${l}"`)) e(`missing internal link ${l}`);
if (/<video|★|AggregateRating|ratingValue|VideoObject/.test(h)) e('video / stars / AggregateRating / VideoObject must not be on this page');
if (!/<table/.test(h)) e('comparison table must be HTML');
const rows = [...h.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((m) => [...m[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => txt(c[1])));
const EXPECT = [
  ['Varianta', 'Cena', 'Délka', 'Co dostanete'],
  ['Odpovím na vaše otázky', '3 000 Kč', '1 hodina', 'Odpovědi na vaše otázky k webu a SEO a krátké písemné shrnutí po hovoru'],
  ['Konzultace + audit webu', '5 000 Kč', 'Bez časového omezení', 'Audit webu a prezentace s akčním plánem na 12 měsíců do 2 pracovních dnů, poté konzultace, kde vše probereme a odpovím na vaše otázky'],
];
if (JSON.stringify(rows) !== JSON.stringify(EXPECT)) e(`table: ${JSON.stringify(rows)}`);

// Brief of 17.12.2026: the old consultation prices (2 000 Kč per hour; 3 000 Kč for the audit with a plan) are gone from the page; the audit price is 5 000 Kč now
if (/2[\s ]000/.test(body)) e('old price 2 000 found on the page');
if (/3[\s ]000 Kč s auditem|Konzultace za 3 000 Kč: podrobný/.test(body)) e('old audit price 3 000 found next to the audit variant');
// Topic selector (brief of 17.12.2026): seven checkboxes, seven preparation items (texts word for word), two format cards, no storage / network
const tp = (h.match(/Nevíte, co na konzultaci řešit\?<\/h2>[\s\S]*?<\/section>/) || [''])[0];
if (!/<h2[^>]*>Nevíte, co na konzultaci řešit\?<\/h2>\s*<p class="answer">Vyberte témata a ukážeme, co si připravit a který formát konzultace se hodí\.<\/p>/.test(h)) e('topic selector: H2 + subtitle');
const LABELS = ['Technické chyby webu', 'Obsah a klíčová slova', 'Redesign nebo migrace webu', 'Analýza konkurence', 'Mapy a místní SEO', 'Mezinárodní SEO a hreflang', 'GEO/AEO — viditelnost v AI odpovědích'];
const boxes = [...tp.matchAll(/<label class="topics__opt"><input type="checkbox"[^>]*><span>([^<]*)<\/span><\/label>/g)].map((m) => m[1]);
if (JSON.stringify(boxes) !== JSON.stringify(LABELS)) e(`topic checkboxes: ${JSON.stringify(boxes)}`);
if ([...tp.matchAll(/data-redesign="1"/g)].length !== 1) e('exactly one redesign topic');
const PREP = ['Připravte si přístupy do Google Search Console a GA4.', 'Vypište 3–5 klíčových slov, na která chcete být vidět.', 'Popište aktuální stav webu a plánované změny.', 'Vypište 3–5 přímých konkurentů (URL).', 'Zkontrolujte, zda máte Google Business Profil a profil na Firmy.cz.', 'Připravte si seznam jazykových verzí webu a cílových zemí.', 'Popište, ve kterých AI nástrojích chcete být vidět (ChatGPT, Gemini, Perplexity aj.).'];
const preps = [...tp.matchAll(/<li data-prep="[a-z]+"[^>]*>([^<]*)<\/li>/g)].map((m) => m[1]);
if (JSON.stringify(preps) !== JSON.stringify(PREP)) e(`preparation items: ${JSON.stringify(preps)}`);
for (const f of ['Pro vaše témata stačí konzultace za 3 000 Kč.', 'Konzultace za 3 000 Kč', 'Hodinová konzultace online nebo v Praze. Na konci dostanete krátké písemné shrnutí.', 'Doporučuje se konzultace s auditem a plánem za 5 000 Kč.', 'Konzultace s auditem a plánem za 5 000 Kč', 'Bez časového limitu. Audit webu a akční plán na 12 měsíců do 2 pracovních dnů, poté společný hovor.', 'Orientační doporučení — konkrétní formát zvolíme po seznámení s vaším webem.', 'Co si připravit', 'Začít znovu']) if (!txt(tp).includes(f)) e(`topic selector text: ${f}`);
if ([...tp.matchAll(/<a class="btn btn--primary" href="#form"[^>]*>Mám zájem o konzultaci<\/a>/g)].length !== 2) e('two "Mám zájem o konzultaci" buttons to #form');
if (!h.includes('Pro výběr témat vypněte blokování skriptů nebo se podívejte na přehled služeb níže.')) e('noscript text');
const tpScript = (tp.match(/<script[\s\S]*?<\/script>/) || [''])[0];
if (!tpScript || /fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|document\.cookie|gtag|dataLayer|WebSocket/.test(tpScript)) e('topic selector: no network / storage / analytics');
if (/zaručíme|získáte klienty|zvýšíme návštěvnost|nejlepší volba|placeno za výsledek|DPH|VAT/i.test(txt(tp))) e('topic selector: forbidden wording');
if (/Kč/.test(txt(tp).replace(/3 000 Kč|5 000 Kč/g, ''))) e('topic selector: only the two consultation prices');

const ld = JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
const by = (t) => ld.find((n) => n['@type'] === t);
const wp = by('WebPage'), sv = by('Service'), fq = by('FAQPage'), bc = by('BreadcrumbList'), ht = by('HowTo');
if (wp.name !== title) e('WebPage.name != <title>');
if (wp.description !== desc) e('WebPage.description != meta description');
if (wp.inLanguage !== 'cs') e('inLanguage');
const date = h.match(/Aktualizováno: <time datetime="([^"]+)">([^<]+)<\/time>/);
if (!date || date[1] !== wp.dateModified) e(`dateModified ${wp.dateModified} != visible ${date && date[1]}`);
if (!body.includes(sv.description)) e('Service.description not visible');
if (sv.name !== H1) e('Service.name');
// 17.12.2026: the page text says the consultation is held in Ukrainian too, so "uk" is listed.
if (JSON.stringify(sv.availableLanguage) !== '["cs","en","ru","uk"]') e('availableLanguage');
const [o1, o2] = sv.offers;
if (sv.offers.length !== 2 || o1.priceCurrency !== 'CZK' || o2.priceCurrency !== 'CZK') e('two CZK offers expected');
const ps = o1.priceSpecification;
if (!ps || ps.price !== '3000' || ps.priceCurrency !== 'CZK' || ps.referenceQuantity.value !== 1 || ps.referenceQuantity.unitCode !== 'HUR' || 'price' in o1) e('offer 1 must be 3000 CZK per 1 HUR via priceSpecification');
if (o2.price !== '5000' || 'priceSpecification' in o2) e('offer 2 must be price 5000');
for (const o of sv.offers) if (!body.includes(o.name) || !body.includes(o.description)) e(`offer not visible verbatim: ${o.name}`);
if (/€|EUR/.test(JSON.stringify(ld))) e('no euro in JSON-LD');
const cat = sv.hasOfferCatalog;
const lis = (h.match(/<h2[^>]*>Co je součástí SEO konzultace\?<\/h2>\s*<ul class="checks">([\s\S]*?)<\/ul>/) || [, ''])[1];
const incl = [...lis.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => txt(m[1]).replace(/ ([:,.])/g, '$1'));
if (!body.includes(cat.name) || cat.itemListElement.length !== 6 || incl.length !== 6) e('OfferCatalog / included list must have 6 items');
else cat.itemListElement.forEach((i, k) => { if (!incl[k].toLowerCase().includes(i.itemOffered.name.toLowerCase())) e(`catalog item ${k + 1} not in visible list: ${i.itemOffered.name}`); });
if (fq.mainEntity.length !== 6 || !fq.mainEntity.every((q) => body.includes(q.name) && body.includes(q.acceptedAnswer.text))) e('6 FAQ Q/A not visible verbatim');
const langAns = fq.mainEntity.at(-1).acceptedAnswer.text;
if (!new RegExp(`V jakých jazycích konzultace probíhá\\?</h2>\\s*<p class="answer">${langAns}</p>`).test(h)) e('language block must repeat the FAQ answer verbatim, right under its heading');
if (bc['@id'] !== wp.breadcrumb['@id'] || bc.itemListElement.map((i) => i.name).join(' > ') !== 'Domů > SEO konzultace' || bc.itemListElement.at(-1).item) e('breadcrumb');
// P1.1 (brief of 03.11.2026): Quotation / HowTo markup is no longer used on the site. if (!ht || ht.step.length !== 4) e('HowTo: expected 4 steps');
else {
  const ol = [...(h.match(/<ol class="steps[^>]*>([\s\S]*?)<\/ol>/) || [, ''])[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => txt(m[1]));
// P1.1 (brief of 03.11.2026): Quotation / HowTo markup is no longer used on the site. ht.step.forEach((st, i) => { if (ol[i] !== st.text || st.name !== `Krok ${i + 1}`) e(`step ${i + 1} in <ol> != HowToStep ("${ol[i]}")`); });
}
if (sv.provider['@id'] !== by('Person')['@id']) e('provider must reference Person');
const rel = (sv.isRelatedTo ?? []).map((r) => r['@id']);
for (const p of ['/start-3-mesice/', '/full-seo/']) if (!rel.includes(`${BASE}${p}#service`)) e(`isRelatedTo ${p}`);
for (const [hd, ans] of [['Kolik stojí SEO konzultace?', 'SEO konzultace stojí 3 000 Kč za hodinu, nebo 5 000 Kč'], ['V jakých jazycích konzultace probíhá?', 'Konzultace probíhá v češtině, angličtině, ruštině a ukrajinštině']]) {
  if (!new RegExp(`${hd.replace(/[?.]/g, '\\$&')}</h2>\\s*<p class="answer">${ans}`).test(h)) e(`answer-first: ${hd}`);
}
// The shared 50 000 Kč / 15 000 Kč come from one source
if (!body.includes('Start na 3 měsíce (50 000 Kč)') || !body.includes('Full SEO na rok (od 15 000 Kč měsíčně)')) e('package prices in the comparison block');

// Related articles: seven cards with covers (choosing the first step, SEO audit, advertising, redesign, SEO before a redesign, choosing an SEO specialist, 12-month SEO plan)
const ra = (h.match(/Související články<\/h2>[\s\S]*?<\/section>/) || [''])[0];
if ([...ra.matchAll(/<a class="card card--link post-card" href="\/blog\/[a-z0-9-]+\/"[^>]*>\s*<img class="post-card-img"/g)].length !== 7 || !ra.includes('/blog/seo-plan-na-12-mesicu/') || !ra.includes('/blog/jak-vybrat-seo-specialistu/') || !ra.includes('/blog/redesign-webu-seo-pred-spustenim/') || !ra.includes('/blog/audit-konzultace-nebo-start/')) e('related articles: seven cards with covers (choosing the first step, SEO audit, advertising, redesign, SEO before a redesign, choosing an SEO specialist, 12-month SEO plan)');
if (errors.length) {
  console.error(`\nCzech consulting page check failed (${errors.length}):\n- ` + errors.join('\n- '));
  process.exit(1);
}
console.log('Czech consulting page check passed: cs.');
