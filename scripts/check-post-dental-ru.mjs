// Check of the Russian translations of three dental articles (19.12.2026): hreflang pair cs <-> ru (+ x-default = cs) in the head and in the sitemap, canonical,
// JSON-LD parses and the FAQPage equals the visible FAQ, Czech-only links are marked lang="cs", key numbers equal the Czech originals, no forbidden promises.
import { readFileSync } from './fs-clean.mjs';
const POSTS = [
  { cs: '/blog/slabe-seo-konkurence-zubni-ordinace/', ru: '/ru/blog/slabaya-seo-konkurenciya-stomatologii/', nums: ['30', '14'], cs_nums: ['30', '14'] },
  { cs: '/blog/stomatologie-v-mapach-co-jsem-zjistil/', ru: '/ru/blog/stomatologiya-na-kartah-chto-ya-obnaruzhil/', nums: ['15'], cs_nums: ['15'] },
  { cs: '/blog/kolik-stoji-seo-pro-zubni-ordinaci/', ru: '/ru/blog/skolko-stoit-seo-dlya-stomatologii/', nums: ['3 000', '5 000', '50 000', '24 000'], cs_nums: ['3 000', '5 000', '50 000', '24 000'] },
];
const ORIGIN = 'https://seo-eranosian.com';
const FORBIDDEN = ['(?<!не )гарантирую', 'гарантированно(?![а-я])', 'первое место', 'SEO агентств', 'вылечим', 'лучшая клиника'];
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const txt = (s) => dec(s.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/[\s\u00a0]+/g, ' ').trim();
const errs = []; const e = (m) => errs.push(m);
const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
for (const p of POSTS) {
  const h = readFileSync(`dist${p.ru}index.html`, 'utf8');
  const c = readFileSync(`dist${p.cs}index.html`, 'utf8');
  const tag = `[${p.ru}]`;
  if (!/<html lang="ru"/.test(h)) e(`${tag} html lang`);
  if (!h.includes(`<link rel="canonical" href="${ORIGIN}${p.ru}">`)) e(`${tag} canonical`);
  for (const [doc, name] of [[h, 'ru'], [c, 'cs']]) {
    const alts = [...doc.matchAll(/<link[^>]*rel="alternate"[^>]*hreflang="([^"]+)"[^>]*href="([^"]+)"|<link[^>]*rel="alternate"[^>]*href="([^"]+)"[^>]*hreflang="([^"]+)"/g)].map((m) => [m[1] || m[4], m[2] || m[3]]);
    const map = Object.fromEntries(alts);
    if (alts.map((a) => a[0]).sort().join(',') !== 'cs,ru,x-default') e(`${tag} ${name}: hreflang set`);
    else if (map.cs !== ORIGIN + p.cs || map.ru !== ORIGIN + p.ru || map['x-default'] !== ORIGIN + p.cs) e(`${tag} ${name}: hreflang targets`);
  }
  if (!sitemap.includes(`<loc>${ORIGIN}${p.ru}</loc>`)) e(`${tag} not in sitemap`);
  const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
  const mt = txt(main);
  const ldBlocks = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  let ld = [];
  try { ld = ldBlocks.flatMap((b) => { const j = JSON.parse(b); return j['@graph'] || [j]; }); } catch { e(`${tag} JSON-LD does not parse`); }
  const post = ld.find((n) => n['@type'] === 'BlogPosting');
  if (!post || post.inLanguage !== 'ru') e(`${tag} BlogPosting inLanguage`);
  if (post && post.datePublished !== '2026-12-19') e(`${tag} datePublished`);
  const faq = ld.find((n) => n['@type'] === 'FAQPage');
  if (!faq) e(`${tag} no FAQPage`);
  else for (const q of faq.mainEntity) { if (!mt.includes(txt(q.name)) || !mt.includes(txt(q.acceptedAnswer.text))) e(`${tag} FAQ differs from visible: ${q.name}`); }
  for (const n of p.nums) if (!mt.includes(n)) e(`${tag} missing number ${n}`);
  const cmt = txt((c.match(/<main[\s\S]*?<\/main>/) || [c])[0]);
  for (const n of p.cs_nums) if (!cmt.includes(n)) e(`${tag} Czech original lost number ${n}`);
  for (const f of FORBIDDEN) if (new RegExp(f, 'i').test(mt)) e(`${tag} forbidden: ${f}`);
  if (/<h1[^>]*>[^<]*[A-Za-zěščřžýáíéúůďťň]{12,}/.test(main) && !/stomatologie/.test(main)) e(`${tag} h1 looks Czech`);
  // Czech-only links must be marked lang="cs"; Russian internal links must exist
  for (const m of main.matchAll(/<a [^>]*href="(\/[^"#]*)"[^>]*>/g)) {
    const href = m[1];
    if (!/^\/(ru|en|uk)\//.test(href) && href !== '/' && !/lang="cs"/.test(m[0])) e(`${tag} Czech link without lang="cs": ${href}`);
  }
  if (!main.includes('/ru/')) e(`${tag} no Russian links`);
}
if (errs.length) { console.error('✗ check-post-dental-ru:\n' + errs.map((x) => '  - ' + x).join('\n')); process.exit(1); }
console.log('✓ check-post-dental-ru: ok (3 articles)');
