// Home page selector "Nevíte, kde začít?" (brief of 15.12.2026). Prices come from the shared sources, so they cannot differ from the service pages.
import { PRICES, fmtKc } from './consulting-shared';
import { START_PRICE } from './start-shared';
import { FULLSEO_MONTHLY } from './fullseo-shared';
import { MAPS_FULL_MONTHLY, MAPS_MIN_MONTHS } from './maps-shared';

const kc = (n: number) => fmtKc(n).replace(/ /g, ' ');

export type PickerResult = 'audit' | 'consulting' | 'start' | 'fullSeo' | 'maps';

export const PICKER_CS = {
  title: 'Nevíte, kde začít?',
  intro: 'Odpovězte na 2–3 otázky a ukážeme službu, která odpovídá vaší situaci.',
  noscript: 'Pro výběr služby vypněte blokování skriptů nebo se podívejte na přehled služeb níže.',
  pathLabel: 'Potřebujete:',
  restart: 'Začít znovu',
  disclaimer: 'Výběr je orientační — bezplatný audit ukáže, co váš web skutečně potřebuje.',
  // tree: option value -> next step id (q2 / q3) or result key
  steps: {
    q1: { question: 'Co teď nejvíc potřebujete?', options: [
      { v: 'a', text: 'Zjistit, jestli je můj web v pořádku', crumb: 'zjistit stav webu', next: 'audit' },
      { v: 'b', text: 'Poradit se, jak na SEO', crumb: 'poradit se', next: 'q2' },
      { v: 'c', text: 'Začít se SEO systematicky', crumb: 'začít systematicky', next: 'q3' },
      { v: 'd', text: 'Zviditelnit firmu na mapách', crumb: 'mapy', next: 'maps' },
    ] },
    q2: { question: 'Jaký typ pomoci hledáte?', options: [
      { v: 'a', text: 'Jednorázovou konzultaci s plánem', crumb: 'jednorázová konzultace', next: 'consulting' },
      { v: 'b', text: 'Chci, aby se o SEO postaral specialista', crumb: 'specialista se postará', next: 'q3' },
    ] },
    q3: { question: 'Jak dlouho chcete spolupracovat?', options: [
      { v: 'a', text: 'Mám 3 měsíce na rozjezd', crumb: '3 měsíce na rozjezd', next: 'start' },
      { v: 'b', text: 'Dlouhodobě — chci stabilní růst', crumb: 'dlouhodobě', next: 'fullSeo' },
    ] },
  },
  results: {
    audit: { title: 'Bezplatný audit', text: 'Zkontroluju technický stav vašeho webu a do 24 hodin pošlu přehled chyb s prezentací.', price: 'Zdarma', cta: 'Chci bezplatný audit' },
    consulting: { title: 'Konzultace', text: 'Online nebo osobně v Praze. Projdeme stav webu, priority a plán na 12 měsíců.', price: `od ${kc(PRICES.questions)} / hodina`, cta: 'Domluvit konzultaci' },
    start: { title: 'SEO Start na 3 měsíce', text: 'Audit, opravy, klíčová slova, optimalizace hlavních stránek a profily na mapách — vše za 3 měsíce.', price: kc(START_PRICE), cta: 'Více o SEO Startu' },
    fullSeo: { title: 'Full SEO na rok', text: 'Kompletní SEO, GEO/AEO, obsah, linkbuilding a mapy. Týdenní reporty, písemná smlouva na 12 měsíců.', price: `od ${kc(FULLSEO_MONTHLY)} / měsíc`, cta: 'Více o Full SEO' },
    maps: { title: 'Lokální SEO — Mapy', text: 'Google Business Profile, Mapy.com a Firmy.cz — nastavení, optimalizace a práce s recenzemi.', price: `balíček ${kc(MAPS_FULL_MONTHLY)} / měsíc za profil, min. ${MAPS_MIN_MONTHS} měsíce`, cta: 'Více o mapách' },
  },
};
