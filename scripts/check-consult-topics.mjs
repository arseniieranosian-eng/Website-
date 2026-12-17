// Post-build check of the topic selector on the four consultation pages (cs: brief of 17.12.2026; en / ru / uk: the same block):
// seven topics, seven preparation items, one redesign topic, two format cards with the price of the page's own price table,
// two buttons to #form, a noscript line, and a script with no network / storage / analytics.
import { readFileSync } from './fs-clean.mjs';

const PAGES = {
  cs: { file: 'dist/konzultace/index.html', h2: 'Nevíte, co na konzultaci řešit?', noscript: 'Pro výběr témat vypněte blokování skriptů', cta: 'Mám zájem o konzultaci', restart: 'Začít znovu' },
  en: { file: 'dist/en/consulting/index.html', h2: 'Not sure what to discuss at the consultation?', noscript: 'To use the topic selector, enable scripts', cta: 'I am interested in a consultation', restart: 'Start again' },
  ru: { file: 'dist/ru/konsultacii/index.html', h2: 'Не знаете, что обсудить на консультации?', noscript: 'Чтобы воспользоваться выбором тем', cta: 'Хочу консультацию', restart: 'Начать заново' },
  uk: { file: 'dist/uk/konsultatsii/index.html', h2: 'Не знаєте, що обговорити на консультації?', noscript: 'Щоб скористатися вибором тем', cta: 'Хочу консультацію', restart: 'Почати спочатку' },
};
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const txt = (s) => dec(s.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const errors = [];
for (const [lang, P] of Object.entries(PAGES)) {
  const e = (m) => errors.push(`[${lang}] ${m}`);
  const h = readFileSync(P.file, 'utf8');
  const at = h.indexOf(`${P.h2}</h2>`);
  if (at < 0) { e('selector heading missing'); continue; }
  const tp = h.slice(at, h.indexOf('</section>', at));
  const t = txt(tp);
  if ([...tp.matchAll(/<label class="topics__opt"><input type="checkbox"/g)].length !== 7) e('seven checkboxes expected');
  if ([...tp.matchAll(/<li data-prep="/g)].length !== 7) e('seven preparation items expected');
  if ([...tp.matchAll(/data-redesign="1"/g)].length !== 1) e('exactly one redesign topic');
  const cards = [...tp.matchAll(/<div class="card topics__card"[^>]*>\s*<h3>([^<]*)<\/h3>/g)].map((m) => dec(m[1]));
  if (cards.length !== 2) e('two format cards expected');
  const page = txt(h.replace(tp, ''));
  const prices = cards.map((c) => (c.match(/\d[\d ,.\u00a0]*\d\s?(?:Kč|CZK)/) || [''])[0].replace(/\u00a0/g, ' '));
  if (prices.some((p) => !p) || prices[0] === prices[1]) e(`each card needs its own price: ${JSON.stringify(cards)}`);
  // the page's own price table (or price block) must show the same prices as the cards
  if (lang !== 'cs' && prices.some((p) => p && !page.includes(p))) e(`prices of the cards are not on the rest of the page: ${JSON.stringify(prices)}`);
  if ([...tp.matchAll(/<a class="btn btn--primary" href="#form"[^>]*>([^<]*)<\/a>/g)].filter((m) => m[1] === P.cta).length !== 2) e(`two "${P.cta}" buttons to #form`);
  if (!t.includes(P.restart)) e('restart button');
  if (!h.includes(P.noscript)) e('noscript text');
  const sc = (tp.match(/<script[\s\S]*?<\/script>/) || [''])[0];
  if (!sc || /fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|document\.cookie|gtag|dataLayer|WebSocket/.test(sc)) e('script: no network / storage / analytics');
  if (lang === 'uk' && /[ыэъё]/i.test(t)) e('Ukrainian text must not contain ы э ъ ё');
  if (lang !== 'ru' && lang !== 'uk' && /[а-яіїєґ]/i.test(t)) e('Cyrillic in a non-Cyrillic block');
  if (/zaručíme|získáte klienty|zvýšíme návštěvnost|nejlepší volba|гарантируем|гарантуємо|we guarantee|guaranteed|best choice/i.test(t)) e('forbidden wording');
}
if (errors.length) {
  console.error(`\nConsultation topic selector check failed (${errors.length}):\n- ` + errors.join('\n- '));
  process.exit(1);
}
console.log('Consultation topic selector check passed: cs, en, ru, uk.');
