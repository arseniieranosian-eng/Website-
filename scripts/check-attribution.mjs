// Check of the source-of-the-enquiry logic (brief of 29.11.2026): the pure functions of src/lib/attribution-core.ts (channel rules, first / last touch merge) against the acceptance cases of the brief,
// and the built site: the script is shipped on a page with the consent banner, the form sends the new fields, send.php prints the block. Any channel must be recorded (unknown sites, any utm_source).
import { readFileSync, readdirSync } from 'node:fs';
const errs = []; const e = (m) => errs.push(m);
const core = await import('../src/lib/attribution-core.ts');
const now = new Date('2026-11-29T10:00:00Z');
const HOST = 'seo-eranosian.com';
const ch = (url, ref = '') => { const t = core.classify(`https://${HOST}${url}`, ref, HOST, now); return t ? t.channel : null; };
const cases = [
  ['/?utm_source=test&utm_medium=email', '', 'test / email'],
  ['/', 'https://www.google.com/', 'google / organic'], ['/', 'https://www.google.cz/', 'google / organic'], ['/', 'https://search.seznam.cz/', 'seznam / organic'],
  ['/?fbclid=test', '', 'facebook / paid_social (no UTM)'], ['/?gclid=test', '', 'google / cpc'], ['/?ttclid=t', '', 'tiktok / paid_social (no UTM)'], ['/?msclkid=t', '', 'bing / cpc'],
  ['/', '', 'direct / none'],
  ['/', 'https://www.linkedin.com/', 'linkedin / social'], ['/', 'https://l.facebook.com/', 'facebook / social'], ['/', 'https://t.co/abc', 'x / social'],
  ['/?utm_source=chatgpt.com', '', 'chatgpt.com / ai'], ['/', 'https://chatgpt.com/', 'chatgpt / ai'], ['/', 'https://www.perplexity.ai/', 'perplexity / ai'],
  // ANY channel: unknown sites, any utm_source, utm_source without medium, utm_medium without source
  ['/', 'https://www.upwork.com/freelancers/x', 'upwork.com / referral'], ['/', 'https://some-blog.example.org/post', 'some-blog.example.org / referral'],
  ['/?utm_source=newsletter-nov&utm_medium=email', '', 'newsletter-nov / email'], ['/?utm_source=podcast', '', 'podcast / (not set)'], ['/?utm_medium=cpc', 'https://www.google.com/', 'google / cpc'], ['/?utm_medium=qr', '', '(not set) / qr'],
  ['/?utm_source=Some%20Source&utm_medium=Social', '', 'some source / social'],
];
for (const [u, r, want] of cases) if (ch(u, r) !== want) e(`classify ${u} ref=${r || '-'}: "${ch(u, r)}", expected "${want}"`);
if (ch('/other/', `https://${HOST}/`) !== null || ch('/other/', `https://www.${HOST}/`) !== null) e('internal navigation must not be a touch');
const T = (u, r, d) => core.classify(`https://${HOST}${u}`, r, HOST, new Date(d));
let st = core.merge(null, T('/services/', 'https://www.google.com/', '2026-11-01T10:00:00Z'), new Date('2026-11-01T10:00:00Z'));
if (st.first.channel !== 'google / organic' || st.last.channel !== 'google / organic' || st.first.landing !== '/services/') e('first visit sets first and last');
st = core.merge(st, T('/', '', '2026-11-05T10:00:00Z'), new Date('2026-11-05T10:00:00Z'));
if (st.first.channel !== 'google / organic' || st.last.channel !== 'google / organic') e('a direct visit after organic must not overwrite the source');
st = core.merge(st, T('/x/', `https://${HOST}/`, '2026-11-06T10:00:00Z'), new Date('2026-11-06T10:00:00Z'));
if (st.last.landing !== '/services/') e('internal navigation must not change the stored touch');
st = core.merge(st, T('/?utm_source=newsletter&utm_medium=email', '', '2026-11-10T10:00:00Z'), new Date('2026-11-10T10:00:00Z'));
if (st.first.channel !== 'google / organic' || st.last.channel !== 'newsletter / email') e('a new source overwrites the last touch only');
const later = new Date('2026-12-15T10:00:00Z'); // 44 days after the last touch: last expired (30), first valid (90)
st = core.merge(st, T('/', '', later.toISOString()), later);
if (st.first.channel !== 'google / organic' || st.last.channel !== 'google / organic') e('expired last touch falls back to the first touch, not to "direct"');
const far = new Date('2027-03-01T10:00:00Z');
st = core.merge(st, T('/', '', far.toISOString()), far);
if (st.first.channel !== 'direct / none' || st.last.channel !== 'direct / none') e('after both periods a direct visit becomes the new first touch');
const d1 = core.merge(null, T('/', '', '2026-11-01T10:00:00Z'), new Date('2026-11-01T10:00:00Z'));
if (d1.first.channel !== 'direct / none' || d1.last.channel !== 'direct / none') e('a first direct visit is stored');
// built site
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((x) => x.isDirectory() ? walk(`${d}/${x.name}`) : x.name.endsWith('.js') ? [`${d}/${x.name}`] : []);
const js = walk('dist/_astro').map((f) => readFileSync(f, 'utf8'));
if (!js.some((c) => c.includes('attribution_v1') && c.includes('analytics-consent'))) e('the attribution script is not in the build');
if (!js.some((c) => c.includes('src_first') && c.includes('page_submit') && c.includes('lead_source_first'))) e('the form does not send the source fields');
const home = readFileSync('dist/index.html', 'utf8');
if (!/_astro\/[^"']+\.js/.test(home)) e('home page ships no script');
const php = readFileSync('public/send.php', 'utf8');
for (const k of ['src_first', 'src_last', 'landing_first', 'landing_last', 'page_submit', 'Источник заявки:', 'Первый заход:', 'Последний заход:', 'Форма отправлена на:', 'неизвестен']) if (!php.includes(k)) e(`send.php: ${k}`);
if (/localStorage\.setItem\('attribution_v1'[\s\S]{0,40}(name|email|phone|contact)/i.test(js.join('\n'))) e('no personal data in the stored source');
if (errs.length) { console.error('✗ check-attribution:\n  - ' + errs.join('\n  - ')); process.exit(1); }
console.log(`✓ check-attribution: ok (${cases.length} channel rules, merge rules, build, send.php)`);
