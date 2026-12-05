// Check of the blog article /ru/blog/skolko-stoit-seo-dlya-onlajn-fitnesa-i-wellness/ (brief of 05.12.2026, online fitness and wellness, ru only): meta lengths (48 / 123 / 76), every H2 and FAQ question is a question,
// answers 40-60 words, prices as on the service pages, one quote, the calculator (markup, constants, no storage / network), noscript fallback, JSON-LD = Article + FAQPage (no Product / Offer / Service / HowTo / Review /
// prices), no reviewer, no forbidden words, the contents (7 items), NO cards and NO "Другие статьи" block, the byline with the publication date only, no hreflang link tags, the niche page links to the article.
import { readFileSync as rawRead } from 'node:fs';
const errs = []; const e = (m) => errs.push(m);
const h = rawRead('dist/ru/blog/skolko-stoit-seo-dlya-onlajn-fitnesa-i-wellness/index.html', 'utf8');
const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
const txt = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;| /g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').replace(/ ([.,:;!?)])/g, '$1').trim();
const title = txt(h.match(/<title>([\s\S]*?)<\/title>/)[1]);
const desc = txt(h.match(/<meta name="description" content="([^"]*)"/)[1]);
const h1 = txt((main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, ''])[1]);
if (title !== 'Цена SEO для фитнеса и wellness от 15 000 Kč/мес' || title.length !== 48) e(`title ${title.length}: ${title}`);
if (desc.length !== 123 || desc !== 'Цены SEO для онлайн-фитнеса и wellness: консультация, Start на 3 месяца и Full SEO. Из чего складывается цена и что входит.') e(`description ${desc.length}`);
if (h1 !== 'Сколько стоит SEO для онлайн-фитнеса и wellness и из чего складывается цена?' || h1.length !== 76) e(`H1 ${h1.length}`);
if (title === h1) e('title differs from H1');
if (!h.includes('<link rel="canonical" href="https://seo-eranosian.com/ru/blog/skolko-stoit-seo-dlya-onlajn-fitnesa-i-wellness/">')) e('canonical');
if (/<link[^>]*rel="alternate"[^>]*hreflang/.test(h)) e('no hreflang link tags');
// questions and answers
const h2s = [...main.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => txt(m[1]));
if (h2s.length !== 7 || h2s.some((x) => !x.endsWith('?') && x !== 'Частые вопросы')) e('H2: ' + JSON.stringify(h2s));
const answers = [...main.matchAll(/<p class="answer">([\s\S]*?)<\/p>/g)].map((m) => txt(m[1]).split(' ').length);
if (answers.length !== 6 || answers.some((n) => n < 40 || n > 60)) e(`answers 40-60: ${answers}`);
const faq = [...main.matchAll(/<div><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p>/g)].map((m) => [txt(m[1]), txt(m[2])]);
if (faq.length !== 5 || faq.some(([q, a]) => !q.endsWith('?') || a.split(' ').length < 40 || a.split(' ').length > 60)) e(`FAQ 5 questions with answers 40-60: ${faq.map(([, a]) => a.split(' ').length)}`);
// byline: publication date only
if (!/Опубликовано: <time datetime="2026-12-05">05\.12\.2026<\/time>/.test(h) || /Обновлено/.test(main)) e('byline: Опубликовано 05.12.2026, no Обновлено');
if (!/Автор: <a href="\/ru\/obo-mne\/">Арсений Ераносьян<\/a>/.test(main) && !/Автор: <a href="[^"]*">Арсений Ераносьян<\/a>/.test(main)) e('byline author link');
// prices and forbidden content
const mt = txt(main);
for (const p of ['2 000 Kč', '3 000 Kč', '50 000 Kč', '15 000 Kč', '180 000 Kč', '25 000 Kč']) if (!mt.includes(p)) e(`price ${p}`);
for (const f of ['18 000', '24 000', '30 000', 'НДС', 'за результат', 'оплата за результат', 'гарантирую,', 'AggregateRating', 'HealthClub', 'LocalBusiness', 'разработ', 'переделк', 'редизайн', 'Ahrefs', 'SEMrush', 'Keyword Planner', 'похуд', 'здоровь', 'лечен']) if (mt.includes(f)) e(`forbidden: ${f}`);
if (!mt.includes('Источник: страницы консультации, SEO Start и Full SEO на этом сайте, состояние на 05.12.2026.')) e('source line K4');
if ((main.match(/<blockquote/g) || []).length !== 1 || !mt.includes('Цена растёт вместе с числом языков, программ и страниц, которые нужно держать в порядке.')) e('one quote');
if (!mt.includes('Я SEO-специалист, поэтому моя оценка может быть предвзятой.') || !/Нашли ошибку\? <a href="\/ru\/kontakty\/">Напишите мне\.<\/a>/.test(main) && !/Нашли ошибку\? <a href="[^"]*">Напишите мне\.<\/a>/.test(main)) e('K5 / K7');
const tbl = [...main.matchAll(/<table[\s\S]*?<\/table>/g)].map((m) => m[0]);
if (tbl.length !== 2 || (tbl[0].match(/<tr>/g) || []).length !== 4 || (tbl[1].match(/<tr>/g) || []).length !== 5) e('two tables: 4 rows (header + 3 factors) and 5 rows (header + 4)');
if (!/Языковые версии/.test(tbl[0]) || !/Программы, занятия и услуги/.test(tbl[0]) || !/Бронирование, расписание и видео/.test(tbl[0]) || /карт/i.test(txt(tbl[0]))) e('factor table: languages / programs / booking+video, no maps profiles');
if (!txt(tbl[1]).includes('от 15 000 Kč в месяц (для онлайн-фитнеса и wellness)')) e('formats table: Full SEO price cell');
if (/\d+ (программ|занят|студи)/.test(txt(tbl[0])) || /(до|свыше|более) \d/.test(txt(tbl[0]))) e('no size thresholds');
// links
const hrefs = [...main.matchAll(/href="([^"#]*)"/g)].map((m) => m[1]);
if (hrefs.some((x) => /\/blog\//.test(x))) e('no links to articles (no cards): ' + hrefs.filter((x) => /\/blog\//.test(x)));
const cnt = (u) => hrefs.filter((x) => x === u).length;
if (cnt('/ru/seo-dlya-onlajn-fitnesa-i-wellness-praga/') !== 1 || cnt('/ru/besplatnyj-audit/') !== 1) e('links: niche page once, audit once (the closing CTA): ' + hrefs);
if ((main.match(/class="btn btn--primary/g) || []).length !== 1) e('one CTA');
if (/related-posts|Другие статьи/.test(main)) e('no related block');
// contents
const toc = [...main.matchAll(/<li><a href="#([^"]+)">/g)].map((m) => m[1]);
if (JSON.stringify(toc) !== JSON.stringify(['cena', 'slozhenie', 'formaty', 'start-full', 'ne-vhodit', 'kalkulyator', 'faq'])) e('contents: ' + toc);
// calculator
const mainN = main.replace(/ |&nbsp;/g, ' ');
if (!/data-locale="ru-RU"/.test(mainN) || !/data-consulting="3000"[^>]*data-start="50000"[^>]*data-fullmonth="15000"[^>]*data-fullyear="180000"/.test(mainN) || !/<label for="calc-order">Средняя прибыль с одного нового клиента \(Kč\)<\/label>/.test(mainN) || !/inputmode="numeric"[^>]*autocomplete="off"[^>]*placeholder="напр\. 1 500"/.test(mainN) || /id="calc-margin"/.test(mainN) || (mainN.match(/<input[^>]*value=/g) || []).length || /<button/.test(mainN.match(/data-calc[\s\S]*?<\/noscript>/)[0])) e('calculator markup: locale, constants, one label, placeholder, no margin field, no default, no button');
for (const r of ['Консультация с аудитом и планом (3 000 Kč) — клиентов:', 'SEO Start (50 000 Kč) — клиентов:', 'Full SEO за месяц (от 15 000 Kč) — клиентов:', 'Full SEO на 12 месяцев (от 15 000 Kč × 12 = 180 000 Kč) — клиентов:', 'Введите прибыль в Kč, например 1 500', 'Прибылью считается выручка с клиента после вычета расходов на него, до налогов.']) if (!txt(mainN).includes(r)) e('calculator text: ' + r);
if (!/aria-live="polite"/.test(main) || !/<noscript>[\s\S]*Калькулятору нужен JavaScript\. Порядок: разделите цену на свою среднюю прибыль с одного нового клиента\.[\s\S]*<\/noscript>/.test(main)) e('aria-live and noscript');
const js = (h.match(/<script>\(function \(\) \{\s*var box = document\.querySelector\('\[data-calc\]'\)[\s\S]*?<\/script>/) || h.match(/<script[^>]*>[^<]*data-calc-order[\s\S]*?<\/script>/) || [''])[0];
if (!js || /localStorage|sessionStorage|document\.cookie|fetch\(|XMLHttpRequest|sendBeacon|gtag|dataLayer/.test(js)) e('calculator script: present, no storage / network / analytics');
if (!mt.includes('Иллюстративный пример: при средней прибыли 1 500 Kč с одного нового клиента Start соответствует 34 клиентам, а Full SEO за один месяц — 10 клиентам. Число только для примера, это не средний показатель рынка.')) e('static example');
// JSON-LD
let ld = [];
for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { const g = JSON.parse(m[1]); ld = ld.concat(g['@graph'] || [g]); }
const types = ld.map((n) => n['@type']);
if (types.some((t) => ['Product', 'Offer', 'Service', 'LocalBusiness', 'HealthClub', 'AggregateRating', 'Review', 'HowTo', 'VideoObject', 'Quotation'].includes(t)) || !types.includes('BlogPosting') || !types.includes('FAQPage')) e('JSON-LD: BlogPosting + FAQPage, nothing forbidden: ' + types);
const fq = ld.find((n) => n['@type'] === 'FAQPage');
if (!fq || fq.mainEntity.length !== 5 || fq.mainEntity.some((q, i) => q.name !== faq[i][0] || txt(q.acceptedAnswer.text) !== faq[i][1])) e('FAQPage = the visible FAQ');
if (/Kč|\d{2} ?000/.test(JSON.stringify(ld.filter((n) => ['BlogPosting', 'WebPage'].includes(n['@type']))))) e('no price in the Article / WebPage markup');
// the new article is linked from the ru blog index and from the niche page; sitemap
if (!rawRead('dist/ru/blog/index.html', 'utf8').includes('/ru/blog/skolko-stoit-seo-dlya-onlajn-fitnesa-i-wellness/')) e('blog index');
const nz = rawRead('dist/ru/seo-dlya-onlajn-fitnesa-i-wellness-praga/index.html', 'utf8');
if (!/Почему от 15( | |&nbsp;)000( | |&nbsp;)Kč в месяц\?/.test(nz) || (nz.match(/href="\/ru\/blog\/skolko-stoit-seo-dlya-onlajn-fitnesa-i-wellness\/"/g) || []).length !== 1) e('fitness niche page: price block + one link line');
if (!rawRead('dist/sitemap.xml', 'utf8').includes('<loc>https://seo-eranosian.com/ru/blog/skolko-stoit-seo-dlya-onlajn-fitnesa-i-wellness/</loc>')) e('sitemap');
if (errs.length) { console.error('✗ check-post-skolko-stoit-fitness-ru:\n  - ' + errs.join('\n  - ')); process.exit(1); }
console.log(`✓ check-post-skolko-stoit-fitness-ru: ok (${mt.split(/\s+/).length} words)`);
