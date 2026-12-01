// (HowTo may exist elsewhere on the site: allowed by the author on 01.12.2026.)
// Block "Jak si objednat ..." on /start-3-mesice/, /full-seo/, /lokalni-seo-mapy/ (brief of 01.12.2026): H2 (id jak-objednat) before the existing "Jak probíhá ...", answer 40-60 words,
// 4 steps (<= 20 words) with the word "formulář" linking to #form, and the HowTo node 1:1 with the visible steps (text byte for byte). Audit and consultation pages get no such block / markup.
import { readFileSync } from 'node:fs';
const BASE = 'https://seo-eranosian.com';
const errors = [];
const e = (m) => errors.push(m);
const txt = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, '\u00a0').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const wc = (s) => s.split(/\s+/).filter(Boolean).length;
const PAGES = [
  { path: '/start-3-mesice/', h2: 'Jak si objednat SEO start na 3 měsíce?', next: 'Jak probíhá SEO start?', intro: 44, steps: [15, 10, 11, 18], names: ['Formulář', 'Audit', 'Smlouva', 'Start'], desc: 'Začíná se bezplatným auditem technických chyb, ne platbou.', must: ['25 000 Kč', '50 000 Kč', 'smlouvu'], form: 'vyberete SEO start' },
  { path: '/full-seo/', h2: 'Jak si objednat Full SEO na rok?', next: 'Jak probíhá Full SEO na rok?', intro: 46, steps: [17, 10, 15, 16], names: ['Formulář', 'Audit', 'Smlouva', 'Práce'], desc: 'Začíná se bezplatným auditem technických chyb, ne platbou.', must: ['smlouvu na rok', 'Každý měsíc se platí předem'], form: 'vyberete Full SEO na rok' },
  { path: '/lokalni-seo-mapy/', h2: 'Jak si objednat mapy (Google a Mapy.com)?', next: 'Jak probíhá propagace v mapách?', intro: 44, steps: [14, 5, 6, 9], names: ['Formulář', 'Domluva', 'Audit profilů', 'Reporty'], desc: 'Vyplníte formulář s adresou webu a vyberete mapy.', must: [], form: 'vyberete mapy' },
];
for (const P of PAGES) {
  const h = readFileSync(`dist${P.path}index.html`, 'utf8');
  const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
  const w = (m) => `${P.path}: ${m}`;
  const i = main.indexOf(`<h2 id="jak-objednat">${P.h2}</h2>`);
  const j = main.indexOf(`>${P.next}</h2>`);
  if (i < 0) { e(w('H2 with id jak-objednat')); continue; }
  if (j < 0 || j < i) e(w('block must stand before the existing "' + P.next + '"'));
  if ((main.match(/id="jak-objednat"/g) || []).length !== 1) e(w('id jak-objednat must be unique'));
  const sec = main.slice(i, j);
  const intro = txt((sec.match(/<p class="answer">([\s\S]*?)<\/p>/) || [, ''])[1]);
  if (wc(intro) !== P.intro || wc(intro) < 40 || wc(intro) > 60) e(w(`intro ${wc(intro)} words`));
  if (!intro.startsWith(P.desc) || !intro.endsWith('Čas ani výsledek nelze zaručit.')) e(w('intro: first sentence / guarantee sentence'));
  const lis = [...(sec.match(/<ol[^>]*>([\s\S]*?)<\/ol>/) || [, ''])[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => m[1]);
  if (lis.length !== 4) e(w(`${lis.length} steps`));
  const vis = lis.map(txt);
  vis.forEach((t, k) => { if (wc(t) !== P.steps[k] || wc(t) > 20) e(w(`step ${k + 1}: ${wc(t)} words`)); });
  if (!/<a href="#form">formulář<\/a>/.test(lis[0] || '') || (lis[0].match(/<a /g) || []).length !== 1 || lis.slice(1).some((x) => /<a /.test(x))) e(w('step 1: only "formulář" links to #form'));
  if (!vis[0]?.includes(P.form)) e(w('step 1 names the service'));
  for (const m of P.must) if (!vis.join(' ').includes(m) && !intro.includes(m)) e(w(`missing: ${m}`));
  if (P.path === '/lokalni-seo-mapy/' && /Kč|výsledek\b.*placen|platb|Full|placeno za výsledek|zaplat/i.test(sec.replace('Čas ani výsledek nelze zaručit.', ''))) e(w('maps block must not mention payment terms'));
  if (/\d+\s*(dn|dní|týdn)|faktur|slev|zbývá|zbývají/i.test(vis.join(' '))) e(w('no new deadlines / invoice / discounts'));
  // TOC entry
  if (!new RegExp(`<nav class="toc[^>]*>[\\s\\S]*?<a href="#jak-objednat">${P.h2.replace(/[?()]/g, '\\$&')}</a>`).test(h)) e(w('table of contents has the anchor'));
  // form exists
  if (!/id="form"/.test(h)) e(w('form anchor'));
  // JSON-LD
  const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])).flatMap((x) => x['@graph'] ?? [x]);
  const ht = ld.filter((n) => n['@type'] === 'HowTo' && n['@id'] === `${BASE}${P.path}#jak-objednat`);
  if (ht.length !== 1) { e(w(`${ht.length} HowTo nodes #jak-objednat`)); continue; }
  const n = ht[0];
  const url = BASE + P.path;
  if (n['@id'] !== `${url}#jak-objednat`) e(w('HowTo @id'));
  if (n.name !== P.h2) e(w('HowTo name = H2'));
  if (n.description !== P.desc) e(w('HowTo description'));
  const wp = ld.find((x) => x['@type'] === 'WebPage');
  if (!wp || n.isPartOf?.['@id'] !== wp['@id'] || Object.keys(n.isPartOf).length !== 1 || ld.filter((x) => x['@type'] === 'WebPage').length !== 1) e(w('isPartOf = the existing WebPage'));
  const allowed = ['@type', '@id', 'name', 'description', 'isPartOf', 'step'];
  if (Object.keys(n).some((k) => !allowed.includes(k))) e(w(`HowTo keys: ${Object.keys(n)}`));
  if (!Array.isArray(n.step) || n.step.length !== 4) e(w('HowTo has 4 steps'));
  else n.step.forEach((s, k) => {
    if (s['@type'] !== 'HowToStep' || s.position !== k + 1 || s.name !== P.names[k] || s.url !== `${url}#jak-objednat`) e(w(`HowToStep ${k + 1} fields`));
    if (Object.keys(s).some((x) => !['@type', 'position', 'name', 'url', 'text'].includes(x))) e(w(`HowToStep ${k + 1} keys`));
    if (Buffer.from(s.text, 'utf8').compare(Buffer.from(vis[k] ?? '', 'utf8')) !== 0) e(w(`HowToStep ${k + 1} text != visible step`));
  });
  const BAD = new Set(['Review', 'AggregateRating', 'VideoObject', 'Product', 'Quotation', 'LocalBusiness', 'ProfessionalService', 'MedicalBusiness', 'Dentist', 'AccountingService']);
  const bad = ld.filter((x) => BAD.has(x['@type']) ).map((x) => x['@type']);
  if (JSON.stringify(ld).match(/"@type":"(Review|AggregateRating|VideoObject|Product|Quotation|LocalBusiness|ProfessionalService|MedicalBusiness|Dentist|AccountingService)"/)) e(w(`forbidden type in JSON-LD (${bad})`));
  // the existing "Jak probíhá ..." stays
  if (!main.includes(`>${P.next}</h2>`)) e(w('existing H2 kept'));
}
// audit and consultation: no new block, no HowTo
for (const p of ['/audit-zdarma/', '/konzultace/']) {
  const h = readFileSync(`dist${p}index.html`, 'utf8');
  if (/jak-objednat|Jak si objednat/.test(h)) e(`${p}: must stay without the new block`);
}
// other languages: untouched
for (const p of ['/en/full-seo/', '/ru/full-seo/', '/uk/full-seo/', '/en/maps/', '/ru/karty/', '/uk/mapy/', '/ru/start-3-mesyaca/', '/en/3-month-start/'])
  try { if (/jak-objednat/.test(readFileSync(`dist${p}index.html`, 'utf8'))) e(`${p}: other languages are not changed`); } catch {}
if (errors.length) { console.error('✗ check-order-block-cs:\n  - ' + errors.join('\n  - ')); process.exit(1); }
console.log('✓ check-order-block-cs: ok (3 pages, HowTo 1:1 with the steps)');
