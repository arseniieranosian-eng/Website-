// Check of /en/seo-and-geo/ (brief of 29.11.2026), rebuilt after the Czech /seo-a-geo/: meta (Title 44, Description 108, H1 25), byline /en/about/ + Published / Updated 29.11.2026, intro 63 words, 10 H2 in the order of the brief,
// direct answers (53/46/48/53/45/42/44), the table (3 columns x 4 rows), 5 numbered steps, the H3 "Where is GEO/AEO included?" with four English service links, the Google source with the check date, the examples (4 screenshots, English captions with the
// language of the query, two case links, the closing caveat), FAQ 5 (52/48/42/56/47) = JSON-LD, the photo with an alt text, K5 before the buttons, no forbidden JSON-LD types, no results / guarantees, no prices, English links only, hreflang cs / en / ru / uk / x-default unchanged.
import { readFileSync } from 'node:fs';
const errs = []; const e = (m) => errs.push(m);
const P = 'dist/en/seo-and-geo/index.html';
const h = readFileSync(P, 'utf8');
const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;| /g, ' ');
const txt = (s) => dec(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const inl = (s) => txt(s.replace(/<[^>]+>/g, ''));
const w = (s) => s.split(' ').length;
const title = dec(h.match(/<title>([\s\S]*?)<\/title>/)[1]);
const desc = dec(h.match(/<meta name="description" content="([^"]*)"/)[1]);
const h1 = txt((main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, ''])[1]);
if (title !== 'What Is GEO/AEO? How It Fits SEO | Eranosian' || title.length !== 44) e(`title ${title.length}`);
if (desc !== 'What GEO/AEO is, how it differs from SEO and how I do both at once. No guarantee of a mention in AI answers.' || desc.length !== 108) e(`description ${desc.length}`);
if (h1 !== 'SEO + GEO/AEO: two in one' || h1.length !== 25 || title.replace(/ \| Eranosian$/, '') === h1) e('H1');
if (/found by Google|a website found/i.test(title + desc + txt(main))) e('no "found by Google ..." wording');
if (!h.includes('<link rel="canonical" href="https://seo-eranosian.com/en/seo-and-geo/">') || !h.includes('<html lang="en"')) e('canonical / lang');
if (!h.includes(`<meta property="og:title" content="${title}">`) || !h.includes('<meta property="og:locale" content="en_US">')) e('og:title / og:locale');
const alts = [...h.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => m[1] + '=' + m[2]).sort().join();
const wantAlts = ['cs=https://seo-eranosian.com/seo-a-geo/', 'en=https://seo-eranosian.com/en/seo-and-geo/', 'ru=https://seo-eranosian.com/ru/seo-i-geo/', 'uk=https://seo-eranosian.com/uk/seo-ta-geo/', 'x-default=https://seo-eranosian.com/seo-a-geo/'].sort().join();
if (alts !== wantAlts) e(`hreflang: ${alts}`);
if (!/Author: <a href="\/en\/about\/">Arsenii Eranosian<\/a>, SEO and GEO\/AEO specialist in Prague · Published: <time datetime="2026-11-29">29\.11\.2026<\/time> · Updated: <time datetime="2026-11-29">29\.11\.2026<\/time>/.test(h) || h.includes('03.11.2026')) e('byline / dates 29.11.2026');
const lead = inl((main.match(/<p class="lead">([\s\S]*?)<\/p>/) || [, ''])[1]);
if (w(lead) !== 63 || !lead.startsWith('Your clients search in Google and Seznam, and they ask AI tools such as ChatGPT, Gemini and Perplexity.') || !lead.endsWith('I cannot promise that any AI tool will mention you.')) e(`intro ${w(lead)}`);
if (!/On this page/.test(main)) e('table of contents');
const toc = (h.match(/<nav class="toc[\s\S]*?<\/nav>/) || [''])[0];
if ((toc.match(/<li>/g) || []).length !== 10) e(`table of contents: ${(toc.match(/<li>/g) || []).length} anchors (10 expected)`);
const h2 = [...main.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => txt(m[1]));
const want = ['What are GEO and AEO?', 'What is the difference between SEO and GEO/AEO?', 'Why do I do SEO and GEO/AEO together?', 'What does Google say about it?', 'What exactly do I do for GEO/AEO?', 'Do I pay for GEO/AEO separately?', 'How do AI tools see you, and where can I check it?', 'Examples from practice', 'Frequently asked questions about GEO and AEO', 'Want to start with the basics?'];
if (h2.join('|') !== want.join('|')) e(`H2: ${h2}`);
const ans = [...main.matchAll(/<p class="answer">([\s\S]*?)<\/p>/g)].map((m) => inl(m[1]));
if (ans.map(w).join() !== '53,46,48,53,45,42,44' || ans.some((a) => w(a) < 40 || w(a) > 60)) e(`direct answers: ${ans.map(w)}`);
if (!ans[3] || !ans[3].endsWith('Source: Google Search Central, checked on 29 November 2026.') || !main.includes('href="https://developers.google.com/search/docs/appearance/ai-features"')) e('Google source with the check date');
// definitions, table, steps, included list
if (!/<strong>GEO:<\/strong> optimisation of a website for generative AI tools/.test(main) || !/<strong>AEO:<\/strong> optimisation of a website for direct answers/.test(main)) e('two definitions');
const tables = [...main.matchAll(/<table[\s\S]*?<\/table>/g)].map((m) => m[0]);
if (tables.length !== 1 || (tables[0].match(/<tr>/g) || []).length !== 5 || (tables[0].match(/<th scope="col">/g) || []).length !== 3) e('table: header + 4 rows x 3 columns');
else {
  const cells = [...tables[0].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((m) => txt(m[1]));
  for (const c of ['Where you are visible', 'Google and Seznam', 'ChatGPT, Gemini, Perplexity, AI Overviews', 'Positions and traffic', 'Mentions and quotes in AI answers', 'Technical state, speed, keywords, content, links', 'Structured data, a clear entity, the “question and direct answer” format, mentions in trustworthy sources', 'Positions, traffic, queries', 'Mentions in AI answers']) if (!cells.includes(c)) e(`table cell: ${c.slice(0, 40)}`);
}
const steps = [...main.matchAll(/<ol class="steps">([\s\S]*?)<\/ol>/g)];
if (steps.length !== 1 || (steps[0][1].match(/<li>/g) || []).length !== 5) e('numbered list of 5 steps');
const sep = (main.match(/Do I pay for GEO\/AEO separately\?<\/h2>[\s\S]*?<\/section>/) || [''])[0];
if (!/<h3>Where is GEO\/AEO included\?<\/h3>/.test(sep) || !['/en/consulting/', '/en/3-month-start/', '/en/full-seo/', '/en/maps/', '/en/free-audit/'].every((l) => sep.includes(`href="${l}"`)) || !sep.includes('checks technical errors only and does not check GEO/AEO or AI visibility.')) e('included list + audit note');
// examples
const ex = (main.match(/Examples from practice<\/h2>[\s\S]*?<\/section>/) || [''])[0];
const imgs = [...ex.matchAll(/<img src="(\/images\/geo\/[^"]+)"[^>]*alt="([^"]*)"/g)];
if (imgs.length !== 4 || imgs.map((m) => m[1].replace('/images/geo/', '')).join() !== 'ai-medical.webp,ai-diploma-1.webp,ai-diploma-2.webp,ai-cities.webp' || imgs.some((m) => !m[2] || m[2].length > 250)) e('four screenshots with alt text');
const caps = [...ex.matchAll(/<figcaption>([\s\S]*?)<\/figcaption>/g)].map((m) => inl(m[1]));
if (caps.length !== 3 || !caps[0].includes('(English query)') || !caps[1].includes('(English query)') || !caps[2].includes('(Czech queries)')) e('captions name the language of the query');
if (!ex.includes('After SEO work, a translation agency appeared in Google AI Overview answers.') || !ex.includes('The examples show that the agency appeared in such answers, not that it will appear there every time.')) e('examples intro and caveat');
if (!ex.includes('<a class="link-arrow" href="/en/case-studies/seo-translation-agency-4-months/">Read the full story</a>') || !ex.includes('<a class="link-arrow" href="/en/case-studies/seo-in-low-season/">SEO in the low season: case study, part 2</a>')) e('two case links');
if (/\d+\s?(×|x|times)|\d+ ?%|months of work|over \d+ months/i.test(ex.replace(/\(1,800/g, ''))) e('no growth figures or duration of the work in the examples');
// photo with alt
const photo = main.match(/<img class="page-art-photo" src="\/images\/services\/audit-free-en\.webp"[^>]*alt="([^"]*)"/);
if (!photo || photo[1].length < 20 || photo[1].length > 125 || (main.match(/page-art-photo/g) || []).length !== 1) e('the audit photo has an alt text (once)');
// FAQ
const faq = [...(main.match(/Frequently asked questions about GEO and AEO<\/h2>[\s\S]*?<\/section>/) || [''])[0].matchAll(/<h3>((?:(?!<h3>)[\s\S])*?)<\/h3><p>([\s\S]*?)<\/p>/g)].map((m) => [inl(m[1]), inl(m[2])]);
if (faq.length !== 5 || faq.map(([, a]) => w(a)).join() !== '52,48,42,56,47' || faq.some(([q, a]) => !q.endsWith('?') || w(a) < 40 || w(a) > 60)) e(`FAQ: ${faq.map(([, a]) => w(a))}`);
// closing, K5, buttons, Czech note
const body = txt(main);
if (body.indexOf('I am an SEO specialist, so my assessment may be biased.') < 0 || body.indexOf('I am an SEO specialist') < body.indexOf('Want to start with the basics?')) e('K5 in the closing block, before the buttons');
if (!/<a class="btn btn--primary btn--lg" href="\/en\/free-audit\/">Get a free audit<\/a>\s*<a class="btn btn--secondary btn--lg" href="\/en\/contact\/">Get in touch<\/a>/.test(main)) e('closing buttons');
if (!/Czech is the main language of this site/.test(h)) e('the Czech note stays');
// JSON-LD
let ld = []; for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { const g = JSON.parse(m[1]); ld = ld.concat(g['@graph'] || [g]); }
const types = ld.map((x) => x['@type']);
if (types.some((t) => /VideoObject|HowTo|Review|Rating|Product|Offer|Quotation|LocalBusiness|ProfessionalService|MedicalBusiness|Dentist|AccountingService|Service|Article|DefinedTerm/.test(String(t))) || !types.includes('WebPage') || types.filter((t) => t === 'Person').length !== 1) e(`JSON-LD types: ${types}`);
const fp = ld.find((x) => x['@type'] === 'FAQPage');
if (!fp || JSON.stringify(fp.mainEntity.map((x) => [x.name, x.acceptedAnswer.text])) !== JSON.stringify(faq)) e('FAQPage must equal the visible FAQ (5)');
const wp = ld.find((x) => x['@type'] === 'WebPage' && x.inLanguage === 'en');
if (!wp || wp.dateModified !== '2026-11-29') e('WebPage dateModified 29.11.2026');
if (!ld.some((x) => x['@type'] === 'BreadcrumbList' && x.itemListElement.map((i) => i.name).join(' > ') === 'Home > SEO + GEO/AEO')) e('BreadcrumbList');
// wording, prices, links
if (/guaranteed mention|top results|first place|European and American|\bEU\b|CZK|€|\bpric(e|es)\b.*\bfrom\b/i.test(body.replace(/no separate price|double price|one price|not a double price|no separate package and no separate price/gi, ''))) e('no results, guarantees or prices');
if (/[ěščřžýáíéúůďťň]/.test(body.replace(/“překlady (Pardubice|Brno|Praha)”/g, '').replace(/ (překlady Pardubice|překlady Brno|překlady Praha)/g, ''))) e('Czech letters outside the quoted queries');
const links = [...main.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1]).filter((l) => !l.startsWith('#'));
const ok = ['/en/about/', '/en/free-audit/', '/en/contact/', '/en/consulting/', '/en/3-month-start/', '/en/full-seo/', '/en/maps/', '/en/case-studies/seo-translation-agency-4-months/', '/en/case-studies/seo-in-low-season/', 'https://developers.google.com/search/docs/appearance/ai-features'];
if (links.some((l) => !ok.includes(l) && !/^\/(seo-a-geo)\/$/.test(l))) e(`links: ${links.filter((l) => !ok.includes(l))}`);
const sm = readFileSync('dist/sitemap.xml', 'utf8');
if (!sm.includes('<loc>https://seo-eranosian.com/en/seo-and-geo/</loc><lastmod>2026-11-29</lastmod>')) e('sitemap lastmod 2026-11-29');
if (errs.length) { console.error('✗ check-geo-en:\n  - ' + errs.join('\n  - ')); process.exit(1); }
console.log('✓ check-geo-en: ok (10 H2, 5 FAQ, 4 screenshots)');
