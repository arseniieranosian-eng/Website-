// Numbers shared by every language version of the consulting page (single source for prices).
export const fmtCzk = (n: number) => `${n.toLocaleString('en-US')} CZK`; // English pages
export const fmtKc = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} Kč`;

// 20.12.2026: one price list for the whole site (before it the four consultation pages read PRICES_CONSULTING = 3 000 / 5 000 while the rest of the site still showed 2 000 / 3 000: the author asked for no contradictions).
export const PRICES = { questions: 3000, audit: 5000 } as const;
export const PRICES_CONSULTING = PRICES;
export const QUESTIONS_HOURS = 1;
export const MIN_PRICE = Math.min(...Object.values(PRICES));

export interface OfferContent {
  id: keyof typeof PRICES;
  name: string;
  duration: string;
  cardText: string;
  cta: string;
  prefill: string;
  jsonName: string; // Offer.name in JSON-LD
  jsonDescription: string; // Offer.description in JSON-LD
}

export interface ConsultingContent {
  lang: 'cs' | 'ru' | 'en' | 'uk';
  h1: string;
  lead: string;
  updatedLabel: string;
  durationLine?: string; // en: the short "Duration: …" caption under the date
  heroPrimary: string;
  heroAudit: string;
  priceTitle: string;
  priceAnswer: string;
  priceNote?: string;
  offers: OfferContent[];
  table: { corner: string; head: string[]; rows: string[][] };
  forWhomTitle: string;
  forWhom: string[];
  forWhomAnswer?: string; // en: direct answer under the H2
  forWhomNote: string;
  examplesTitle?: string;
  examples?: { id: keyof typeof PRICES; title: string; text: string; images: { src: string; alt: string }[]; caseLink?: { text: string; link: string } }[];
  examplesNote?: string;
  examplesCase?: { text: string; link: string }; // cs: pointer to the review of a real estate agency website (no results)
  includesTitle?: string; // en: "What is included?" with the GEO/AEO link
  includesAnswer?: string;
  includesGeoLink?: string;
  notIncludedTitle?: string; // en: "What is not included"
  notIncludedAnswer?: string;
  formatsTable?: { head: string[]; rows: string[][] }; // en: consultation vs Start vs Full SEO (no prices)
  stepsTitle: string;
  stepsAnswer?: string; // en: direct answer under the H2
  steps: string[];
  marketTitle?: string;
  market?: string;
  channelsTitle: string;
  channels: string;
  longTermTitle: string;
  longTermAnswer?: string; // en: direct answer under the H2
  longTermIntro: string;
  longTermGeo?: { before: string; link: string; after: string };
  caseTitle: string;
  caseText: string;
  caseLink: string;
  caseLabel?: string; // en: "SEO work" label above the case line
  caseText2?: string; // second case line (ru only: the print-shop case)
  caseLink2?: string;
  reviewsTitle: string;
  reviewsLink: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  faqAll: string;
  formTitle: string;
  otherTitle: string;
  more: string;
  audit: string;
  geo: string;
  video?: { name: string; caption: string; alt: string }; // absent on the English page (the video was removed there)
  prefillStart: string; // message prefix that marks an auto-filled message
  schema: {
    serviceName: string;
    serviceType: string;
    audience: string;
    availableLanguage?: string;
    areaServed: object[];
    onlineChannel: string;
    cityChannel: string;
    howToName?: string; // HowTo is added only when set
    videoLanguage?: string;
  };
}

export const PRICE_DISCLAIMER = {
  cs: 'Uvedené ceny jsou orientační. Přesnou cenu stanovím individuálně podle rozsahu projektu.',
  ru: 'Указанные цены ориентировочные. Точную стоимость определяю индивидуально, исходя из объёма проекта.',
  en: 'All prices are indicative. The exact cost is determined individually based on the scope of the project.',
  uk: 'Зазначені ціни орієнтовні. Точну вартість визначаю індивідуально, виходячи з обсягу проекту.',
} as const;
