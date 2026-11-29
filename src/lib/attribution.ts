// Browser side of the "source of the enquiry" feature (brief 29.11.2026): remembers the first and the last touch of a visitor in localStorage, only with the analytics consent
// (lib/track.ts reads the same flag), and hands them to the lead form. Without consent nothing is written, stored data is deleted after a refusal, and the form works as before.
import { classify, merge, type Stored } from './attribution-core';

const KEY = 'attribution_v1';
const consent = (): string | null => { try { return localStorage.getItem('analytics-consent'); } catch { return null; } };
const load = (): Stored | null => { try { const v = JSON.parse(localStorage.getItem(KEY) ?? 'null'); return v && typeof v === 'object' ? v : null; } catch { return null; } };
const save = (s: Stored | null) => { try { if (s) localStorage.setItem(KEY, JSON.stringify(s)); else localStorage.removeItem(KEY); } catch {} };

export function record(): void {
  try {
    const c = consent();
    if (c === 'denied') return save(null);
    if (c !== 'granted') return;
    save(merge(load(), classify(location.href, document.referrer, location.hostname, new Date()), new Date()));
  } catch {}
}
export function initAttribution(): void {
  record();
  document.addEventListener('analytics-consent', record); // the banner announces the choice
}
// GA4 client id from the _ga cookie ("GA1.1.<id>.<time>"), only with the consent.
const gaClientId = (): string => { try { const m = document.cookie.match(/(?:^|;\s*)_ga=GA\d+\.\d+\.(\d+\.\d+)/); return m ? m[1] : ''; } catch { return ''; } };

// Values for the hidden fields of a form and for the GA4 event; an empty object without consent or data.
export function formFields(): Record<string, string> {
  if (consent() !== 'granted') return {};
  const s = load();
  if (!s || !(s.first || s.last)) return {};
  const first = s.first ?? s.last!; const last = s.last ?? first;
  const out: Record<string, string> = { src_first: first.channel, src_last: last.channel, landing_first: first.landing, landing_last: last.landing, ga_client_id: gaClientId() };
  if (last.campaign) out.utm_campaign = last.campaign;
  if (last.content) out.utm_content = last.content;
  if (last.term) out.utm_term = last.term;
  if (first.click || last.click) out.click_id_type = last.click || first.click;
  if (last.referrer || first.referrer) out.referrer_domain = last.referrer || first.referrer;
  return out;
}
