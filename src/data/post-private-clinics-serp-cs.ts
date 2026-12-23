// Czech content of the research article /blog/soukroma-klinika-praha-google-seznam/ (brief of 23.12.2026): the results of the query "soukromá klinika Praha" on Google.cz and Seznam.cz.
// Source of the numbers: the author's table "SERP Soukromá klinika Praha (Google + Seznam)"; the key numbers were recounted from it on 23.12.2026 (see report-private-clinics-serp-article.md).
// Plain language in the body; the technical details are in a closed <details>. No interactive. The texts are as in the brief (word counts of the answers measured there); walk() only sets the non-breaking spaces.
// Domains are named neutrally (firmy.cz, doktor.cz, znamylekar.cz, agel.cz) and only in aggregate. No promises of positions or patients. Forbidden words: zaručíme, zaručujeme, nejlepší, doporučujeme, doporučíme.
import { walk } from '../lib/cs-typo';

// The dates are the author's, set by hand when the article goes out; empty string = no date in the byline and in the markup. Do NOT invent them.
export const POST_PRIVATE_CLINICS_SERP_PUBLISHED = '2026-12-23';
export const POST_PRIVATE_CLINICS_SERP_UPDATED = '';
// true = the card is not shown in the blog list and in the related cards; the author sets false together with the dates and the date of the data collection.
export const POST_PRIVATE_CLINICS_SERP_DRAFT = false;
// Date of the data collection ([?1]): the author writes it by hand (e.g. '15. 12. 2026'). While it is the placeholder, the text shows it as it is and the check script warns.
export const SERP_DATUM = '23. 12. 2026';

const raw = {
  lang: 'cs' as const,
  authorLabel: 'Autor',
  authorName: 'Arsenii Eranosian',
  updatedLabel: 'Aktualizováno',
  readLabel: 'Čtení',
  readUnit: 'min',

  cover: { src: '/images/blog/soukroma-klinika-praha-google-seznam.webp', width: 1200, height: 630, alt: 'Ilustrace: 40 domén, z toho 16 jen v Googlu, 12 společných a 12 jen na Seznamu' },

  lead: 'Prověřil jsem výsledky vyhledávání na dotaz „soukromá klinika Praha“ na Googlu a na Seznamu. Google ukázal 31 stránek z 28 domén, Seznam 36 výsledků z 24 domén. Společných domén je 12.',

  // Charts (3.1): composite bars; the same numbers are in the text tables for screen readers (sr-only).
  chart1: {
    title: 'Kolik webů mají společných',
    legend: ['jen Google', 'společné', 'jen Seznam'],
    rowLabel: '40 domén',
    values: [16, 12, 12],
    alt: 'Ze 40 domén je 16 jen v Googlu, 12 společných a 12 jen na Seznamu.',
    colHead: ['Skupina', 'Počet domén']
  },
  chart2: {
    title: 'Z čeho se skládají výsledky',
    legend: ['weby klinik', 'katalogy', 'městská část', 'Facebook'],
    rows: [
      { label: 'Google (31 stránek)', values: [29, 1, 1, 0] },
      { label: 'Seznam (36 výsledků)', values: [19, 15, 1, 1] }
    ],
    alt: 'Google, 31 stránek: weby klinik 29, katalogy 1, městská část 1. Seznam, 36 výsledků: weby klinik 19, katalogy 15, městská část 1, Facebook 1.',
    colHead: ['Vyhledávač', 'Weby klinik', 'Katalogy', 'Městská část', 'Facebook']
  },
  sourceChart: 'Zdroj: vlastní analýza Google.cz a Seznam.cz, dotaz „soukromá klinika Praha“, {DATUM}.',

  sections: [
    { id: 'weby', title: 'Které weby ukazují Google a Seznam u dotazu „soukromá klinika Praha“?', answer: 'Google ukazuje 28 domén, Seznam 24. Společných je 12, tedy 30 % ze všech 40 domén. Klinika, která je vidět na Googlu, proto nemusí být vidět na Seznamu, a naopak. Počítal jsem domény, ne stránky, takže agel.cz, kde se objevily dva různé podweby, se počítá jednou.' },
    { id: 'kdo', title: 'Kdo se objevuje v Googlu a kdo na Seznamu?', answer: 'V Googlu jsou téměř výhradně weby klinik a zdravotnických center: 29 z 31 stránek. Na Seznamu je z 36 výsledků 15 stránek katalogů, například firmy.cz, doktor.cz nebo znamylekar.cz. Samotný firmy.cz obsadil 5 míst. Dalších 19 stránek patří klinikám, jedna městské části a jedna je profil na Facebooku.' },
    { id: 'nad', title: 'Co se zobrazuje nad běžnými výsledky?', answer: 'Na Googlu jde před běžnými výsledky reklama, pak odpověď AI Overviews a mapa s lokálními podniky. Na Seznamu je nejdřív reklama a potom Mapy.com. Běžné výsledky, které porovnávám, jsou tedy čtvrtý blok na Googlu a třetí na Seznamu, takže viditelnost kliniky nezávisí jen na pořadí webů.' },
    { id: 'titulky', title: 'Jak vypadají titulky a popisky klinik ve výsledcích?', answer: 'Do běžného rozsahu 50 až 70 znaků se vejde titulek, tedy nadpis odkazu, jen u 11 z 31 stránek na Googlu a u 14 z 35 na Seznamu. Více než polovina titulků je kratší. Popisek, tedy text pod odkazem, chybí u 5 stránek na Googlu a u 2 na Seznamu.' },
    { id: 'blog', title: 'Mají weby klinik blog a časté dotazy?', answer: 'Blog má 15 z 31 stránek na Googlu, dalších 8 má jen novinky nebo aktuality. Sekci častých dotazů mají jen 4 stránky z 31. Označení, které takovou sekci popisuje pro vyhledávače, nemá na Googlu žádná stránka, na Seznamu dvě. Technické podrobnosti jsou níže.' },
    { id: 'plyne', title: 'Co z toho plyne pro soukromou kliniku?', answer: 'Výsledky se na Googlu a na Seznamu liší, proto má smysl dívat se na obě. Na Seznamu se k webům klinik přidávají katalogy, například firmy.cz, takže tamní profil kliniky je další místo, které pacient uvidí. Titulek a popisek webu jde upravit rychle. Studie nezkoumá, kolik pacientů z výsledků přijde.' }
  ],
  quote: 'Google a Seznam u tohoto dotazu ukazují z velké části jiné weby. Klinika proto potřebuje vědět, jak vypadá v obou vyhledávačích.',
  methodTitle: 'Jak jsem výsledky sbíral?',
  methodId: 'metoda',
  methodAnswer: 'Zadal jsem dotaz „soukromá klinika Praha“ na Google.cz a Seznam.cz a zapsal organické výsledky v pořadí, v jakém se zobrazily. Google dal 31 unikátních stránek, Seznam 36 výsledků. U každé stránky jsem zkontroloval zdrojový kód, titulek a popisek. Facebook jsem technicky neověřoval.',
  sourceMethod: 'Zdroj: vlastní analýza výsledků Google.cz a Seznam.cz, dotaz „soukromá klinika Praha“, {DATUM}.',
  authorNote: 'Poznámka autora: studie zachycuje výsledky jednoho dotazu ve dvou vyhledávačích v jeden den. Výsledky se mění, liší se podle polohy a nastavení uživatele. Studie hodnotí vzhled výsledků a webů, ne kvalitu péče v klinikách. Nic z ní neslibuje pozici ani počet pacientů.',

  detailsTitle: 'Technické podrobnosti pro zájemce',
  details: [
    'Strukturovaná data (JSON-LD): alespoň jeden typ má 17 z 31 stránek na Googlu a 29 z 35 na Seznamu (u Seznamu to zvyšují katalogy).',
    'Typ „klinika“ (MedicalClinic, MedicalOrganization): 4 stránky na Googlu, 6 na Seznamu, z toho 3 na webech klinik.',
    'FAQPage: 0 stránek na Googlu, 2 na Seznamu.',
    'Blog: 15 stránek má blog, 8 jen novinky, 8 žádný (Google, 31 stránek).',
    'Titulky 50 až 70 znaků a popisky 120 až 160 znaků jsou rozsahy, které používám při kontrole. Popisek v rozsahu má 16 z 26 vyplněných na Googlu a 18 z 33 na Seznamu.',
    'Seznam: 36 výsledků, technicky ověřeno 35 (Facebook ne).'
  ],

  faqTitle: 'Časté dotazy',
  faq: [
    { q: 'Proč se výsledky Googlu a Seznamu u dotazu tak liší?', a: 'Každý vyhledávač hodnotí weby podle vlastních pravidel a má vlastní zdroje dat. Seznam navíc ve výsledcích ukazuje katalogy, které na Googlu skoro nejsou. Proč přesně se výsledky liší, studie nezkoumá. Zjistila jen, že u tohoto dotazu se shoduje 12 z 40 domén, tedy 30 %.' },
    { q: 'Je důležitější být vidět na Googlu, nebo na Seznamu?', a: 'Studie neměří, kolik pacientů přichází z kterého vyhledávače. Oba ukazují jiné weby, takže má smysl znát výsledky v obou. Podíl návštěv z Googlu a ze Seznamu klinika zjistí z vlastní statistiky webu, například v Google Analytics, kde se zdroje návštěv dají rozdělit.' },
    { q: 'Proč jsou na Seznamu katalogy jako firmy.cz?', a: 'Firmy.cz je služba samotného Seznamu a na Seznamu obsadila 5 z 36 výsledků. Dohromady je katalogů 15 z 36, tedy asi 42 %. Na Googlu je mezi 31 stránkami jen jeden katalog. Studie nezkoumá důvody, popisuje jen to, co se objevilo ve výsledcích.' },
    { q: 'Jak často se výsledky mění?', a: 'Výsledky se mění a závisejí na čase, poloze i dotazu. Studie ukazuje stav k jednomu datu a jednomu dotazu zadanému pro Prahu. Jiný den nebo jiné znění dotazu, například „soukromá poliklinika Praha“, může ukázat jiné weby. Proto uvádím datum, ke kterému jsem výsledky zapsal.' },
    { q: 'Týká se studie i klinik mimo Prahu?', a: 'Ne. Studie se týká jen dotazu „soukromá klinika Praha“. Pro Brno, Ostravu nebo jiná města jsem výsledky nezkoumal a nelze z ní odvozovat, jak vypadají tamní výsledky. Stejně tak neporovnává dotazy na konkrétní obor, například gynekologii nebo urologii, které mohou ukázat jiné weby.' },
    { q: 'Co když moje klinika ve výsledcích není?', a: 'Neznamená to chybu na webu. Výsledky ovlivňuje konkurence, obsah webu i to, co vyhledávač zná o klinice z jiných zdrojů. Dá se zkontrolovat, jak vypadá titulek a popisek webu, zda je klinika v katalozích a zda se vyhledávač k webu dostane. Pozici ve výsledcích ale nelze předem slíbit.' }
  ],
  mistake: { before: 'Našli jste chybu?', link: 'Napište mi.' },

  endText: { before: 'Bezplatný audit webu najde technické chyby a pošlu ho do 24 hodin. Služby pro kliniky s více odděleními popisuji na stránce ', link: 'SEO pro soukromé kliniky v Praze', after: '.' },
  endCta: 'Bezplatný audit webu',
  moreTitle: 'Další články',
  moreId: 'dalsi-clanky',
  moreMore: 'Číst článek'
};

export const POST_PRIVATE_CLINICS_SERP_CS = walk(raw);
