// Trust bar (cs): one data source for the tiles, the figures match the case pages. HTML text only, every tile carries its
// period. Used on /o-mne/ (the brief also names the home page; the accepted home brief has no numbers block, so it is not there).
import { walk } from '../lib/cs-typo';

export const TRUST_CS = walk({
  tiles: [
    { art: 'forms' as const, value: '×24', label: 'poptávek z formuláře', caption: 'překladatelská agentura, jaro → léto 2026, od nízké základny' },
    { art: 'visits' as const, value: '1 200 → 10 500', label: 'návštěv za měsíc (+775 %)', caption: 'tiskárna, červenec 2024 → červenec 2025' },
    { art: 'platform' as const, value: '+55 %', label: 'organické návštěvnosti', caption: 'nová vzdělávací platforma, březen → září 2025' },
    { art: 'markets' as const, value: '5 trhů', label: 'Česko, Španělsko, Bulharsko, Rusko, Indie', caption: 'projekty podle období v přehledu zkušeností' },
    { art: 'langs' as const, value: '5 jazyků', label: 'obsahu: cs, en, es, ru, uk', caption: 'obsah adaptuji, ne jen překládám' },
    { art: 'speed' as const, value: '≈ 12 h', label: 'průměrná doba odeslání bezplatného technického auditu', caption: 'odesílám do 24 hodin · bez hovoru, bez závazku' },
  ],
  note: 'Názvy klientů nezveřejňuji. Počty a procenta jsou relativní data. Průměrná doba odeslání vychází z mých auditů.',
  more: 'Všechny případové studie',
});
