import type { Lang } from '../i18n/routes';

// How the author likes to be addressed (his instruction of 06.11.2026): a short line near the top of the home and about pages. No domain is mentioned.
export const NICKNAME: Record<'cs' | 'en' | 'ru' | 'uk', string> = {
  cs: 'Můžete mi říkat Senya.',
  en: 'You can call me Senya.',
  ru: 'Можно называть меня Сеней.',
  uk: 'Можна називати мене Сенею.',
};

export const SITE = {
  person: 'Arsenii Eranosian',
  brand: 'Arsenii Eranosian · SEO',
  jobTitle: { cs: 'SEO a GEO/AEO specialista', en: 'SEO and GEO/AEO specialist', ru: 'SEO и GEO/AEO специалист', uk: 'SEO та GEO/AEO спеціаліст' } as Record<Lang, string>,
  email: 'arseniieranosian@gmail.com',
  phone: '+420 735 080 267',
  ico: '21462259', // IČO (company ID)
  // Registered address: shown in the privacy policy only (not in footer / structured data).
  address: { street: 'Příčná 1892/4', postalCode: '110 00', city: 'Praha 1', district: 'Nové Město' },
  city: 'Praha',
  country: 'CZ',
  alternateNames: ['Арсений Ераносьян', 'Арсеній Ераносян', 'Senya', 'Сеня'],
  description: {
    cs: 'SEO a GEO/AEO specialista z Prahy. SEO jako systém, který mění vyhledávání v tržby.',
    en: 'SEO and GEO/AEO specialist based in Prague. SEO as a system that turns search into revenue.',
    ru: 'SEO и GEO/AEO-специалист из Праги. SEO как система, которая превращает поиск в выручку.',
    uk: 'SEO та GEO/AEO-спеціаліст із Праги. SEO як система, що перетворює пошук на виручку.',
  } as Record<Lang, string>,
  // Plain strings are language-neutral; objects are emitted once per language (language-tagged values).
  knowsAbout: [
    'SEO',
    'GEO/AEO',
    { cs: 'optimalizace pro AI vyhledávání', en: 'AI search optimization', ru: 'оптимизация под ИИ-поиск', uk: 'оптимізація під ШІ-пошук' },
    { cs: 'Google Maps a Mapy.com', en: 'Google Maps and Mapy.com', ru: 'Google Maps и Mapy.com', uk: 'Google Maps і Mapy.com' },
  ] as (string | Record<Lang, string>)[],
  // Spoken/working languages (ISO 639-1).
  languages: ['cs', 'en', 'ru', 'uk'],
  // Every profile here is emitted as sameAs on the Person, the business and (via footer/contacts) linked on the site.
  // To tie a new profile to the site, just add it to this list.
  socials: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/arsenii-eranosian-seo/' },
    { name: 'Instagram', url: 'https://www.instagram.com/mr.eranosian/' },
    { name: 'Threads', url: 'https://www.threads.com/@mr.eranosian' },
    { name: 'Upwork', url: 'https://www.upwork.com/freelancers/~012b26b587a64ecff5' }, // added 29.11.2026 (the share parameter removed)
  ],
  // Author media. Photo is used across the site; the vertical video (with sound,
  // click-to-play) is shown on the consulting page. Set video to null to hide it.
  photo: '/images/author-1.jpg',
  photoSmall: '/images/author-1-720.jpg',
  // Second photo (the about page shows photo 1, then photo 2); photo 1 is the flagship one used everywhere else (quotes, home).
  photo2: '/images/author-2.jpg',
  photo2Small: '/images/author-2-720.jpg',
  video: '/media/intro.mp4' as string | null,
  videoPoster: '/media/intro-poster.jpg',
  // Real date the video went live on the site (first deploy, 19.10.2026). Used in VideoObject.uploadDate.
  // Do NOT bump it when the page is edited; change it only if the video file is replaced.
  videoUploadDate: '2026-10-19',
};

// "Numbers as proof" block on the home page → links to case studies.
// ×8 (leads) goes first: the site is about enquiries. Figures are the author's own (About page / LinkedIn); the translation-agency case is anonymous (data/case-summary.ts).
export const PROOF: { art: 'forms' | 'visits' | 'platform' | 'years'; value: string; label: Record<Lang, string> }[] = [
  { art: 'forms', value: '×8', label: { cs: 'poptávek v červnu oproti květnu (překladatelská agentura)', en: 'enquiries in June vs May (translation agency)', ru: 'заявок в июне по сравнению с маем (переводческое агентство)', uk: 'заявок у червні порівняно з травнем (перекладацька агенція)' }  },
  { art: 'visits', value: '+775 %', label: { cs: 'organická návštěvnost webu tiskárny meziročně', en: 'organic traffic growth for a print shop website, YoY', ru: 'рост органического трафика сайта типографии за год', uk: 'зростання органічного трафіку сайту друкарні за рік' }  },
  { art: 'platform', value: '55–60 %', label: { cs: 'průměrný růst návštěvnosti na projekt', en: 'average traffic growth per project', ru: 'средний рост трафика на проект', uk: 'середнє зростання трафіку на проєкт' } },
  { art: 'years', value: '3', label: { cs: 'roky praxe v SEO', en: 'years in SEO', ru: 'года опыта в SEO', uk: 'роки досвіду в SEO' } },
];
