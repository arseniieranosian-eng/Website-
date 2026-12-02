// One optional niche question in the pop-up form of the Czech accounting niche pages (brief of 03.12.2026): a select "niche_goal" (optional, 4 goals of the site, no tax / accounting-rule wording) and the hidden niche=accounting;
// no other page carries it; public/send.php prints it in the e-mail.
import { readFileSync } from 'node:fs';
const errors = [];
const e = (m) => errors.push(m);
const modal = (h) => (h.match(/<dialog class="lead-modal"[\s\S]*?<\/dialog>/) || [''])[0];
for (const p of ['seo-pro-ucetni-kancelare-praha', 'seo-pro-ucetni-kancelare-brno']) {
  const m = modal(readFileSync(`dist/${p}/index.html`, 'utf8'));
  const sel = (m.match(/<select[^>]*name="niche_goal"[^>]*>([\s\S]*?)<\/select>/) || [, ''])[1];
  const opts = [...sel.matchAll(/<option value="([^"]*)">/g)].map((x) => x[1]);
  if (opts.join('|') !== '|Víc poptávek na vedení účetnictví|Víc poptávek na další služby kanceláře|Pořádek na současném webu|Jiné nebo nevím') e(`${p}: options of niche_goal: ${opts}`);
  if (/name="niche_goal"[^>]*required/.test(m)) e(`${p}: the question must be optional`);
  if (!m.includes('Co je pro vás teď nejdůležitější? (nepovinné)')) e(`${p}: label`);
  if (!m.includes('<input type="hidden" name="niche" value="accounting"')) e(`${p}: hidden niche`);
  if (/daň|daňov|účetní (zákon|předpis)|DPH/i.test(sel + 'x')) e(`${p}: no tax wording in the question`);
}
for (const p of ['', 'audit-zdarma', 'konzultace', 'seo-pro-zubni-ordinace-praha', 'seo-pro-realitni-kancelare-praha', 'en', 'ru', 'uk', 'en/seo-for-accounting-firms-prague', 'ru/seo-dlya-buhgalterskih-kompanij-praga'])
  if (/niche_goal/.test(readFileSync(`dist/${p ? p + '/' : ''}index.html`, 'utf8'))) e(`/${p}: the question must stay on the two accounting pages only`);
if (!/'niche_goal' => /.test(readFileSync('public/send.php', 'utf8'))) e('send.php: niche_goal missing');
if (errors.length) { console.error('✗ check-lead-ask:\n  - ' + errors.join('\n  - ')); process.exit(1); }
console.log('✓ check-lead-ask: ok');
