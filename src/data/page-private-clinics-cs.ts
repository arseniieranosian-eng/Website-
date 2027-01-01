// Czech content of the commercial page /seo-pro-soukrome-kliniky-praha/ (brief of 22.12.2026, task B): SEO and GEO/AEO for private multi-department clinics in Prague. A page modelled on /seo-pro-zubni-ordinace-praha/.
// cs only, no hreflang pair. No SERP research, calculator or articles for this niche yet (later); the "Další články" block is removed until the author asks for it (22.12.2026).
// Defaults of the open questions: [?1] Full SEO "od 15 000 Kč měsíčně" (general minimum, NOT in the Title); [?2] the dates are placeholders (set by hand); [?3] / [?6] the "volno" line is shown only after the
// author fills CLINICS_CAPACITY below (no placeholder text is ever rendered); [?4] related cards = dental articles; [?5] file names follow the project convention (data/page-*-cs.ts, views/Page*CsPage.astro).
// Author's rules kept: no guarantee wording, no "nejlepší", no "doporučujeme / doporučíme", no clinic or competitor names, no medical statements (text about treatment is approved by the clinic's doctor).
// Deviation from the brief: FAQ "Co zahrnuje bezplatný audit?" follows the real scope of the audit page (technical errors: indexation, duplicates, other technical problems; speed, Core Web Vitals and the mobile version
// are NOT checked in the free audit), because the brief's wording (links, loading speed, mobile display) would contradict /audit-zdarma/.
import { walk } from '../lib/cs-typo';
import { PRICES, fmtKc } from './consulting-shared';

export const PAGE_CLINICS_PUBLISHED = '2026-12-22'; // placeholder [?2]
export const PAGE_CLINICS_MODIFIED = '2026-12-22'; // placeholder [?2]
// [?3] / [?6]: the author sets both by hand, e.g. { date: '5. 1. 2027', status: 'volno' }. While null, the "K [datum] obor soukromé kliniky: [stav]" line is not rendered anywhere.
export const CLINICS_CAPACITY: null | { date: string; status: 'volno' | 'obsazeno' } = null;
export const CLINICS_FULL_SEO_FROM = 30000; // [?1] general minimum of Full SEO (the page text and the Offer)

const nb = (s: string) => s.replace(/ /g, '\u00a0');
const kc = (n: number) => nb(fmtKc(n));
export const capacityLine = () => (CLINICS_CAPACITY ? `K ${CLINICS_CAPACITY.date} obor soukromé kliniky: ${CLINICS_CAPACITY.status}.` : null);

const raw = {
  lang: 'cs' as const,
  authorLabel: 'Autor',
  authorName: 'Arsenii Eranosian',
  updatedLabel: 'Aktualizováno',
  lead: 'Dělám SEO, GEO a AEO pro soukromé kliniky s více odděleními v Praze: technický základ webu, stránky služeb pro každé oddělení, profily lékařů a FAQ. Pracuji bez slibů výsledku a bez dlouhodobého závazku předem.',
  heroPhotoAlt: 'Ordinace soukromé kliniky s vyšetřovacím lůžkem',
  heroAudit: 'Chci bezplatný audit',
  heroConsulting: 'Domluvit konzultaci',

  doTitle: 'Co pro soukromou kliniku s více odděleními konkrétně dělám?',
  doAnswer: 'Připravím strukturu webu tak, aby každé oddělení kliniky mělo vlastní stránky služeb, profily lékařů a odpovědi na časté otázky pacientů. Řeším technický základ: rychlost, mobilní zobrazení, indexaci, kanonické URL a strukturovaná data. Součástí je i optimalizace profilu na Google Mapách a Mapy.com pro jednotlivé obory kliniky.',
  doMore: [
    'Stránky služeb: každé oddělení má vlastní stránku se seznamem služeb a každá služba vlastní stránku, která stručně říká, co služba je, pro koho je určena a co obnáší. Pacient tak najde právě to oddělení, které hledá, a vyhledávač i AI vidí, jaké služby klinika nabízí.',
    'Stránky lékařů: lékař má profilovou stránku se jménem, specializací a údaji, které klinika ověřila. Pacienti si lékaře často vyhledávají jménem. Texty o léčbě a zdravotní tvrzení musí schválit lékař příslušného oddělení; já připravuji strukturu, nadpisy a technickou stránku.',
    'FAQ, ceník a objednávání: odpovědi na časté otázky pacientů připravuji po odděleních, aby byly u služby, ke které patří. Ceník a způsob objednání mají být na webu snadno k nalezení. Používá-li klinika objednávací systém nebo portál třetí strany, zkontroluji, jak je provázán s webem.',
    'Mapy: profil na Google Mapách (Google Business Profile) vedu pro jednotlivé obory kliniky v rámci mapové optimalizace. {maps|Mapy.com} je samostatná služba a účtuje se zvlášť.',
  ],

  coopTitle: 'Jak probíhá spolupráce?',
  coopAnswer: 'Začínám {audit|bezplatným technickým auditem}, jehož prezentaci pošlu do 24 hodin bez telefonátu. Na základě výsledků se můžete rozhodnout pro {consulting|konzultaci}, {start|tříměsíční SEO start}, nebo {fullSeo|celoroční Full SEO}. Rozsah přizpůsobím počtu oddělení a aktuálnímu stavu webu kliniky. Spolupráce běží na základě písemné smlouvy.',

  priceTitle: 'Kolik to stojí?',
  priceNote: 'Ceny jsou orientační a stanovují se individuálně.',
  priceCta: 'Chci bezplatný audit',
  whyLinkLead: 'Celé vysvětlení a kalkulačka:',
  whyLinkText: 'Kolik stojí SEO pro soukromou kliniku?',
  whyTitle: `Proč od ${nb(String(CLINICS_FULL_SEO_FROM).replace(/\B(?=(\d{3})+(?!\d))/g, ' '))} Kč měsíčně?`,
  whyText: 'Cena Full SEO závisí na rozsahu práce. U kliniky s více odděleními ji nejvíc určuje počet oddělení, služeb a lékařů, které je třeba popsat, a počet profilů na mapách. Čím víc oddělení, tím víc stránek a tím víc práce. Pevné hranice neuvádím, přesný rozsah poznám až po bezplatném auditu technických chyb. Roční smlouvu uzavírám teprve po něm.',

  // Block with a part of the research (patch of 23.12.2026): a paragraph + a text link to the article; the date comes from the article's constant (one source of truth).
  obsTitle: 'Co ukazují výsledky vyhledávání u dotazu „soukromá klinika Praha“?',
  obsAnswer: 'Google a Seznam u tohoto dotazu sdílejí jen 12 z 40 webů. V Googlu jsou téměř jen weby klinik, na Seznamu je z 36 výsledků 15 katalogů, například firmy.cz. Více než polovina titulků ve výsledcích je kratší než 50 znaků. Klinika proto potřebuje znát výsledky v obou vyhledávačích.',
  obsLinkBefore: 'Celé srovnání najdete ve studii ',
  obsLinkText: '„Soukromá klinika v Praze: Google a Seznam sdílejí jen 12 z 40 webů“',
  obsLinkAfter: '.',
  obsSource: 'Zdroj: vlastní analýza výsledků Google.cz a Seznam.cz, {DATUM}.',
  moreTitle: 'Další články',
  moreAll: 'Všechny články',
  fitTitle: 'Pro koho SEO dává smysl a pro koho ne?',
  fitAnswer: 'SEO se hodí pro kliniky, které mají vlastní web a chtějí z něj získávat poptávky bez placené reklamy. Podmínkou je ochota investovat čas do schvalování lékařských textů. Pokud klinika nemá web, teprve ho plánuje, nebo preferuje pouze placenou reklamu, SEO zatím nedává smysl.',
  fitYesTitle: 'SEO se hodí, když',
  fitYes: ['klinika má vlastní web a chce z něj získávat poptávky bez placené reklamy,', 'lékaři mají čas schvalovat texty o léčbě,', 'klinika chce web průběžně doplňovat po odděleních.'],
  fitNoTitle: 'SEO zatím nedává smysl, když',
  fitNo: ['klinika nemá web nebo ho teprve plánuje,', 'klinika preferuje pouze placenou reklamu,', 'klinika nechce o webu nic měnit nebo čeká výsledek v pevném termínu.'],

  check: {
    title: 'Má web vaší kliniky strukturu pro každé oddělení?',
    intro: 'Zaškrtněte, co na webu vaší kliniky již funguje. Nic se nikam neukládá ani neodesílá.',
    items: [
      { text: 'Každé oddělení má na webu vlastní stránku se seznamem služeb.', hint: 'Vytvořte pro každé oddělení vlastní stránku, kde budou vypsány služby, které oddělení poskytuje.' },
      { text: 'Každá služba má vlastní stránku s popisem a pro koho je určena.', hint: 'Každá služba by měla mít vlastní stránku s krátkým popisem, pro koho je určena a co obnáší. Text o léčbě schvaluje lékař.' },
      { text: 'Lékaři mají na webu profilové stránky se jménem a specializací.', hint: 'Přidejte lékařům profilové stránky se jménem, specializací a případně fotografií. Pacienti si lékaře často vyhledávají jménem.' },
      { text: 'Web obsahuje stránku s odpověďmi na časté otázky pacientů.', hint: 'Přidejte stránku s odpověďmi na nejčastější otázky pacientů, ideálně rozdělenou podle oddělení nebo oborů.' },
      { text: 'Stránky služeb mají srozumitelné URL bez dlouhých čísel.', hint: 'Použijte ve stránkách služeb čitelná slova místo dlouhých čísel nebo automaticky generovaných řetězců.' },
      { text: 'Web má strukturovaná data (JSON-LD), která odpovídají viditelnému textu.', hint: 'Přidejte strukturovaná data (JSON-LD) a zkontrolujte, že odpovídají textu viditelnému na stránce.' },
    ],
    show: 'Zobrazit výsledek',
    restart: 'Začít znovu',
    all: 'Všech šest bodů je splněno. Zkontrolujte je znovu po každé větší změně webu.',
    most: 'Většina bodů je splněna. Tyto zatím chybí:',
    few: 'Několik bodů zatím chybí:',
    disclaimer: 'Rychlý orientační přehled, ne audit vašeho webu.',
    noscript: 'Pro zobrazení testu zapněte JavaScript, nebo projděte kroky výše.',
  },

  faqTitle: 'Časté otázky',
  faq: [
    { q: 'Kolik stojí SEO pro soukromou kliniku?', a: `Cena závisí na velikosti kliniky a počtu oddělení. Bezplatný audit pokrývá pouze technické chyby webu. Konzultace stojí od ${kc(PRICES.questions)} za hodinu. Full SEO pro kliniku s více odděleními začíná od ${kc(CLINICS_FULL_SEO_FROM)} měsíčně; skutečná cena závisí na rozsahu webu, počtu služeb a konkurenčnosti jednotlivých oborů.` },
    { q: 'Musí mít klinika vlastní web, nebo stačí profil na mapách?', a: 'Vlastní web je důležitý, protože katalogy a agregátory neumožňují odlišit jednotlivá oddělení kliniky ani zobrazit strukturu služeb, odborníky a ceník. Na mapách se zobrazí jen název a adresa. Web navíc umožňuje přidat strukturovaná data, vlastní FAQ a stránky služeb pro každý obor.' },
    { q: 'Kdo schvaluje texty o léčbě?', a: 'Texty o léčebných postupech a zdravotních tvrzeních musí schválit lékař příslušného oddělení kliniky. Já dodám SEO strukturu, nadpisy a doporučení pro vyhledávače, ale lékařský obsah připravuje nebo schvaluje odborník z kliniky. Bez jeho schválení text nepublikuji. Schvalovací proces domluvíme na začátku spolupráce.' },
    { q: 'Co zahrnuje bezplatný audit?', a: 'Bezplatný audit pokrývá technické chyby webu: chyby indexace, duplicity a další technické problémy. Prezentaci pošlu do 24 hodin bez telefonátu a bez závazků. Rychlost načítání, mobilní zobrazení, obsah, texty, strategii ani konkurenční analýzu audit neřeší; ty jsou součástí placených služeb.' },
    { q: 'Kdy se projeví první změny?', a: 'Kliniky s více odděleními mají zpravidla větší web a více stránek k optimalizaci. Základní technické úpravy se projeví během prvních týdnů po implementaci. Viditelné změny v organickém vyhledávání obvykle nastávají po dvou až čtyřech měsících pravidelné práce; u konkurenčních oborů může trvat i déle.' },
    { q: 'Řešíte i profily na katalozích a agregátorech?', a: 'Profily na katalozích, agregátorech a mapových portálech řeším v rámci mapové optimalizace. Pokud klinika používá objednávkový systém nebo portál třetí strany, zkontroluji jeho provázání s webem a konzistenci údajů. Samotný profil na portálu třetí strany ale přímo nespravuji; to je na straně kliniky.' },
  ],

  endTitle: 'Chcete vědět, jaké technické chyby má web vaší kliniky?',
  endCta: 'Chci bezplatný audit',
  endConsulting: 'Domluvit konzultaci',

  schema: {
    serviceName: 'SEO a GEO/AEO pro soukromé kliniky v Praze',
    serviceType: 'SEO a GEO/AEO pro soukromé kliniky',
    areaServed: 'Praha',
    audience: 'soukromé kliniky',
  },
};
export const PAGE_CLINICS_CS = walk(raw);
