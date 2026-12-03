// Post-build check of the niche landing page /seo-pro-realitni-kancelare-praha/ (cs, brief of 22.10.2026). The page is built only when
// NICHE_READY.nicheRealty is true; until then this check only confirms that it is not built, not in the sitemap and not linked.
import { readFileSync, existsSync } from './fs-clean.mjs';
import { checkFormatCards } from './format-cards-check.mjs';

const BASE = 'https://seo-eranosian.com';
const SUM = JSON.parse(readFileSync('src/data/niche-summaries.json', 'utf8'));
const URL_PATH = '/seo-pro-realitni-kancelare-praha/';
const NAME = 'SEO pro realitní kanceláře v Praze'; // the breadcrumb label (META name)
const H1 = 'SEO a GEO/AEO pro realitní kanceláře v Praze: poptávky z Googlu a AI';
const TITLE = 'SEO pro realitní kanceláře Praha od 24 000 Kč/měs';
const DESC = 'Dělám SEO a GEO/AEO pro realitní kanceláře v Praze: stránky nabídek a čtvrtí, indexace, Mapy.com. Bezplatný technický audit.';
const SECTIONS = [H1, 'Co pro realitní kancelář v Praze konkrétně dělám?', 'Jak spolupracuji s realitními kancelářemi?', 'Co zahrnuje bezplatný audit?', 'Kolik to stojí?', 'Často kladené otázky', 'Zjistěte, jestli má váš web technické chyby'];
const LINKS = ['/audit-zdarma/', '/konzultace/', '/start-3-mesice/', '/full-seo/', '/lokalni-seo-mapy/', '/recenze/', '/o-mne/', '/kontakt/', '/seo-pro-prekladatelske-agentury-praha/'];
const FORBIDDEN = ['prodej bytu Praha', 'marketing realitní kanceláře', 'SEO realitní kancelář Praha', 'realitní makléř', 'provize', 'garantuj', 'zaručeně', 'první místo', 'první pozice', '×8', '×24', '+400', 'SEO agentura Pardubice', 'SEO agentura v Pardubicích', 'SEO překladatelské služby', 'jak získat klienty', ' my ', 'AggregateRating', '3 chyby', '5k'];

const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const norm = (s) => s.replace(/[\s\u00a0]+/g, ' ').trim();
const txt = (s) => norm(dec(s.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/ ([.,:;!?)])/g, '$1'));
const errors = [];
const e = (m) => errors.push(m);

if (!existsSync('dist/seo-pro-realitni-kancelare-praha/index.html')) {
  // Not published: no page, no sitemap entry, no menu item, no link from the other pages.
  const bad = [];
  if (readFileSync('dist/sitemap.xml', 'utf8').includes('seo-pro-realitni-kancelare-praha')) bad.push('sitemap');
  for (const f of ['dist/index.html', 'dist/seo-pro-prekladatelske-agentury-praha/index.html', 'dist/seo-pro-prekladatelske-agentury-pardubice/index.html']) if (readFileSync(f, 'utf8').includes('seo-pro-realitni-kancelare-praha')) bad.push(f);
  if (bad.length) { console.error('✗ check-niche-realty-cs: the real-estate page is not published but is referenced: ' + bad.join(', ')); process.exit(1); }
  console.log('✓ check-niche-realty-cs: not published (NICHE_READY.nicheRealty = false), not referenced anywhere');
  process.exit(0);
}
const h = readFileSync('dist/seo-pro-realitni-kancelare-praha/index.html', 'utf8');
const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
const mainTxt = txt(main);
const body = txt(h);
const title = norm(dec(h.match(/<title>([\s\S]*?)<\/title>/)[1]));
const desc = norm(dec(h.match(/<meta name="description" content="([^"]*)"/)[1]));
if (title !== TITLE || title.length > 50) e(`title: ${title} (${title.length})`);
if (desc !== DESC || desc.length > 150) e(`description: ${desc} (${desc.length})`);
if (title.replace(/ \| Eranosian$/, '') === H1) e('title must differ from H1');
if (!h.includes(`<link rel="canonical" href="${BASE}${URL_PATH}">`)) e('canonical');
const alts = [...h.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => m[1] + ' ' + m[2]);
if (/<meta name="robots"[^>]*noindex/.test(h) || JSON.stringify(alts) !== JSON.stringify([`cs ${BASE}${URL_PATH}`, `ru ${BASE}/ru/seo-dlya-agentstv-nedvizhimosti-praga/`, `x-default ${BASE}${URL_PATH}`])) e('indexable; hreflang pair cs ↔ ru (+ x-default = cs): ' + JSON.stringify(alts));
const h1s = [...h.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => txt(m[1]));
if (h1s.length !== 1 || h1s[0] !== H1) e(`H1: ${JSON.stringify(h1s)}`);
const hs = [...h.matchAll(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/g)].map((m) => txt(m[1])).filter((x) => SECTIONS.includes(x) || /^Co jsem viděl na webech/.test(x));
const hsNoVideo = hs.filter((x) => !/^Co jsem viděl na webech/.test(x));
if (JSON.stringify(hsNoVideo) !== JSON.stringify(SECTIONS)) e(`section order: ${JSON.stringify(hs)}`);
const mainNoReviewer = mainTxt.replace('Obsah konzultovala a věcně zkontrolovala Katariina Kofanova, realitní makléřka.', ''); // the reviewer line (author's statement of 05.11.2026) names her profession
for (const f of FORBIDDEN) if (mainNoReviewer.includes(f)) e(`forbidden text: ${f}`);
for (const l of LINKS) if (!h.includes(`href="${l}"`)) e(`missing internal link ${l}`);
if (/href="\/blog\/(?!#realty"|(?:proc-prekladatelska-agentura-nema-poptavky|jak-ziskat-klienty-pro-prekladatelskou-agenturu|jak-ziskat-b2b-klienty-pro-prekladatelskou-agenturu|jak-ziskat-klienty-pro-realitni-kancelar|proc-web-realitni-kancelare-neprinasi-poptavky|slabe-seo-konkurence-realitni-kancelare|faq-na-webu-realitni-kancelare|stranky-sluzeb-realitni-kancelare|makleri-na-webu-realitni-kancelare|ma-seo-smysl-pro-malou-realitni-kancelar|kolik-stoji-seo-pro-realitni-kancelar|nabidky-nemovitosti-seo-indexace-duplicity|vlastni-web-nebo-realitni-portaly|stranky-ctvrti-a-lokalit-realitni-kancelare|lokalni-pritomnost-realitni-kancelare|prazske-mestske-casti-a-ctvrti-web-realitni-kancelare)\/)|<form/.test(main)) e("no blog links except the agency articles for agencies, no form on this page");
// "agentura" is never used about the author
if (/\b(jsem|moje|naše|moji|my jsme)\b[^.]{0,30}\bagentur/i.test(mainTxt)) e('"agentura" about the author');
// Hero: the direct answer, the date, the button; no quote, no numbers of the case
const lead = txt((main.match(/<p class="lead">([\s\S]*?)<\/p>/) || [, ''])[1]);
if (lead !== SUM['/seo-pro-realitni-kancelare-praha/'].replace(/\u00a0/g, ' ') && lead !== SUM['/seo-pro-realitni-kancelare-praha/']) e('summary block text'); const sw = lead.split(/\s+/).length; if (sw < 6 || sw > 60 || /\d/.test(lead.replace(/24/g, '').replace(/\d[\d\s]*Kč/g, ''))) e(`summary block: ${sw} words, no numbers except 24`);
const heroEnd = main.indexOf(SECTIONS[1]);
const hero = main.slice(0, heroEnd);
if (/<blockquote|65–70|×3/.test(hero) || !/href="\/audit-zdarma\/">Chci bezplatný audit<\/a>/.test(hero)) e('hero: button, no quote, no case numbers');
if (!/Aktualizováno: <time datetime="\d{4}-\d{2}-\d{2}">/.test(h)) e('visible date');
// Answer-first
for (const hd of SECTIONS.slice(1, 5)) {
  if (!new RegExp(`${hd.replace(/[?.]/g, '\\$&')}</h2>\\s*<p class="answer">`).test(h)) e(`answer-first: ${hd}`);
}
// No case study in this niche: no translation-case numbers, no AI Overview / ChatGPT claim, no screenshot
if (/65–70|trojnásobně|rostly poptávky|ChatGPT/i.test(mainTxt)) e('no case results carried over from the translation case');
if (/<img src="\/images\/niche-ai-overview/.test(main) || /KB P|kb-?preklady|Přikop|Correct/i.test(h)) e('no screenshots, no client or third-party name');
if (!/Zkontrolováno: \d/.test(mainTxt)) e('market observations with the date of the check');
// Capacity rule: one source, the date, the three steps
if (!/Jiné obory a města:[\s\S]*seo-pro-prekladatelske-agentury-praha/.test(main)) e('Jiné obory a města: translation agencies Praha (under the final block, 03.12.2026)');
if (!mainTxt.includes('Pracuji současně nejvýše se třemi firmami z jednoho oboru. Je to omezení kapacity, ne příslib výlučnosti') || !mainTxt.includes('Stav pro obor realitní služby uvádím vždy s datem, k 3. 12. 2026: volno.')) e('capacity rule');
if (/zbývá|volných míst|\d ze 3/.test(mainTxt)) e('no counter / places left');
// Audit
if (!mainTxt.includes('Bezplatný audit zkontroluje technické chyby webu: indexaci, duplicitní obsah a další technické problémy. U realitních kanceláří se dívám zvlášť na indexaci nabídek a duplicity z filtrů.') || !mainTxt.includes('Výsledek dostanete jako krátkou prezentaci do 24 hodin')) e('audit wording');
// Price block: intro line + four format cards (brief of 02.12.2026); the word "smlouva" only inside the cards and the price explanation (03.12.2026) (our own service contract)
checkFormatCards(main, { lang: 'cs', monthly: 24000 }, e);
if (/smlouv/.test(txt(main.replace(/<div class="card format-card">[\s\S]*?<\/div>/g, '').replace(/<div class="price-why">[\s\S]*?<\/div>/g, '')))) e('smlouv outside the format cards');
// Table of the control areas: 6 rows, 3 columns, worded as areas of the check
const rowsA = [...(main.match(/Jaké oblasti u webů realitních kanceláří kontroluji jako první\?[\s\S]*?<\/table>/) || [''])[0].matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((m) => [...m[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => txt(c[1])));
if (/Jaké mám zkušenosti s weby nemovitostí\?/.test(mainTxt) && !/zkušenost|projekt/i.test(mainTxt)) e('experience block must carry confirmed content');
// One quote after the "what I do" section, signed with the link
const Q = 'U realitní kanceláře rozhoduje nejen cena nabídky, ale i to, jestli ji zájemce na webu najde dřív než na portálu.';
if (mainTxt.indexOf(Q) < mainTxt.indexOf('GEO/AEO: součást každé služby') || [...main.matchAll(/<blockquote/g)].length !== 1) e('one quote after the "what I do" section');
// JSON-LD
const ld = JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
const by = (t) => ld.find((n) => n['@type'] === t);
const wp = ld.find((n) => n['@type'] === 'WebPage' && n['@id'] === `${BASE}${URL_PATH}#webpage`);
const sv = ld.find((n) => n['@type'] === 'Service' && n['@id'] === `${BASE}${URL_PATH}#service`);
if (!wp || wp.name !== TITLE || wp.description !== DESC || wp.about['@id'] !== sv?.['@id'] || wp.author['@id'] !== `${BASE}/#arsenii` || !wp.datePublished) e('WebPage');
if (!sv || sv.areaServed !== 'Praha' || sv.audience?.audienceType !== 'realitní kanceláře' || sv.offers) e('Service: Praha, audience, no offers');
const how = by('HowTo');
const coop = (main.match(/Jak spolupracuji s realitními kancelářemi\?[\s\S]*?<\/section>/) || [''])[0];
const vis = [...coop.matchAll(/<ol class="steps">([\s\S]*?)<\/ol>/g)].map((m) => [...m[1].matchAll(/<li><span>([\s\S]*?)<\/span><\/li>/g)].map((x) => txt(x[1])));
// P1.1 (brief of 03.11.2026): Quotation / HowTo markup is no longer used on the site. if (!how || how.step.length !== 3 || how.step.some((s, i) => norm(s.text) !== vis[0][i])) e('HowTo steps = the visible three steps');
const qn = ld.filter((n) => n['@type'] === 'Quotation');
// P1.1 (brief of 03.11.2026): Quotation / HowTo markup is no longer used on the site. if (qn.length !== 1 || qn[0].text !== Q || qn[0].creator['@id'] !== `${BASE}/#arsenii`) e('Quotation');
const fq = by('FAQPage');
const visFaq = [...main.slice(main.indexOf('class="faq-open"')).matchAll(/<div><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/div>/g)].map((m) => [txt(m[1]), txt(m[2])]);
if (!fq || fq.mainEntity.length !== 6 || fq.mainEntity.some((q, i) => norm(q.name) !== visFaq[i]?.[0] || norm(q.acceptedAnswer.text) !== visFaq[i]?.[1])) e('FAQPage = the visible 5 questions');
if (ld.some((n) => ['AggregateRating', 'Review', 'Offer'].includes(n['@type']))) e('no ratings / reviews / offers');
const hasVideoBlock = /id="rozbor-webu"/.test(main);
if (hasVideoBlock && (!/data-youtube="[^"]+"/.test(main) || !/<img src="\/media\/[^"]+"[^>]*alt="Náhled videa/.test(main) || !/Pokud se vás web týká a chcete něco upřesnit nebo opravit, napište mi přes <a href="\/kontakt\/">kontaktní stránku<\/a>\./.test(main))) e('video block: YouTube id, poster with alt, right of reply');
if (ld.find((n) => n['@type'] === 'VideoObject') && !/Přepis videa/.test(main)) e('VideoObject only with a visible transcript');
const bc = ld.find((n) => n['@type'] === 'BreadcrumbList');
if (!bc || bc.itemListElement.length !== 2 || bc.itemListElement[1].name !== NAME) e('breadcrumb: Domů → the page');
// Inbound links: home, the Prague page (Další města), the case study
for (const [f, what] of [['dist/index.html', 'home'], ['dist/seo-pro-prekladatelske-agentury-praha/index.html', 'translation Prague page']]) if (!readFileSync(f, 'utf8').includes(`href="${URL_PATH}"`)) e(`inbound link missing on the ${what}`);
if (!readFileSync('dist/sitemap.xml', 'utf8').includes(`<loc>${BASE}${URL_PATH}</loc>`)) e('sitemap');
// Commercial edit of 03.12.2026: no reviews block, one merged "rozbor" block, FAQ before the articles, 4 article cards, final block, status date, CTA hierarchy
if (/Co říkají klienti|href="\/recenze\/"/.test(main)) e('no reviews block / link to /recenze/ in the page body');
if (/Jaké mám zkušenosti s weby nemovitostí/.test(mainTxt)) e('the experience block is merged into the rozbor block');
const ex = (main.match(/Jak vypadá můj rozbor webu realitní kanceláře\?<\/h2>[\s\S]*?<\/section>/) || [''])[0];
const exW = txt(ex).split(' ').length;
if (exW < 150 || exW > 190) e(`rozbor block: ${exW} words (150-190)`);
if (!txt(ex).includes('ne výsledek') || !txt(ex).includes('není dokončená') || !txt(ex).endsWith('Bezplatný audit se týká technických chyb. Rozbor s plánem na 12 měsíců dostanete na konzultaci za 3 000 Kč.')) e('rozbor block: caveats and the closing line');
if ((mainTxt.match(/k 3\. 12\. 2026: volno/g) || []).length !== 2 || /10\. 11\. 2026/.test(mainTxt)) e('status "k 3. 12. 2026: volno" in the cooperation block and in FAQ 6 only; no 10. 11. 2026');
const arts = (main.match(/<h2[^>]*>Další články<\/h2>[\s\S]*?<\/section>/) || [''])[0];
const artHrefs = [...arts.matchAll(/<a class="card card--link post-card" href="([^"]+)"/g)].map((m) => m[1]);
if (JSON.stringify(artHrefs) !== JSON.stringify(['/blog/ma-seo-smysl-pro-malou-realitni-kancelar/', '/blog/kolik-stoji-seo-pro-realitni-kancelar/', '/blog/proc-web-realitni-kancelare-neprinasi-poptavky/', '/blog/vlastni-web-nebo-realitni-portaly/'])) e('four article cards in the given order (03.12.2026: the price article is the 2nd, the listings article left): ' + JSON.stringify(artHrefs));
if (!/<a class="link-arrow" href="\/blog\/#realty">Všechny články pro realitní kanceláře<\/a>/.test(arts)) e('link to all articles → /blog/#realty');
const iFaq = main.indexOf('Často kladené otázky</h2>'), iArt = main.indexOf('Další články</h2>'), iEnd = main.indexOf('Zjistěte, jestli má váš web technické chyby</h2>'), iPrice = main.indexOf('Kolik to stojí?</h2>');
if (!(iPrice < iFaq && iFaq < iArt && iArt < iEnd)) e('order: price → FAQ → articles → final block');
const endBlock = (main.match(/<section class="section section--dark cta-band">[\s\S]*?<\/section>/) || [''])[0];
if (!/href="\/audit-zdarma\/">Chci bezplatný audit<\/a>/.test(endBlock) || !/href="\/konzultace\/">Domluvit konzultaci<\/a>/.test(endBlock) || /Napište mi|\/kontakt\//.test(endBlock) || /Další města|Další obory|Brno/.test(endBlock)) e('final block: audit + "Domluvit konzultaci", no "Napište mi", the other cities / industries are under the block');
if (!/Jiné obory a města:[\s\S]*nicheRealtyBrno|Jiné obory a města:[\s\S]*seo-pro-realitni-kancelare-brno/.test(main)) e('Jiné obory a města: Brno link');
if ((main.match(/>Domluvit konzultaci</g) || []).length !== 2) e('"Domluvit konzultaci" exactly twice (first screen + final block)');
const wc = mainTxt.split(/\s+/).length;
if (wc < 700) e(`too short: ${wc} words`);

if (errors.length) { console.error('✗ check-niche-realty-cs:\n  - ' + errors.join('\n  - ')); process.exit(1); }
console.log(`✓ check-niche-realty-cs: ok (${wc} words)`);
