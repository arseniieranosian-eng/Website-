// Where a visitor came from (brief "source of the enquiry", 29.11.2026). Pure logic, no browser access, so that scripts/check-attribution.mjs can test it.
// ANY channel is recorded: a UTM source is kept as it is, a click id gives its ad channel, an unknown referrer becomes "domain / referral". The lists below only
// give a known site its short name and its kind (organic / social / ai); a site that is not listed is never dropped, it is recorded as a referral. Extend the lists freely.
export const OWN_HOSTS = ['seo-eranosian.com'];
export const FIRST_TOUCH_DAYS = 90;
export const LAST_TOUCH_DAYS = 30;

type Kind = 'organic' | 'social' | 'ai';
// [host pattern, short name, kind]; the first match wins.
export const KNOWN_SITES: [RegExp, string, Kind][] = [
  [/(^|\.)google\./, 'google', 'organic'], [/(^|\.)bing\.com$/, 'bing', 'organic'], [/(^|\.)yahoo\./, 'yahoo', 'organic'], [/(^|\.)duckduckgo\.com$/, 'duckduckgo', 'organic'],
  [/(^|\.)(yandex\.[a-z]+|ya\.ru)$/, 'yandex', 'organic'], [/(^|\.)seznam\.cz$/, 'seznam', 'organic'], [/(^|\.)ecosia\.org$/, 'ecosia', 'organic'], [/(^|\.)search\.brave\.com$/, 'brave', 'organic'],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, 'facebook', 'social'], [/(^|\.)instagram\.com$/, 'instagram', 'social'], [/(^|\.)linkedin\.com$/, 'linkedin', 'social'], [/(^|\.)(t\.me|telegram\.org|telegram\.me)$/, 'telegram', 'social'],
  [/(^|\.)(youtube\.com|youtu\.be)$/, 'youtube', 'social'], [/(^|\.)(t\.co|twitter\.com|x\.com)$/, 'x', 'social'], [/(^|\.)reddit\.com$/, 'reddit', 'social'], [/(^|\.)threads\.(net|com)$/, 'threads', 'social'], [/(^|\.)tiktok\.com$/, 'tiktok', 'social'],
  [/(^|\.)(chatgpt\.com|chat\.openai\.com|openai\.com)$/, 'chatgpt', 'ai'], [/(^|\.)perplexity\.ai$/, 'perplexity', 'ai'], [/(^|\.)gemini\.google\.com$/, 'gemini', 'ai'], [/(^|\.)claude\.ai$/, 'claude', 'ai'], [/(^|\.)copilot\.microsoft\.com$/, 'copilot', 'ai'],
];
// utm_source values that mean an AI assistant (ChatGPT adds only utm_source=chatgpt.com to the links it shows).
const AI_UTM_SOURCES = /^(chatgpt(\.com)?|openai|perplexity(\.ai)?|gemini|claude(\.ai)?|copilot)$/;
// click ids that mark paid traffic when the link has no UTM tags: [parameter, channel]
const CLICK_IDS: [string, string][] = [['gclid', 'google / cpc'], ['msclkid', 'bing / cpc'], ['fbclid', 'facebook / paid_social (no UTM)'], ['ttclid', 'tiktok / paid_social (no UTM)']];

export interface Touch { channel: string; source: string; medium: string; referrer: string; landing: string; click: string; campaign: string; content: string; term: string; ts: string }
export interface Stored { first?: Touch; last?: Touch }
export const DIRECT = 'direct / none';

const clean = (s: string | null | undefined, n = 60) => (s ?? '').trim().toLowerCase().replace(/\s+/g, ' ').slice(0, n);
const free = (s: string | null | undefined, n = 80) => (s ?? '').trim().replace(/\s+/g, ' ').slice(0, n);
const hostOf = (u: string) => { try { return new URL(u).hostname.toLowerCase(); } catch { return ''; } };
const isOwn = (host: string, current: string) => !!host && (host === current || OWN_HOSTS.some((o) => host === o || host.endsWith('.' + o)));

// The touch of the current page view, or null for internal navigation (that never changes the stored source).
export function classify(href: string, referrer: string, currentHost: string, now: Date): Touch | null {
  let url: URL;
  try { url = new URL(href); } catch { return null; }
  const q = url.searchParams;
  const refHost = hostOf(referrer);
  const internal = isOwn(refHost, currentHost);
  const utmSource = clean(q.get('utm_source')); const utmMedium = clean(q.get('utm_medium'));
  const click = CLICK_IDS.find(([p]) => q.has(p));
  const known = refHost ? KNOWN_SITES.find(([re]) => re.test(refHost)) : undefined;
  const t: Touch = { channel: '', source: '', medium: '', referrer: internal ? '' : refHost.replace(/^www\./, ''), landing: url.pathname, click: click ? click[0] : '', campaign: free(q.get('utm_campaign')), content: free(q.get('utm_content')), term: free(q.get('utm_term')), ts: now.toISOString() };
  const set = (source: string, medium: string) => { t.source = source; t.medium = medium; t.channel = `${source} / ${medium}`; return t; };
  if (internal && !utmSource && !utmMedium && !click) return null;           // internal navigation
  if (utmSource && AI_UTM_SOURCES.test(utmSource)) return set(utmSource, 'ai'); // AI assistant named in utm_source, even without utm_medium (before rule 1)
  if (utmSource || utmMedium) return set(utmSource || (known ? known[1] : '') || '(not set)', utmMedium || '(not set)'); // rule 1: any UTM source / medium is recorded as it is
  if (click) { const [s, m] = click[1].split(' / '); return set(s, m); }          // rule 2-3: paid click id without UTM
  if (refHost && !internal) return known ? set(known[1], known[2]) : set(refHost.replace(/^www\./, ''), 'referral'); // known site, or any other site as a referral
  return set('direct', 'none');
}

const ageDays = (iso: string, now: Date) => (now.getTime() - new Date(iso).getTime()) / 86400000;
// Merges the touch of this page view into the stored first / last touch (first: 90 days, never overwritten while valid; last: 30 days, overwritten by every new non-direct touch).
export function merge(prev: Stored | null, t: Touch | null, now: Date): Stored | null {
  const p: Stored = { first: prev?.first, last: prev?.last };
  if (p.first && !(ageDays(p.first.ts, now) <= FIRST_TOUCH_DAYS)) p.first = undefined;
  if (p.last && !(ageDays(p.last.ts, now) <= LAST_TOUCH_DAYS)) p.last = undefined;
  if (!t) return p.first || p.last ? p : null;                                  // internal navigation: nothing changes
  if (!p.first) p.first = t;
  if (t.channel === DIRECT) { if (!p.last) p.last = p.first.channel === DIRECT ? t : p.first; } // a direct visit never overwrites a real source
  else p.last = t;
  return p;
}
