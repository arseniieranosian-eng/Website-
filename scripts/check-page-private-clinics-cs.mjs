// Check of /seo-pro-soukrome-kliniky-praha/ (brief of 22.12.2026, task B): meta (Title <= 50, Description <= 130, no price in the Title), one H1, answers under H2 and FAQ 40-60 words, 6 FAQ = JSON-LD,
// no hreflang pair, no forbidden words / clinic names, the interactive block (6 checkboxes, none checked, aria-live, noscript, no network / storage / analytics, no CTA button inside),
// JSON-LD (WebPage, BreadcrumbList, FAQPage, Person, ProfessionalService, Service, Offer), the footer link on Czech pages, the prices equal to the shared sources, no placeholder text.
import { readFileSync, existsSync } from 'node:fs';
const errs = [];
const e = (m) => errs.push(m);
const URL_PATH = '/seo-pro-soukrome-kliniky-praha/';
const f = `dist${URL_PATH}index.html`;
if (!existsSync(f)) { console.error('✗ check-page-private-clinics-cs: page missing'); process.exit(1); }
const nb = (s) => s.replace(/\u00a0|&nbsp;/g, ' ');
const html = readFileSync(f, 'utf8');
const txt = (s) => s.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|\u00a0/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const wc = (s) => s.split(' ').filter(Boolean).length;
const main = (html.match(/<main[\s\S]*?<\/main>/) || [''])[0];
const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
if (title !== 'SEO pro soukromé kliniky Praha: web, mapy a AI' || title.length > 50) e(`Title: ${title} (${title?.length})`);
if (/\d\s?\d{3}\s?Kč/.test(title ?? '')) e('no price in the Title ([?1])');
if (!desc || desc.length > 130) e(`Description length ${desc?.length}`);
if ((html.match(/<h1[ >]/g) || []).length !== 1) e('exactly one H1');
if (txt((main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, ''])[1]) !== 'SEO a GEO/AEO pro soukromé kliniky v Praze: poptávky z Googlu a AI') e('H1');
if (!html.includes('<html lang="cs')) e('html lang cs');
if (/rel="alternate"[^>]*hreflang/.test(html)) e('no hreflang pair is allowed');
if (!html.includes(`<link rel="canonical" href="https://seo-eranosian.com${URL_PATH}"`)) e('canonical');
const answers = [...main.matchAll(/<p class="answer">([\s\S]*?)<\/p>/g)].map((m) => txt(m[1]));
const intro = 'Začnete bezplatným auditem technických chyb';
answers.forEach((a, i) => { if (a.startsWith(intro)) return; const n = wc(a); if (n < 40 || n > 60) e(`answer ${i + 1} has ${n} words (40-60)`); });
if (answers.filter((a) => !a.startsWith(intro)).length !== 4) e(`4 answers under H2 expected (3 + the research block), found ${answers.length}`);
if (!/format-card/.test(main) || (main.match(/class="card format-card"/g) || []).length !== 4 || (main.match(/class="svc-card-photo/g) || []).length < 3) e('4 format cards with the service pictures (as on the other niche pages)');
const faqBlock = (main.match(/<div class="faq-open">([\s\S]*?)<\/div>\s*<\/div>\s*<\/section>/) || [, ''])[1];
const faq = [...faqBlock.matchAll(/<h3>([^<]*)<\/h3><p>([\s\S]*?)<\/p>/g)].map((m) => [txt(m[1]), txt(m[2])]);
if (faq.length !== 6) e(`6 FAQ expected, found ${faq.length}`);
faq.forEach(([, a], i) => { const n = wc(a); if (n < 40 || n > 60) e(`FAQ ${i + 1} has ${n} words (40-60)`); });
const h2 = [...main.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => txt(m[1]));
for (const need of ['Co pro soukromou kliniku s více odděleními konkrétně dělám?', 'Jak probíhá spolupráce?', 'Kolik to stojí?', 'Co ukazují výsledky vyhledávání u dotazu „soukromá klinika Praha“?', 'Pro koho SEO dává smysl a pro koho ne?', 'Má web vaší kliniky strukturu pro každé oddělení?', 'Časté otázky', 'Chcete vědět, jaké technické chyby má web vaší kliniky?']) if (!h2.includes(need)) e(`H2 missing: ${need}`);
const body = txt(main);
for (const w of [/zaručíme|zaručujeme|zaručuj/i, /nejlepší/i, /doporučujeme|doporučíme/i, /Canadian Medical|\bEUC\b|Medicover|Penta|Nemocnice Na Homolce|Mediterra|Poliklinika/i, /\[\?|\{[a-zA-Z]+\||\[datum\]|\[volno/]) if (w.test(body)) e(`forbidden: ${w}`);
for (const s of ['od 3 000 Kč za hodinu', '5 000 Kč s auditem', '50 000 Kč za 3 měsíce', 'od 30 000 Kč měsíčně', 'Roční písemná smlouva', 'Minimální délka 4 měsíce', 'Ceny jsou orientační a stanovují se individuálně.', 'Proč od 30 000 Kč měsíčně?', 'Rychlý orientační přehled, ne audit vašeho webu.', 'Pro zobrazení testu zapněte JavaScript, nebo projděte kroky výše.']) if (!body.includes(s)) e(`missing text: ${s}`);
for (const href of ['/audit-zdarma/', '/konzultace/', '/start-3-mesice/', '/full-seo/', '/lokalni-seo-mapy/']) if (!main.includes(`href="${href}"`)) e(`link ${href}`);
// interactive
const cc = (main.match(/data-clinic-check[\s\S]*?<\/script>/) || [''])[0];
const boxes = cc.match(/<input type="checkbox"/g) || [];
if (boxes.length !== 6) e(`6 checkboxes expected, found ${boxes.length}`);
if (/<input[^>]*checked/.test(cc)) e('no checkbox may be checked by default');
if (!/<fieldset/.test(cc) || !/<legend/.test(cc)) e('fieldset + legend');
if (!/aria-live="polite"/.test(cc)) e('aria-live');
if (/<a [^>]*class="btn/.test(cc)) e('no CTA button inside the interactive block');
const script = (cc.match(/<script[\s\S]*?<\/script>/) || [''])[0];
if (/fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB|document\.cookie|gtag|dataLayer|ym\(/.test(script)) e('interactive script must not use network / storage / analytics');
// JSON-LD
const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => { try { return JSON.parse(m[1])['@graph']; } catch { e('JSON-LD does not parse'); return []; } });
const types = ld.map((n) => [].concat(n['@type']).join(','));
for (const t of ['Person', 'WebSite', 'WebPage', 'BreadcrumbList', 'FAQPage', 'ProfessionalService', 'Service']) if (!types.includes(t)) e(`JSON-LD ${t} missing`);
const sv = ld.find((n) => n['@type'] === 'Service');
const offers = [].concat(sv?.offers ?? []);
if (!offers.length || !offers.every((o) => o.priceCurrency === 'CZK')) e('Service has CZK Offers');
if (!offers.some((o) => o.price === 30000) || !offers.some((o) => o.price === 3000) || !offers.some((o) => o.price === 50000)) e('Offers 3000 / 50000 / 30000');
if (ld.some((n) => ['AggregateRating', 'Review', 'Dentist', 'MedicalBusiness', 'Product'].includes(n['@type']))) e('forbidden JSON-LD type');
const fq = ld.find((n) => n['@type'] === 'FAQPage');
if (!fq || fq.mainEntity.length !== 6 || fq.mainEntity.some((q, i) => q.acceptedAnswer.text.replace(/\u00a0/g, ' ') !== faq[i]?.[1])) e('FAQPage = the visible FAQ');
// research block + the card (patch of 23.12.2026)
const OBS = 'Co ukazují výsledky vyhledávání u dotazu „soukromá klinika Praha“?';
const iObs = h2.indexOf(OBS);
if (iObs < 0 || h2.indexOf('Kolik to stojí?') !== iObs - 1 || h2.indexOf('Pro koho SEO dává smysl a pro koho ne?') !== iObs + 1) e('research H2 must stand between "Kolik to stojí?" and "Pro koho"');
const obsSec = (main.split(/<h2\b/).find((x) => txt(x.split('</h2>')[0]).endsWith('„soukromá klinika Praha“?')) || '');
const obsAns = txt((obsSec.match(/<p class="answer">([\s\S]*?)<\/p>/) || [, ''])[1]);
const obsN = obsAns.split(' ').filter(Boolean).length;
if (obsN < 40 || obsN > 60) e(`research answer: ${obsN} words`);
const ART = '/blog/soukroma-klinika-praha-google-seznam/';
if (!new RegExp(`<a href="${ART}">„Soukromá klinika v Praze: Google a Seznam sdílejí jen 12 z 40 webů“</a>`).test(nb(obsSec))) e('research link text = the study title in quotes, same tab');
if (/<a [^>]*href="\/blog\/soukroma[^>]*target=/.test(obsSec)) e('research link must open in the same tab');
const moreSec = (main.split(/<h2\b/).find((x) => txt('<h2' + x.split('</h2>')[0]) === 'Další články') || '');
const cards = [...moreSec.matchAll(/<a class="card card--link post-card" href="([^"]+)"/g)].map((m) => m[1]);
if (cards[0] !== ART || cards.length > 3 || cards.length < 2) e(`cards: ${cards} (article first, max 3)`);
if (!/Zdroj: vlastní analýza výsledků Google\.cz a Seznam\.cz, __DATUM__\./.test(nb(obsSec)) && !/Zdroj: vlastní analýza výsledků Google\.cz a Seznam\.cz, \d/.test(nb(obsSec))) e('research source line');
// the numbers equal the article's data file (one source of truth)
const art = readFileSync('src/data/post-private-clinics-serp-cs.ts', 'utf8');
for (const n of ['12 z 40', '15 katalogů', '36 výsledků']) { if (!obsAns.includes(n)) e(`research number missing: ${n}`); }
for (const n of ['12 z 40', '36 výsledků', '15 z 36', 'kratší']) if (!art.includes(n)) e(`article data file has no "${n}" (numbers must stay in step)`);
// footer link (Czech pages)
const home = readFileSync('dist/index.html', 'utf8');
if (!home.includes(`href="${URL_PATH}"`)) e('footer link on the Czech home page');
if (!/Medicína[^<]*Soukromé kliniky/.test(home)) e('footer group "Medicína: Soukromé kliniky"');
const en = readFileSync('dist/en/index.html', 'utf8');
if (en.includes(URL_PATH)) e('no link to the cs-only page on the English pages');
const sm = readFileSync('dist/sitemap.xml', 'utf8');
if (!sm.includes(`https://seo-eranosian.com${URL_PATH}`)) e('sitemap');
if (errs.length) { console.error('✗ check-page-private-clinics-cs:\n  - ' + errs.join('\n  - ')); process.exit(1); }
console.log(`✓ check-page-private-clinics-cs: ok (answers ${answers.map(wc)}; FAQ ${faq.map(([, a]) => wc(a))}; ${offers.length} Offers)`);
