// Czech niche landing page /seo-pro-pocitacove-herny-praha/ "SEO a GEO/AEO pro počítačové herny v Praze" (brief of 25.10.2026; cs only, hreflang self-reference only, no x-default). Own structure: how the niche differs
// (page types), what I do (bullets), for whom, local presence (Mapy only linked), audit scope (table + technical checklist), cooperation, FAQ (7). Defaults taken (no answers to the brief's questions): slug as in the
// brief, NO observation block (the 12 viewed sites have no date and no findings), NO link to the audit video of the related niche (the author's decision is open), no "Související články" block, no consultation sentence
// next to the maps. Safety rules: always "počítačová herna / herní klub / gaming klub / esport aréna" (the bare "herna" is never used: gambling ambiguity), nothing about minors, age limits, children's birthdays or safety,
// no competitors / aggregators / booking platforms, no prices, no case in the niche, "2–3 měsíce" only about the author's own projects, "agentura" never about the author, only "SEO a GEO/AEO". Review every 90 days (23. 1. 2027).
import { priceAnswerCs, priceFaqCs } from './niche-prices';
import SUMMARIES from './niche-summaries.json';
import { walk } from '../lib/cs-typo';

// Publication date of this address (the brief: 25. 10. 2026); do NOT bump it when the page is edited.
export const NICHE_GAMING_PUBLISHED = '2026-10-25';
// Capacity date confirmed by the author on 08.11.2026 (the field stays free). The Russian page keeps its own date (GAMING_CAPACITY_DATE_RU) until the author decides.
export const GAMING_CAPACITY_DATE = '5. 12. 2026'; // 05.12.2026 (was 8. 11. 2026): the author confirms that "volný" is still true
export const GAMING_CAPACITY_DATE_RU = '25.10.2026';

const raw = {
  lang: 'cs' as const,
  published: NICHE_GAMING_PUBLISHED,
  authorLabel: 'Autor',
  authorName: 'Arsenii Eranosian',
  updatedLabel: 'Aktualizováno',

  lead: SUMMARIES['/seo-pro-pocitacove-herny-praha/'], // summary block (brief of 31.10.2026): data/niche-summaries.json
  heroAudit: 'Chci bezplatný audit',
  heroConsulting: 'Domluvit konzultaci',

  diffTitle: 'Čím se SEO počítačové herny liší od jiných oborů?',
  diffAnswer: 'Zájemce o počítačovou hernu hledá hlavně v okolí a chce rychle zjistit tři věci: kolik to stojí, jak si rezervovat místo a co je v nabídce. Web proto potřebuje samostatné stránky tarifů, vybavení, rezervací a akcí a stejné údaje jako profil na mapách.',
  diffLead: 'Typy stránek, na kterých to stojí:',
  diff: ['tarify a ceník', 'vybavení', 'rezervace', 'akce a firemní akce', 'kontakt, mapa a otevírací hodiny'],

  doTitle: 'Co pro počítačovou hernu dělám?',
  doAnswer: 'Připravím technický základ webu, aby vyhledávače viděly stránky služeb, tarifů, vybavení a akcí. Doplním přímé odpovědi na časté dotazy a strukturu, kterou umí číst i AI. Rezervace řeším jako cíl stránek. Profily na mapách jsou součástí balíčků Start a Full SEO.',
  do: [
    'technický základ webu',
    'stránky tarifů, vybavení a akcí',
    'rezervace jako cíl stránky',
    'FAQ',
    'příprava na GEO/AEO: přímé odpovědi, tabulky, aktuální údaje',
    'profil a recenze na mapách jsou součástí balíčků Start a Full SEO',
  ],
  doLead: 'Rozsah popisují stránky',
  doLinks: [
    { page: 'start' as const, text: 'SEO start na 3 měsíce' },
    { page: 'fullSeo' as const, text: 'Full SEO na rok' },
  ],
  doMapsLink: 'SEO pro Mapy',
  doGeoLead: 'GEO/AEO je součástí každé služby, popisuji ho na stránce',
  doGeoLink: 'SEO a GEO/AEO',

  forTitle: 'Pro koho je to?',
  forAnswer: 'Služba je pro jednu počítačovou hernu, menší síť klubů nebo esport arénu v Praze, která chce, aby ji zájemci našli na webu i v odpovědích AI. Začínáme technickým základem webu a pokračujeme stránkami tarifů, rezervací a akcí a odpověďmi na časté dotazy.',

  // Observation block (brief of 08.11.2026): measurements of 07.11.2026, query "počítačová herna praha", mobile browser, Prague, English interface; 11 sites of the clubs themselves, catalogues excluded.
  obsTitle: 'Co jsem zjistil na webech počítačových heren v Praze?',
  // brief of 05.12.2026: shortened to a "trust demo" with a link to the study. Old text (obsAnswer): 'K 7. 11. 2026 jsem v Praze prohlédl 11 webů počítačových heren: u 10 chybělo FAQ, u všech blog a osm mělo všechny služby na jedné stránce. Ve zdrojovém kódu jsem strukturovaná data nenašel. Nad výsledky navíc stojí reklama, AI Overview a mapy, takže SEO je jen jeden z kanálů. Pozici nezaručuji.'
  // obsNote: 'Je to můj pozorovací vzorek, ne průzkum trhu: jeden dotaz („počítačová herna praha“), jedno zařízení, jeden den. Názvy heren a katalogů neuvádím.' obsWeak: 'Proč jsou tyto weby vpředu, nevím: … Domněnkou je, že … Mým cílem je, aby jím byl váš web. Výsledek ani pozici nezaručuji.'
  obsAnswer: 'K 7. 11. 2026 jsem prošel 11 webů heren v Praze pro dotaz „počítačová herna praha“ (jeden dotaz, jedno zařízení, jeden den). U všech chyběl blog a u deseti FAQ. Je to můj pozorovací vzorek, ne průzkum trhu, a nevysvětluje, proč jsou weby na svých pozicích.',
  obsLinkLead: 'Celé pozorování:',
  obsLinkText: 'Proč jsou ve vyhledávání vpředu i počítačové herny se slabým SEO?',
  obsSource: { before: 'Google Search Central, Systémy řazení (ranking systems guide),', href: 'https://developers.google.com/search/docs/appearance/ranking-systems-guide', after: ', Last updated 2025-12-10, zkontrolováno 7. 11. 2026.' },

  auditTitle: 'Co obsahuje bezplatný audit a co ne?',
  auditAnswer: 'Bezplatný audit je technický: kontroluji indexaci, duplicity a další technické chyby webu. Prezentaci dostanete do 24 hodin, bez hovoru a bez závazku. Nezahrnuje klíčová slova, konkurenci, mapy, viditelnost v AI, rychlost ani mobilní verzi. Další oblasti řeší placené služby, o kterých rozhodujete až po auditu.',
  audit: {
    head: ['Co obsahuje', 'Co neobsahuje'],
    rows: [
      ['indexace', 'klíčová slova'],
      ['duplicity', 'konkurence'],
      ['další technické chyby', 'mapy a viditelnost v AI'],
      ['prezentace do 24 hodin, bez hovoru a bez závazku', 'rychlost a mobilní verze'],
    ],
  },
  auditNote: 'Strukturu, obsah, konverzi a FAQ audit nehodnotí: to řeší placená konzultace nebo balíček Start.',
  auditChecksLead: 'Co se technicky kontroluje na webu počítačové herny:',
  auditChecks: [
    'jsou stránky služeb, tarifů a poboček v indexu',
    'vidí vyhledávač obsah stránek s rezervacemi (widgety, iframe)',
    'nevytváří kalendář a parametry v adrese duplicitní adresy',
    'jsou stránky akcí a jejich staré verze v pořádku',
    'jsou jazykové verze (pokud existují) správně označené',
    'shoduje se název, adresa a telefon na webu (NAP)',
  ],
  auditLead: 'Podrobnosti k auditu najdete na stránce',
  auditLink: 'Bezplatný audit',

  priceTitle: 'Kolik to stojí?',
  priceAnswer: priceAnswerCs('gaming'),
  coopTitle: 'Jak spolupráce probíhá?',
  coopAnswer: `Začnete bezplatným technickým auditem. Chcete-li řešit i strukturu a obsah webu, následuje placená konzultace, balíček Start nebo průběžné Full SEO. Rozsah a cenu najdete na stránkách jednotlivých služeb. Pracuji současně nejvýše se třemi firmami z jednoho oboru; k ${GAMING_CAPACITY_DATE} je obor volný.`,
  coopLinks: [
    { page: 'consulting' as const, text: 'SEO konzultace' },
    { page: 'start' as const, text: 'SEO start na 3 měsíce' },
    { page: 'fullSeo' as const, text: 'Full SEO na rok' },
  ],

  faqTitle: 'Časté otázky',
  faq: [
    priceFaqCs('gaming', 'počítačovou hernu'),
    { q: 'Potřebuje počítačová herna web, když má sociální sítě?', a: 'Sociální sítě slouží stávající komunitě. Ceník, rezervace, adresu a otevírací hodiny může mít počítačová herna také na vlastním webu pod svou kontrolou. Web a sociální sítě plní různé role. Co potřebuje konkrétní počítačová herna, záleží na tom, odkud jí dnes zájemci přicházejí.' },
    // Answer replaced on 08.11.2026 (brief of 08.11.2026): the niche has no own projects, so the period "2–3 měsíce" is not confirmed by data of the niche.
    { q: 'Jak dlouho trvá SEO?', a: 'Čas ani výsledek nelze zaručit, protože záleží na stavu webu, na konkurenci a na rozsahu úprav. Nejdřív proběhne bezplatný technický audit, který ukáže chyby indexace a duplicitní stránky. Podle něj se dohodne postup. Žádný termín slíbit nemohu, proto ho neuvádím.' },
    { q: 'Čím se SEO liší od reklamy?', a: 'Reklama a SEO jsou různé kanály: reklama se platí po dobu kampaně, SEO vyžaduje průběžnou práci na webu. Čas ani výsledek nelze zaručit u žádného z nich. Co se hodí, závisí na rozpočtu a na cílech. Nejdřív se vyplatí zjistit, odkud přicházejí zájemci dnes.' },
    { q: 'Co dělá bezplatný audit u webu s rezervacemi?', a: 'Zkontroluji, zda vyhledávač vidí stránky s rezervacemi, zda widgety a iframe nebrání indexaci a zda kalendář nebo parametry v adrese nevytvářejí duplicity. Do auditu nepatří klíčová slova, konkurence, mapy, viditelnost v AI, rychlost a mobilní verze.' },
    { q: 'Kolik firem z oboru obsluhujete současně?', a: `Pracuji současně nejvýše se třemi firmami z jednoho oboru. Jde o limit mé kapacity, ne o exkluzivitu. K ${GAMING_CAPACITY_DATE} je obor počítačových heren volný. Změní-li se to, údaj na stránce aktualizuji, aby byl vždy platný a stejný ve všech jazykových verzích.` },
  ],

  endTitle: 'Další krok',
  endText: 'Chcete vědět, jestli má váš web technické chyby, které brání indexaci stránek tarifů nebo rezervací? Začněte bezplatným technickým auditem.',
  endCta: 'Chci bezplatný audit',
  endConsulting: 'Domluvit konzultaci',

  schema: {
    serviceName: 'SEO a GEO/AEO pro počítačové herny',
    serviceType: 'SEO a GEO/AEO',
    areaServed: 'Praha',
    description: 'SEO a GEO/AEO pro počítačové herny, herní kluby a esport arény v Praze: technický základ webu, stránky tarifů, rezervací a akcí, odpovědi na časté dotazy a příprava na doporučení v odpovědích AI.',
  },
};

export const NICHE_GAMING_CS = walk(raw);
