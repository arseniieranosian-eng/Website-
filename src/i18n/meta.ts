import type { Lang, PageKey } from './routes';
import { META_UK } from './meta-uk';
import { NICHE_PRICE, type NicheId } from '../data/niche-prices';

// Title of the niche pages (brief of 02.12.2026): "<key> od <Full SEO price> Kč/měs" (cs) / "<key> from <price> CZK/mo" (en), no brand, at most 50 characters; the price is the niche price of the page (data/niche-prices.ts, one source).
const nicheTitleCs = (key: string, id: NicheId) => `${key} od ${String(NICHE_PRICE[id].monthly).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} Kč/měs`;
const nicheTitleEn = (key: string, id: NicheId) => `${key} from ${String(NICHE_PRICE[id].monthly).replace(/\B(?=(\d{3})+(?!\d))/g, ',')} CZK/mo`;

// Unique title / meta description / H1 for every page and language.
// `name` is the short label used in navigation and breadcrumbs.
// scripts/check-seo.mjs fails the build if any title, description or H1 repeats.

export interface PageMeta {
  name: string;
  title: string;
  description: string;
  h1: string;
}

const META_BASE: Record<PageKey, Record<'cs' | 'en' | 'ru', PageMeta>> = {
  home: {
    cs: {
      name: 'Domů',
      title: 'SEO specialista Praha: SEO a GEO/AEO | Eranosian',
      description: 'Pracuji osobně: bezplatný SEO audit, konzultace, SEO start na 3 měsíce a Full SEO na rok s GEO/AEO. Kolik zákazníků vám uniká?',
      h1: 'SEO, které přivádí poptávky. Ve vyhledávačích i v AI.',
    },
    en: {
      name: 'Home',
      title: 'SEO & GEO/AEO Specialist in Prague | Eranosian',
      description: 'English-speaking SEO and GEO/AEO specialist in Prague for Google, Seznam and AI search. Start with a free technical audit.',
      h1: 'English-speaking SEO specialist in Prague: enquiries from Google, Seznam and AI',
    },
    ru: {
      name: 'Главная',
      title: 'SEO-специалист в Праге | SEO и GEO/AEO | Eranosian',
      description: 'SEO-специалист в Праге. Вывожу сайты в топ Google и Seznam и в ответы нейросетей. Начните с бесплатного SEO-аудита.',
      h1: 'SEO, которое приводит заявки. В поиске и в нейросетях.',
    },
  },
  audit: {
    cs: {
      name: 'Bezplatný audit',
      title: 'Bezplatný SEO audit webu | Eranosian',
      description: 'Bezplatná kontrola technických chyb webu: indexace, duplicity a další problémy. Prezentace do 24 hodin, bez callu a závazků.',
      h1: 'Bezplatný SEO audit technických chyb vašeho webu',
    },
    en: {
      name: 'Free audit',
      title: 'Free SEO Audit of Your Website | Eranosian',
      description: 'Free check of your website\'s technical errors: indexing, duplicates and more. Presentation in 24 hours, no call, no obligation.',
      h1: 'A free SEO audit of your website\'s technical errors',
    },
    ru: {
      name: 'Бесплатный аудит',
      title: 'Бесплатный технический SEO-аудит сайта | Eranosian',
      description: 'Бесплатная проверка технических ошибок сайта: индексация, дубли страниц и другие проблемы. Отчёт за 24 часа, без обязательств.',
      h1: 'Бесплатный SEO-аудит вашего сайта',
    },
  },
  consulting: {
    cs: {
      name: 'SEO konzultace',
      title: 'SEO konzultace — od 3 000 Kč za hodinu | Eranosian',
      description: 'Potřebujete nezávislý pohled na SEO webu? Konzultace online nebo v Praze, odpovědi na otázky i audit s plánem na 12 měsíců.',
      h1: 'SEO konzultace',
    },
    en: {
      name: 'Consulting',
      title: 'SEO Consultation Prague: Hour or Audit | Eranosian',
      description: 'SEO consulting in Prague, online or in person: answers in one hour, or a full site review with a 12-month plan. Book a call.',
      h1: 'SEO consulting in Prague',
    },
    ru: {
      name: 'Консультации',
      title: 'SEO-консультация и аудит: от 3 000 Kč | Eranosian',
      description: 'Нужен независимый взгляд на SEO вашего сайта? Консультация онлайн или в Праге: ответы, аудит и план на 12 месяцев. Запишитесь.',
      h1: 'SEO консультация',
    },
  },
  start: {
    cs: {
      name: 'SEO start na 3 měsíce',
      title: 'SEO start na 3 měsíce za 50 000 Kč | Eranosian',
      description: 'Technický audit, opravy, hlavní stránky a mapy Google/Mapy.com za 3 měsíce. Čas ani výsledek nelze zaručit. Nezávazná poptávka.',
      h1: 'SEO start na 3 měsíce',
    },
    en: {
      name: '3-month start',
      title: '3-Month SEO Start for 50,000 CZK | Eranosian',
      description: 'A three-month SEO kick-off: technical audit and fixes, keyword research, optimisation of key pages and analytics setup.',
      h1: 'A 3-month SEO start',
    },
    ru: {
      name: 'Старт на 3 месяца',
      title: 'SEO на 3 месяца — от 50 000 Kč | Eranosian',
      description: 'Технический аудит, правки, контент и карты Google/Seznam за 3 месяца. Отчёты еженедельно, срок гарантировать нельзя. Заявка.',
      h1: 'SEO продвижение сайта на 3 месяца',
    },
  },
  fullSeo: {
    cs: {
      name: 'Full SEO na rok',
      title: 'Full SEO na rok — od 15 000 Kč měsíčně | Eranosian',
      description: 'Kompletní SEO na 12 měsíců: obsah, odkazy, technický dohled a mapy. Čas ani výsledek nelze zaručit. Pošlete nezávaznou poptávku.',
      h1: 'Full SEO na rok',
    },
    en: {
      name: 'Full SEO (1 year)',
      title: 'Full-Year SEO from 15,000 CZK a Month | Eranosian',
      description: 'Full SEO for 12 months: strategy, content, links, technical monitoring, GEO/AEO and weekly reports. No result or date promised.',
      h1: 'Full SEO for a year',
    },
    ru: {
      name: 'Full SEO на год',
      title: 'SEO на год — от 15 000 Kč/мес | Eranosian',
      description: 'Полное SEO-сопровождение на 12 месяцев: аудит, контент, ссылки, карты Google и Seznam. Срок и результат гарантировать нельзя.',
      h1: 'SEO продвижение сайта на год',
    },
  },
  maps: {
    cs: {
      name: 'Mapy (Google + Mapy.com)',
      title: 'Lokální SEO: Google Maps a Mapy.com | Eranosian',
      description: 'Lokální SEO pro Google Maps a Mapy.com: profily, údaje, odpovědi na recenze, měření kliků. Full od 1\u00a0800\u00a0Kč měsíčně.',
      h1: 'Lokální SEO: propagace na Google Maps a Mapy.com',
    },
    en: {
      name: 'Maps (Google + Mapy.com)',
      title: 'Local SEO: Google Maps and Mapy.com | Eranosian',
      description: 'Local SEO for businesses in Czechia: Google Business Profile and Firmy.cz / Mapy.com optimisation, reviews and map rankings.',
      h1: 'Local SEO: Google Maps and Mapy.com',
    },
    ru: {
      name: 'Карты (Google + Mapy.com)',
      title: 'Продвижение в Google Maps и Mapy.com | Eranosian',
      description: 'Продвижение бизнеса в картах Google и Seznam с оплатой за результат: отзывы, звонки, маршруты. Любой город. Оставьте заявку.',
      h1: 'Локальное SEO: Google Maps и Mapy.com',
    },
  },
  geo: {
    cs: {
      name: 'SEO + GEO/AEO',
      title: 'Co je GEO/AEO a jak souvisí se SEO | Eranosian',
      description: 'GEO a AEO vysvětleně: optimalizace pro ChatGPT, Gemini a AI Overviews a proč jde ruku v ruce se SEO. Žádná záruka zmínky v AI.',
      h1: 'SEO + GEO/AEO: dvě v jednom',
    },
    en: {
      name: 'SEO + GEO/AEO',
      title: 'What Is GEO/AEO? How It Fits SEO | Eranosian',
      description: 'What GEO/AEO is, how it differs from SEO and how I do both at once. No guarantee of a mention in AI answers.',
      h1: 'SEO + GEO/AEO: two in one',
    },
    ru: {
      name: 'SEO + GEO/AEO',
      title: 'SEO + GEO/AEO 2 в 1 – Google и ChatGPT',
      description: 'SEO и GEO/AEO вместе: сайт, который находят Google и Seznam, а также ChatGPT, Gemini, Perplexity и AI Overviews. Как это работает.',
      h1: 'SEO + GEO/AEO: два в одном',
    },
  },
  cases: {
    cs: {
      name: 'Případové studie',
      title: 'Případové studie SEO: výsledky klientů | Eranosian',
      description: 'Případové studie: jak SEO a GEO/AEO zvýšily návštěvnost a počet poptávek mých klientů. Výchozí stav, postup a měřitelné výsledky.',
      h1: 'Případové studie',
    },
    en: {
      name: 'Case studies',
      title: 'SEO Case Studies: Client Results | Eranosian',
      description: 'Case studies: how SEO and GEO/AEO grew traffic and enquiries for my clients. Starting point, approach and measurable results.',
      h1: 'Case studies',
    },
    ru: {
      name: 'Кейсы',
      title: 'SEO-кейсы: результаты клиентов | Eranosian',
      description: 'Кейсы: как SEO и GEO/AEO увеличили трафик и число заявок у моих клиентов. Исходная ситуация, работа и измеримые результаты.',
      h1: 'Кейсы',
    },
  },
  // Russian-only page (see ONLY_LANGS in routes.ts); the cs / en entries are placeholders and are never built.
  caseTypo: {
    cs: {
      name: 'SEO pro tiskárnu',
      title: 'SEO tiskárny: návštěvnost 8,75× za rok | Eranosian',
      description: 'Případová studie: jak jsem zvýšil organickou návštěvnost tiskárny z 1\u00a0200 na 10\u00a0500 měsíčně za rok. Priority a vstupní stránky.',
      h1: 'SEO pro tiskárnu: organická návštěvnost vzrostla 8,75× za 12 měsíců',
    },
    en: { name: 'SEO for a print shop', title: 'Print Shop SEO: Traffic Up 8.75× | Eranosian', description: 'Case study: how I grew a print shop’s organic traffic from 1,200 to 10,500 visits a month in a year. Priorities and landing pages.', h1: 'SEO for a print shop: organic traffic grew 8.75× in 12 months' },
    ru: {
      name: 'SEO для типографии',
      title: 'SEO типографии: трафик в 8,75 раза | Eranosian',
      description: 'Как я вырастил органический трафик типографии с 1 200 до 10 500 визитов в месяц за год: приоритеты и 20+ посадочных.',
      h1: 'SEO для типографии: рост органического трафика в 8,75 раза за 12 месяцев',
    },
  },
  caseEdu: {
    cs: {
      name: 'SEO pro novou vzdělávací platformu',
      title: 'SEO vzdělávací platformy: +55\u00a0% | Eranosian',
      description: 'Jak jsme s kolegou zvýšili organickou návštěvnost nové vzdělávací platformy o 55\u00a0% za 7 měsíců se sázkou na málo hledané dotazy.',
      h1: 'SEO pro novou vzdělávací platformu: +55\u00a0% organické návštěvnosti za 7 měsíců',
    },
    en: { name: 'SEO for a new education platform', title: 'Education Platform SEO: +55 % | Eranosian', description: 'How a colleague and I grew a new education platform’s organic traffic by 55 % in 7 months by betting on low-volume queries.', h1: 'SEO for a new education platform: +55 % organic traffic in 7 months' },
    ru: {
      name: 'SEO для образовательной платформы',
      title: 'SEO образовательной платформы: +55% | Eranosian',
      description: 'Как мы с коллегой подняли трафик новой образовательной платформы на 55% за 7 месяцев: ставка на низкочастотные запросы.',
      h1: 'SEO для новой образовательной платформы: +55% органического трафика за 7 месяцев',
    },
  },
  caseRazbor: {
    cs: {
      name: 'Co jsem navrhl pro web malé realitní kanceláře v Praze?',
      title: 'Rozbor webu realitní kanceláře v Praze | Eranosian',
      description: 'Rozbor webu malé pražské realitní kanceláře: co jsem viděl a co navrhl. Konzultace s auditem, prezentace 21.–22. 10. 2026.',
      h1: 'Co jsem navrhl pro web malé realitní kanceláře v Praze?',
    },
    en: { name: 'What I proposed for the website of a small real estate agency in Prague', title: 'Real Estate Agency Website Review | Eranosian', description: 'Review of a small Prague real estate agency’s website: what I saw and what I proposed. Consultation with an audit, 21–22 Oct 2026.', h1: 'What did I propose for the website of a small real estate agency in Prague?' },
    ru: {
      name: 'Разбор сайта агентства недвижимости в Праге',
      title: 'SEO-аудит агентства недвижимости | Eranosian',
      description: 'Честная оценка конкуренции, три направления продвижения и план на 12 месяцев для агентства недвижимости в Праге.',
      h1: 'Разбор сайта агентства недвижимости в Праге: что я увидел и что предложил',
    },
  },
  caseSeason: {
    cs: {
      name: 'SEO v nízké sezóně',
      title: 'SEO v nízké sezóně: poptávky 24× | Eranosian',
      description: 'Jak jsem za léto zvýšil poptávky z webu překladatelské agentury 24×, zatímco zájem o široký dotaz klesal. Případová studie.',
      h1: 'SEO v nízké sezóně pro překladatelskou agenturu: poptávky z webu vzrostly 24×',
    },
    en: { name: 'SEO in the low season', title: 'SEO in the Low Season: Enquiries 24× | Eranosian', description: 'How over one summer I grew a translation agency’s website enquiries 24× while interest in a broad query was falling. Case study.', h1: 'SEO in the low season for a translation agency: enquiries from the website grew 24×' },
    ru: {
      name: 'SEO в низкий сезон',
      title: 'SEO в низкий сезон: заявки в 24 раза | Eranosian',
      description: 'Как я за лето вырастил заявки с сайта переводческого агентства в 24 раза в низкий сезон: воронка, FAQ, города.',
      h1: 'SEO в низкий сезон для переводческого агентства: заявки с сайта выросли в 24 раза',
    },
  },
  caseHalf: {
    cs: {
      name: 'SEO pro překladatelskou agenturu: půl roku',
      title: 'Případová studie SEO překladatelské agentury',
      description: 'Jak jsem za půl roku postavil web překladatelské agentury, který měl nulu poptávek: lokální stránky, B2B poptávky, vstupní body.',
      h1: 'Případová studie SEO pro překladatelskou agenturu: půl roku od nuly k růstu poptávek',
    },
    en: { name: 'SEO for a translation agency: half a year', title: 'Translation Agency SEO: Six Months | Eranosian', description: 'How in half a year I rebuilt the website of a translation agency with zero enquiries: local pages, B2B enquiries, entry points.', h1: 'SEO case study for a translation agency: half a year from zero to growing enquiries' },
    ru: {
      name: 'SEO для переводческого агентства: полгода',
      title: 'SEO переводческого агентства: полгода | Eranosian',
      description: 'Разбор полугода SEO для переводческого агентства: исходное состояние, структура сайта, города и языковые версии. Бесплатный аудит.',
      h1: 'Кейс SEO для переводческого агентства: полгода от нуля до роста заявок',
    },
  },
  postAccountingChannels: {
    cs: {
      name: 'Jak získat klienty pro účetní kancelář',
      title: 'Jak získat klienty pro účetní kancelář | Eranosian',
      description: 'Jak získat klienty pro účetní kancelář: doporučení, web a SEO, mapy, reklama i sítě. Zdarma technický audit webu.',
      h1: 'Jak získat klienty pro účetní kancelář: přehled kanálů',
    },
    en: { name: 'How to get clients for an accounting firm', title: 'How to get clients for an accounting firm', description: 'How to get clients for an accounting firm', h1: 'How to get clients for an accounting firm: an overview of channels' },
    ru: {
      name: 'Как получить клиентов бухгалтерской компании',
      title: 'Клиенты для бухгалтерской компании | Eranosian',
      description: 'Обзор каналов, которыми бухгалтерская компания может привлекать клиентов: рекомендации, сайт, карты, реклама. Гарантий нет.',
      h1: 'Как получить клиентов бухгалтерской компании: обзор каналов',
    },
  },
  postFinanceChannels: {
    cs: { name: 'Jak získat klienty pro finančního poradce', title: 'Jak získat klienty pro finančního poradce', description: 'Jak získat klienty pro finančního poradce', h1: 'Jak získat klienty pro finančního poradce v Česku: přehled kanálů' },
    en: { name: 'How to get clients as a financial consultant', title: 'How to get clients as a financial consultant', description: 'How to get clients as a financial consultant', h1: 'How to get clients as a financial consultant in Czechia: an overview of channels' },
    ru: {
      name: 'Как получить клиентов финансовому консультанту',
      title: 'Как получить клиентов финансовому консультанту',
      description: 'Как получить клиентов финансовому консультанту в Чехии: рекомендации, соцсети, реклама, сайт и SEO. Бесплатный технический аудит.',
      h1: 'Как получить клиентов финансовому консультанту в Чехии: обзор каналов',
    },
  },
  postSkolkoStoitFitness: {
    cs: { name: 'Сколько стоит SEO для онлайн-фитнеса и wellness', title: 'Сколько стоит SEO для онлайн-фитнеса и wellness', description: 'Сколько стоит SEO для онлайн-фитнеса и wellness', h1: 'Сколько стоит SEO для онлайн-фитнеса и wellness и из чего складывается цена?' },
    en: { name: 'Сколько стоит SEO для онлайн-фитнеса и wellness', title: 'Сколько стоит SEO для онлайн-фитнеса и wellness', description: 'Сколько стоит SEO для онлайн-фитнеса и wellness', h1: 'Сколько стоит SEO для онлайн-фитнеса и wellness и из чего складывается цена?' },
    ru: {
      name: 'Сколько стоит SEO для онлайн-фитнеса и wellness',
      title: 'Цена SEO для фитнеса и wellness от 15 000 Kč/мес',
      description: 'Цены SEO для онлайн-фитнеса и wellness: консультация, Start на 3 месяца и Full SEO. Из чего складывается цена и что входит.',
      h1: 'Сколько стоит SEO для онлайн-фитнеса и wellness и из чего складывается цена?',
    },
    uk: { name: 'Сколько стоит SEO для онлайн-фитнеса и wellness', title: 'Сколько стоит SEO для онлайн-фитнеса и wellness', description: 'Сколько стоит SEO для онлайн-фитнеса и wellness', h1: 'Сколько стоит SEO для онлайн-фитнеса и wellness и из чего складывается цена?' },
  },
  postSeoNeboReklama: {
    cs: {
      name: 'SEO, nebo placená reklama: co se firmě vyplatí víc?',
      title: 'SEO, nebo reklama? Spočítejte, co se vyplatí',
      description: 'Autoři SEO a placené reklamy ukazují, jak z vašich čísel spočítat, kolik klientů musí kanál přinést, aby se vyplatil.',
      h1: 'SEO, nebo placená reklama: co se firmě vyplatí víc?',
    },
    en: { name: 'SEO, nebo placená reklama', title: 'SEO, nebo placená reklama', description: 'SEO, nebo placená reklama', h1: 'SEO, nebo placená reklama: co se firmě vyplatí víc?' },
    ru: { name: 'SEO, nebo placená reklama', title: 'SEO, nebo placená reklama', description: 'SEO, nebo placená reklama', h1: 'SEO, nebo placená reklama: co se firmě vyplatí víc?' },
    uk: { name: 'SEO, nebo placená reklama', title: 'SEO, nebo placená reklama', description: 'SEO, nebo placená reklama', h1: 'SEO, nebo placená reklama: co se firmě vyplatí víc?' },
  },
  postRealtyLocal: {
    cs: {
      name: 'Lokální přítomnost realitní kanceláře',
      title: 'Profily realitní kanceláře a NAP | Eranosian',
      description: 'Co patří do profilu realitní kanceláře na Google, Mapy.com a Firmy.cz a proč mít stejný název, adresu a telefon.',
      h1: 'Jak má realitní kancelář vypadat na mapách a v katalozích?',
    },
    en: { name: 'Local presence of a real estate agency', title: 'Local presence of a real estate agency', description: 'Local presence of a real estate agency', h1: 'How should a real estate agency appear on maps and in directories?' },
    ru: { name: 'Локальное присутствие агентства недвижимости', title: 'Локальное присутствие агентства недвижимости', description: 'Локальное присутствие агентства недвижимости', h1: 'Как агентству недвижимости выглядеть на картах и в каталогах?' },
  },
  postWebSocialGaming: {
    cs: {
      name: 'Web nebo sociální sítě pro počítačovou hernu',
      title: 'Web nebo sítě pro počítačovou hernu | Eranosian',
      description: 'Vlastní web a sociální sítě u počítačové herny: čím se liší, co každý dělá a jak se doplňují. Bez slibů a bez pořadí.',
      h1: 'Web nebo sociální sítě: co potřebuje počítačová herna?',
    },
    en: { name: 'Website or social media for a computer club', title: 'Website or social media for a computer club', description: 'Website or social media for a computer club', h1: 'Website or social media: what does a computer club need?' },
    ru: { name: 'Сайт или соцсети для компьютерного клуба', title: 'Сайт или соцсети для компьютерного клуба', description: 'Сайт или соцсети для компьютерного клуба', h1: 'Сайт или соцсети: что нужно компьютерному клубу?' },
    uk: { name: 'Сайт або соцмережі для комп’ютерного клубу', title: 'Сайт або соцмережі для комп’ютерного клубу', description: 'Сайт або соцмережі для комп’ютерного клубу', h1: 'Сайт або соцмережі: що потрібно комп’ютерному клубу?' },
  },
  postWeakSeoGaming: {
    cs: {
      name: 'Slabé SEO konkurence u počítačové herny',
      title: 'Slabé SEO počítačových heren | Eranosian',
      description: 'Proč bývá vpředu počítačová herna se slabým webem: pozorování u 11 webů v Praze, hypotézy a to, co z toho nevyplývá.',
      h1: 'Proč jsou ve vyhledávání vpředu i počítačové herny se slabým SEO?',
    },
    en: { name: 'Weak SEO competitors of computer clubs', title: 'Weak SEO competitors of computer clubs', description: 'Weak SEO competitors of computer clubs', h1: 'Why do computer clubs with weak SEO rank ahead?' },
    ru: { name: 'Слабое SEO у компьютерных клубов', title: 'Слабое SEO у компьютерных клубов', description: 'Слабое SEO у компьютерных клубов', h1: 'Почему в поиске выше и компьютерные клубы со слабым SEO?' },
    uk: { name: 'Слабке SEO у комп’ютерних клубів', title: 'Слабке SEO у комп’ютерних клубів', description: 'Слабке SEO у комп’ютерних клубів', h1: 'Чому в пошуку попереду й комп’ютерні клуби зі слабким SEO?' },
  },
  postDentalChannels: {
    cs: {
      name: 'Jak získat pacienty pro zubní ordinaci',
      title: 'Pacienty pro zubní ordinaci: kanály | Eranosian',
      description: 'Přehled kanálů, kterými může zubní ordinace oslovit pacienty: doporučení, web, mapy, sociální sítě. Žádný kanál nic nezaručuje.',
      h1: 'Jak získat pacienty pro zubní ordinaci: přehled kanálů',
    },
    en: { name: 'How to get patients for a dental practice', title: 'How to get patients for a dental practice', description: 'How to get patients for a dental practice', h1: 'How to get patients for a dental practice: an overview of channels' },
    ru: { name: 'Как получить пациентов стоматологии', title: 'Как получить пациентов стоматологии', description: 'Как получить пациентов стоматологии', h1: 'Как получить пациентов стоматологии: обзор каналов' },
    uk: { name: 'Як отримати пацієнтів стоматології', title: 'Як отримати пацієнтів стоматології', description: 'Як отримати пацієнтів стоматології', h1: 'Як отримати пацієнтів стоматології: огляд каналів' },
  },
  postFaqDental: {
    cs: {
      name: 'FAQ na webu zubní ordinace',
      title: 'FAQ na webu zubní ordinace | Eranosian',
      description: 'Jak sestavit FAQ na webu zubní ordinace: jak vybrat otázky, jak napsat odpovědi, kam je na webu umístit a co do FAQ nepatří.',
      h1: 'Jak má vypadat FAQ na webu zubní ordinace?',
    },
    en: { name: 'FAQ on a dental practice website', title: 'FAQ on a dental practice website', description: 'FAQ on a dental practice website', h1: 'What should the FAQ on a dental practice website look like?' },
    ru: { name: 'FAQ на сайте стоматологии', title: 'FAQ на сайте стоматологии', description: 'FAQ на сайте стоматологии', h1: 'Как должен выглядеть FAQ на сайте стоматологии?' },
    uk: { name: 'FAQ на сайті стоматології', title: 'FAQ на сайті стоматології', description: 'FAQ на сайті стоматології', h1: 'Як має виглядати FAQ на сайті стоматології?' },
  },
  postFaqRealty: {
    cs: {
      name: 'FAQ na webu realitní kanceláře',
      title: 'FAQ na webu realitní kanceláře | Eranosian',
      description: 'Jak sestavit FAQ na webu realitní kanceláře: jaké otázky zařadit, kdo odpovědi schvaluje, kam FAQ umístit a co jsem viděl.',
      h1: 'Jak má vypadat FAQ na webu realitní kanceláře?',
    },
    en: { name: 'FAQ on a real estate agency website', title: 'FAQ on a real estate agency website', description: 'FAQ on a real estate agency website', h1: 'What should the FAQ on a real estate agency website look like?' },
    ru: { name: 'FAQ на сайте агентства недвижимости', title: 'FAQ на сайте агентства недвижимости', description: 'FAQ на сайте агентства недвижимости', h1: 'Как должен выглядеть FAQ на сайте агентства недвижимости?' },
    uk: { name: 'FAQ на сайті агентства нерухомості', title: 'FAQ на сайті агентства нерухомості', description: 'FAQ на сайті агентства нерухомості', h1: 'Як має виглядати FAQ на сайті агентства нерухомості?' },
  },
  postServicesRealty: {
    cs: {
      name: 'Služby realitní kanceláře na webu',
      title: 'Služby realitní kanceláře na webu | Eranosian',
      description: 'Co má obsahovat stránka služby realitní kanceláře: pro koho je, co zahrnuje, jak probíhá a co nechat ověřit makléřem.',
      h1: 'Jak popsat služby realitní kanceláře na webu?',
    },
    en: { name: 'Service pages of a real estate agency', title: 'Service pages of a real estate agency', description: 'Service pages of a real estate agency', h1: 'How should a real estate agency describe its services on the website?' },
    ru: { name: 'Страницы услуг агентства недвижимости', title: 'Страницы услуг агентства недвижимости', description: 'Страницы услуг агентства недвижимости', h1: 'Как описать услуги агентства недвижимости на сайте?' },
    uk: { name: 'Сторінки послуг агентства нерухомості', title: 'Сторінки послуг агентства нерухомості', description: 'Сторінки послуг агентства нерухомості', h1: 'Як описати послуги агентства нерухомості на сайті?' },
  },
  postKolikStojiRealty: {
    cs: {
      name: 'Kolik stojí SEO pro realitní kancelář',
      title: 'Cena SEO pro realitní kancelář od 24 000 Kč/měs',
      description: 'Ceny SEO pro realitní kanceláře: konzultace, Start na 3 měsíce a Full SEO. Z čeho se cena skládá a co zahrnuje.',
      h1: 'Kolik stojí SEO pro realitní kancelář a z čeho se cena skládá?',
    },
    en: { name: 'How much SEO costs for a real estate agency', title: 'How much SEO costs for a real estate agency', description: 'How much SEO costs for a real estate agency', h1: 'How much does SEO cost for a real estate agency?' },
    ru: { name: 'Сколько стоит SEO для агентства недвижимости', title: 'Сколько стоит SEO для агентства недвижимости', description: 'Сколько стоит SEO для агентства недвижимости', h1: 'Сколько стоит SEO для агентства недвижимости?' },
    uk: { name: 'Скільки коштує SEO для агентства нерухомості', title: 'Скільки коштує SEO для агентства нерухомості', description: 'Скільки коштує SEO для агентства нерухомості', h1: 'Скільки коштує SEO для агентства нерухомості?' },
  },
  postKolikStojiGaming: {
    cs: {
      name: 'Kolik stojí SEO pro počítačovou hernu',
      title: 'Cena SEO pro počítačové herny od 15 000 Kč/měs',
      description: 'Ceny SEO pro počítačové herny: konzultace, Start na 3 měsíce a Full SEO. Z čeho se cena skládá a co zahrnuje.',
      h1: 'Kolik stojí SEO pro počítačovou hernu a z čeho se cena skládá?',
    },
    en: { name: 'How much SEO costs for a gaming club', title: 'How much SEO costs for a gaming club', description: 'How much SEO costs for a gaming club', h1: 'How much does SEO cost for a gaming club?' },
    ru: { name: 'Сколько стоит SEO для компьютерного клуба', title: 'Сколько стоит SEO для компьютерного клуба', description: 'Сколько стоит SEO для компьютерного клуба', h1: 'Сколько стоит SEO для компьютерного клуба?' },
    uk: { name: 'Скільки коштує SEO для комп’ютерного клубу', title: 'Скільки коштує SEO для комп’ютерного клубу', description: 'Скільки коштує SEO для комп’ютерного клубу', h1: 'Скільки коштує SEO для комп’ютерного клубу?' },
  },
  postKolikStojiDental: {
    cs: {
      name: 'Kolik stojí SEO pro zubní ordinaci',
      title: 'Cena SEO pro zubní ordinaci od 24 000 Kč/měs',
      description: 'Ceny SEO pro zubní ordinace: konzultace, Start na 3 měsíce a Full SEO. Z čeho se cena skládá a co zahrnuje.',
      h1: 'Kolik stojí SEO pro zubní ordinaci a z čeho se cena skládá?',
    },
    en: { name: 'How much SEO costs for a dental practice', title: 'How much SEO costs for a dental practice', description: 'How much SEO costs for a dental practice', h1: 'How much does SEO cost for a dental practice?' },
    ru: {
      name: 'Сколько стоит SEO для стоматологии',
      title: 'Цена SEO для стоматологии от 24 000 Kč/мес',
      description: 'Цены на SEO для стоматологий: консультация, Start на 3 месяца и Full SEO. Из чего складывается цена и что она включает.',
      h1: 'Сколько стоит SEO для стоматологии и из чего складывается цена?',
    },
    uk: { name: 'Скільки коштує SEO для стоматології', title: 'Скільки коштує SEO для стоматології', description: 'Скільки коштує SEO для стоматології', h1: 'Скільки коштує SEO для стоматології?' },
  },
  postKolikStojiElectronics: {
    cs: {
      name: 'Kolik stojí SEO pro obchod s elektronikou',
      title: 'Cena SEO pro obchod s elektronikou od 30 000 Kč',
      description: 'Ceny SEO pro obchody s elektronikou: konzultace, Start na 3 měsíce a Full SEO. Z čeho se cena skládá a co zahrnuje.',
      h1: 'Kolik stojí SEO pro obchod s elektronikou a z čeho se cena skládá?',
    },
    en: { name: 'How much SEO costs for an electronics store', title: 'How much SEO costs for an electronics store', description: 'How much SEO costs for an electronics store', h1: 'How much does SEO cost for an electronics store?' },
    ru: { name: 'Сколько стоит SEO для магазина электроники', title: 'Сколько стоит SEO для магазина электроники', description: 'Сколько стоит SEO для магазина электроники', h1: 'Сколько стоит SEO для магазина электроники?' },
    uk: { name: 'Скільки коштує SEO для магазину електроніки', title: 'Скільки коштує SEO для магазину електроніки', description: 'Скільки коштує SEO для магазину електроніки', h1: 'Скільки коштує SEO для магазину електроніки?' },
  },
  postMakleriRealty: {
    cs: {
      name: 'Makléři na webu realitní kanceláře',
      title: 'Makléři na webu realitní kanceláře | Eranosian',
      description: 'Jak ukázat makléře na webu realitní kanceláře: jaké údaje uvést, co bez souhlasu nepatří a kdo texty podepisuje a kontroluje.',
      h1: 'Jak ukázat makléře na webu realitní kanceláře?',
    },
    en: { name: 'Brokers on a real estate agency website', title: 'Brokers on a real estate agency website', description: 'Brokers on a real estate agency website', h1: 'How should a real estate agency show its brokers on the website?' },
    ru: { name: 'Маклеры на сайте агентства недвижимости', title: 'Маклеры на сайте агентства недвижимости', description: 'Маклеры на сайте агентства недвижимости', h1: 'Как показать маклеров на сайте агентства недвижимости?' },
    uk: { name: 'Маклери на сайті агентства нерухомості', title: 'Маклери на сайті агентства нерухомості', description: 'Маклери на сайті агентства нерухомості', h1: 'Як показати маклерів на сайті агентства нерухомості?' },
  },
  postElectronicsObs: {
    cs: {
      name: 'Co jsem zjistil na webech obchodů s elektronikou v Praze',
      title: 'Obchody s elektronikou: co jsem našel | Eranosian',
      description: 'K 12. 11. 2026 jsem prošel 30 výsledků pro „obchod s elektronikou Praha“ a spočítal, co mají weby obchodů a co na nich nenajdete.',
      h1: 'Co jsem zjistil na webech obchodů s elektronikou v Praze',
    },
    en: { name: 'Electronics stores in Prague: what I found', title: 'Electronics stores in Prague: what I found', description: 'Electronics stores in Prague: what I found', h1: 'What I found on the websites of electronics stores in Prague' },
    ru: { name: 'Магазины электроники в Праге: что я обнаружил', title: 'Магазины электроники в Праге: что я обнаружил', description: 'Магазины электроники в Праге: что я обнаружил', h1: 'Что я обнаружил на сайтах магазинов электроники в Праге' },
    uk: { name: 'Магазини електроніки в Празі: що я з’ясував', title: 'Магазини електроніки в Празі: що я з’ясував', description: 'Магазини електроніки в Празі: що я з’ясував', h1: 'Що я з’ясував на сайтах магазинів електроніки в Празі' },
  },
  postTiskOnline: {
    cs: {
      name: 'Co jsem zjistil ve výsledcích Googlu a Seznamu pro „tisk online“',
      title: 'Tisk online: co jsem zjistil | Eranosian',
      description: 'K 14. 11. 2026 jsem na Googlu a Seznamu prošel po 30 výsledcích dotazu „tisk online“ a spočítal, co mají weby tiskových služeb.',
      h1: 'Co jsem zjistil ve výsledcích Googlu a Seznamu pro „tisk online“',
    },
    en: { name: 'Online printing: what I found', title: 'Online printing: what I found', description: 'Online printing: what I found', h1: 'What I found in Google and Seznam results for “tisk online”' },
    ru: { name: 'Онлайн-печать: что я обнаружил', title: 'Онлайн-печать: что я обнаружил', description: 'Онлайн-печать: что я обнаружил', h1: 'Что я обнаружил в выдаче Google и Seznam по запросу «tisk online»' },
    uk: { name: 'Онлайн-друк: що я з’ясував', title: 'Онлайн-друк: що я з’ясував', description: 'Онлайн-друк: що я з’ясував', h1: 'Що я з’ясував у видачі Google і Seznam за запитом «tisk online»' },
  },
  postWeakSeoRealty: {
    cs: {
      name: 'Slabé SEO konkurence u realitní kanceláře',
      title: 'Slabé SEO realitních kanceláří | Eranosian',
      description: 'Proč bývá vpředu realitní kancelář se slabým webem: pozorování u webů z Prahy a Brna, hypotézy a to, co z toho nevyplývá.',
      h1: 'Proč jsou ve vyhledávání vpředu i realitní kanceláře se slabým SEO?',
    },
    en: { name: 'Weak SEO competitors of real estate agencies', title: 'Weak SEO competitors of real estate agencies', description: 'Weak SEO competitors of real estate agencies', h1: 'Why do real estate agencies with weak SEO rank ahead?' },
    ru: {
      name: 'Слабое SEO у агентств недвижимости',
      title: 'Слабое SEO агентств недвижимости | Eranosian',
      description: 'Почему в поиске впереди бывает агентство недвижимости со слабым сайтом: наблюдения по Праге и Брно, гипотезы и их пределы.',
      h1: 'Почему в поиске выше и агентства недвижимости со слабым SEO?',
    },
    uk: { name: 'Слабке SEO у конкурентів-агентств нерухомості', title: 'Слабке SEO у конкурентів-агентств нерухомості', description: 'Слабке SEO у конкурентів-агентств нерухомості', h1: 'Чому в пошуку попереду й агентства нерухомості зі слабким SEO?' },
  },
  postAccWebMaps: {
    cs: {
      name: 'Vlastní web, mapy a katalogy: kdy se hodí co pro účetní kancelář?',
      title: 'Web účetní kanceláře, mapy a katalogy | Eranosian',
      description: 'Web účetní kanceláře, profil v mapách a katalog: pro koho se hodí která varianta, kolik orientačně stojí a jaká má omezení.',
      h1: 'Vlastní web, mapy a katalogy: kdy se hodí co pro účetní kancelář?',
    },
  },
  postLangVersionsEn: {
    en: {
      name: 'How should a translation agency in Prague set up Czech and English website versions?',
      title: 'Czech and English Site Versions | Eranosian',
      description: 'Czech and English versions of a translation agency website: hreflang, duplicates and which version Google shows. A neutral guide.',
      h1: 'How should a translation agency in Prague set up Czech and English website versions?',
    },
  },
  postAccNoEnquiriesEn: {
    en: {
      name: 'Why does an accounting firm website in Prague get no enquiries?',
      title: 'Accounting Firm Site, No Enquiries? | Eranosian',
      description: 'Why an accounting firm website gets no enquiries: service pages, English visitors, contact, maps. No promises.',
      h1: 'Why does an accounting firm website in Prague get no enquiries?',
    },
  },
  postDentalSerpEn: {
    en: {
      name: 'Dentistry in Prague: Google.cz and Seznam.cz audit',
      title: 'Dentistry in Prague: Google.cz and Seznam.cz audit',
      description: 'On 15 Nov 2026 I checked 30 Google and 30 Seznam results for “stomatologie v Praze” and counted what clinic websites contain.',
      h1: 'How dental clinics in Prague appear on Google.cz and Seznam.cz: a data audit, November 2026',
    },
  },
  postAccServicePageEn: {
    en: {
      name: 'How should an accounting firm in Prague write a service page?',
      title: 'Accounting Firm Service Pages | Eranosian',
      description: 'What an accounting firm service page needs: who it is for, what it includes, the process and a FAQ. No tax advice.',
      h1: 'How should an accounting firm in Prague write a service page?',
    },
  },
  postNoEnquiriesEn: {
    en: {
      name: 'Why does a translation agency website in Prague get no enquiries?',
      title: 'Translation Agency Site, No Enquiries? | Eranosian',
      description: 'Nine checks for a translation agency website with no enquiries: forms, language versions, maps, pages, B2B. No promises.',
      h1: 'Why does a translation agency website in Prague get no enquiries?',
    },
  },
  postDentalBrnoObs: {
    cs: {
      name: 'Stomatologie v Brně: co jsem zjistil',
      title: 'Stomatologie v Brně: co jsem zjistil | Eranosian',
      description: 'K 27. 11. 2026 jsem na Googlu a Seznamu prošel po 20 výsledcích dotazu „stomatologie v Brně“ a spočítal, co mají weby ordinací.',
      h1: 'Co jsem zjistil ve výsledcích Googlu a Seznamu pro „stomatologie v Brně“',
    },
  },
  postProfileMgmt: {
    cs: {
      name: 'Jednorázové nastavení profilů, nebo průběžná správa v mapách?',
      title: 'Správa profilu: jednou, nebo průběžně? | Eranosian',
      description: 'Správa profilu firmy v mapách: kdy stačí jednorázové nastavení, kdy průběžná správa, kolik orientačně stojí a co obnáší.',
      h1: 'Jednorázové nastavení profilů, nebo průběžná správa v mapách?',
    },
  },
  postDentalWebMaps: {
    cs: {
      name: 'Vlastní web, mapy a katalogy: kdy se hodí co pro zubní ordinaci?',
      title: 'Web ordinace, nebo mapy a katalogy? | Eranosian',
      description: 'Web ordinace, nebo mapy a katalogy: pro koho se hodí která varianta, kolik orientačně stojí a jaká má omezení.',
      h1: 'Vlastní web, mapy a katalogy: kdy se hodí co pro zubní ordinaci?',
    },
    en: { name: 'Website, maps or catalogues for a dental practice', title: 'Website, maps or catalogues for a dental practice', description: 'Website, maps or catalogues for a dental practice', h1: 'Website, maps and catalogues: what fits a dental practice?' },
    ru: { name: 'Сайт, карты или каталоги для стоматологии', title: 'Сайт, карты или каталоги для стоматологии', description: 'Сайт, карты или каталоги для стоматологии', h1: 'Сайт, карты и каталоги: что подходит стоматологии?' },
  },
  postOneTime: {
    cs: {
      name: 'Jednorázová úprava webu, nebo průběžné SEO: v čem se liší?',
      title: 'Jednorázové SEO, nebo průběžné? | Eranosian',
      description: 'Jednorázové SEO, nebo průběžné: pro koho se hodí která varianta, co obsahuje, kolik orientačně stojí a jaká má omezení.',
      h1: 'Jednorázová úprava webu, nebo průběžné SEO: v čem se liší?',
    },
    en: { name: 'One-time or ongoing SEO?', title: 'One-time or ongoing SEO?', description: 'One-time or ongoing SEO?', h1: 'One-time website fix or ongoing SEO: how do they differ?' },
    ru: { name: 'Разовое или постоянное SEO?', title: 'Разовое или постоянное SEO?', description: 'Разовое или постоянное SEO?', h1: 'Разовая правка сайта или постоянное SEO: в чём разница?' },
  },
  postDentalMapsObs: {
    cs: {
      name: 'Co jsem zjistil v kartách Google Maps a Mapy.com pro „stomatologie v Praze“',
      title: 'Stomatologie v mapách: co jsem zjistil | Eranosian',
      description: 'K 21. 11. 2026 jsem v Google Maps a na Mapy.com prošel po 15 kartách dotazu „stomatologie v Praze“ a zapsal, co je v nich vidět.',
      h1: 'Co jsem zjistil v kartách Google Maps a Mapy.com pro „stomatologie v Praze“',
    },
    en: { name: 'Dentistry on maps: what I found', title: 'Dentistry on maps: what I found', description: 'Dentistry on maps: what I found', h1: 'What I found in Google Maps and Mapy.com cards for "stomatologie v Praze"' },
    ru: {
      name: 'Что я обнаружил в карточках Google Maps и Mapy.com по запросу «stomatologie v Praze»',
      title: 'Стоматология на картах: что нашёл | Eranosian',
      description: 'На 21.11.2026 я просмотрел в Google Maps и на Mapy.com по 15 карточек запроса «stomatologie v Praze» и записал, что в них видно.',
      h1: 'Что я обнаружил в карточках Google Maps и Mapy.com по запросу «stomatologie v Praze»',
    },
  },
  postDentalProfile: {
    cs: {
      name: 'Jak má vypadat profil zubní ordinace v mapách?',
      title: 'Profil zubní ordinace na mapách: návod | Eranosian',
      description: 'Jak vyplnit profil zubní ordinace na Google, Mapy.com a Firmy.cz: název, kategorie, služby, kontakty, recenze a kontrola údajů.',
      h1: 'Jak má vypadat profil zubní ordinace v mapách?',
    },
    en: { name: 'Dental practice profile on maps', title: 'Dental practice profile on maps', description: 'Dental practice profile on maps', h1: 'What should a dental practice profile on maps look like?' },
    ru: { name: 'Профиль стоматологии на картах', title: 'Профиль стоматологии на картах', description: 'Профиль стоматологии на картах', h1: 'Как должен выглядеть профиль стоматологии на картах?' },
  },
  postCncObrabeni: {
    cs: {
      name: 'Co jsem zjistil ve výsledcích Googlu a Seznamu pro „CNC obrábění“',
      title: 'CNC obrábění: co jsem zjistil | Eranosian',
      description: 'K 16. 11. 2026 jsem na Googlu a Seznamu prošel po 30 výsledcích dotazu „CNC obrábění“ a spočítal, co mají weby firem a výrobců.',
      h1: 'Co jsem zjistil ve výsledcích Googlu a Seznamu pro „CNC obrábění“',
    },
    en: { name: 'CNC machining: what I found', title: 'CNC machining: what I found', description: 'CNC machining: what I found', h1: 'What I found in Google and Seznam results for "CNC machining"' },
    ru: { name: 'CNC-обработка: что я обнаружил', title: 'CNC-обработка: что я обнаружил', description: 'CNC-обработка: что я обнаружил', h1: 'Что я обнаружил в выдаче Google и Seznam по запросу «CNC obrábění»' },
    uk: { name: 'CNC-обробка: що я з’ясував', title: 'CNC-обробка: що я з’ясував', description: 'CNC-обробка: що я з’ясував', h1: 'Що я з’ясував у видачі Google і Seznam за запитом «CNC obrábění»' },
  },
  postWeakSeoDental: {
    cs: {
      name: 'Co jsem zjistil ve výsledcích Googlu a Seznamu pro „stomatologie v Praze“',
      title: 'Stomatologie v Praze: co jsem zjistil | Eranosian',
      description: 'K 15. 11. 2026 jsem na Googlu a Seznamu prošel po 30 výsledcích dotazu „stomatologie v Praze“ a spočítal, co mají weby ordinací.',
      h1: 'Co jsem zjistil ve výsledcích Googlu a Seznamu pro „stomatologie v Praze“',
    },
    en: { name: 'Weak SEO competitors of dental practices', title: 'Weak SEO competitors of dental practices', description: 'Weak SEO competitors of dental practices', h1: 'Why do dental practices with weak SEO rank ahead?' },
    ru: {
      name: 'Что я обнаружил в выдаче Google и Seznam по запросу «stomatologie v Praze»',
      title: 'Стоматология в Праге: что я обнаружил | Eranosian',
      description: 'На 15.11.2026 просмотрел по 30 результатов Google и Seznam по запросу «stomatologie v Praze» и посчитал, что на сайтах.',
      h1: 'Что я обнаружил в выдаче Google и Seznam по запросу «stomatologie v Praze»',
    },
  },
  postDupEshop: {
    cs: {
      name: 'Duplicitní stránky v e-shopu s tiskem',
      title: 'Duplicitní stránky e-shopu s tiskem | Eranosian',
      description: 'Formáty, materiály, náklady a filtry mohou v e-shopu s tiskem vytvořit stovky podobných stránek. Co jsou duplicity a kdy je řešit.',
      h1: 'Jak vznikají duplicitní stránky v e-shopu s tiskovými produkty?',
    },
    en: { name: 'Duplicate pages in a print e-shop', title: 'Duplicate pages in a print e-shop', description: 'Duplicate pages in a print e-shop', h1: 'How do duplicate pages arise in a print e-shop?' },
    ru: { name: 'Дубли страниц в магазине с печатью', title: 'Дубли страниц в магазине с печатью', description: 'Дубли страниц в магазине с печатью', h1: 'Как возникают дубли страниц в интернет-магазине с печатью?' },
  },
  postWebPages: {
    cs: {
      name: 'Jaké stránky má mít web firmy',
      title: 'Jaké stránky má mít web firmy | Eranosian',
      description: 'Stránky služeb, informační články a stránky důvěry: co každá z nich dělá na webu firmy, jak se doplňují a proč je nemíchat.',
      h1: 'Jaké stránky má mít web firmy a co která z nich dělá?',
    },
    en: { name: 'Which pages a company website needs', title: 'Which pages a company website needs', description: 'Which pages a company website needs', h1: 'Which pages should a company website have?' },
    ru: { name: 'Какие страницы нужны сайту компании', title: 'Какие страницы нужны сайту компании', description: 'Какие страницы нужны сайту компании', h1: 'Какие страницы должен иметь сайт компании?' },
  },
  postWeakSeoAcc: {
    cs: {
      name: 'Slabé SEO konkurence u účetní kanceláře',
      title: 'Slabé SEO účetních kanceláří | Eranosian',
      description: 'Proč bývá ve vyhledávání vpředu účetní kancelář se slabým webem: pozorování u 10 webů, hypotézy a to, co z toho nevyplývá.',
      h1: 'Proč jsou ve vyhledávání vpředu i účetní kanceláře se slabým SEO?',
    },
    en: { name: 'Weak SEO competitors of accounting firms', title: 'Weak SEO competitors of accounting firms', description: 'Weak SEO competitors of accounting firms', h1: 'Why do accounting firms with weak SEO rank ahead?' },
    ru: { name: 'Слабое SEO у конкурентов-бухгалтеров', title: 'Слабое SEO у конкурентов-бухгалтеров', description: 'Слабое SEO у конкурентов-бухгалтеров', h1: 'Почему в поиске выше и бухгалтерские компании со слабым SEO?' },
  },
  postWeakSeo: {
    cs: {
      name: 'Slabé SEO konkurence u překladatelské agentury',
      title: 'Proč vede konkurence se slabým SEO | Eranosian',
      description: 'Proč je ve vyhledávání vpředu konkurence se slabým webem: pozorování u výsledků pro překlady, hypotézy a to, co z toho nevyplývá.',
      h1: 'Proč jsou ve vyhledávání vpředu i překladatelské agentury se slabým SEO?',
    },
    en: { name: 'Why competitors with weak SEO rank ahead', title: 'Why competitors with weak SEO rank ahead', description: 'Why competitors with weak SEO rank ahead', h1: 'Why do translation agencies with weak SEO rank ahead?' },
    ru: {
      name: 'Слабое SEO у конкурентов-переводчиков',
      title: 'Слабое SEO переводческих агентств | Eranosian',
      description: 'Почему выше в поиске бывает конкурент со слабым сайтом: наблюдения по выдаче «překlady», гипотезы и то, что из них не следует.',
      h1: 'Почему в поиске выше и переводческие агентства со слабым SEO?',
    },
  },
  postRealtyPragueDistricts: {
    cs: {
      name: 'Pražské městské části na webu realitní kanceláře',
      title: 'Městské části Prahy na webu realitky | Eranosian',
      description: 'Jak označit pražské lokality na webu realitní kanceláře, aby stránky nebyly šablonové: městské části, názvy a struktura.',
      h1: 'Jak uvést pražské městské části a čtvrti na webu realitní kanceláře?',
    },
    en: { name: 'Prague districts on a real estate agency website', title: 'Prague districts on a real estate agency website', description: 'Prague districts on a real estate agency website', h1: 'How to present Prague districts and neighbourhoods on a real estate agency website?' },
    ru: { name: 'Районы Праги на сайте агентства недвижимости', title: 'Районы Праги на сайте агентства недвижимости', description: 'Районы Праги на сайте агентства недвижимости', h1: 'Как указать районы Праги на сайте агентства недвижимости?' },
  },
  postRealtyBrnoDistricts: {
    cs: {
      name: 'Městské části Brna na webu realitní kanceláře',
      title: 'Městské části Brna na webu realitky | Eranosian',
      description: 'Kolik městských částí má Brno, jak je oficiálně pojmenovat a jak postavit stránky lokalit na webu realitky bez šablon.',
      h1: 'Jak uvést městské části Brna na webu realitní kanceláře?',
    },
    en: { name: 'Brno city districts on a real estate agency website', title: 'Brno city districts on a real estate agency website', description: 'Brno city districts on a real estate agency website', h1: 'How to present the Brno city districts on a real estate agency website?' },
    ru: { name: 'Городские части Брно на сайте агентства недвижимости', title: 'Городские части Брно на сайте агентства недвижимости', description: 'Городские части Брно на сайте агентства недвижимости', h1: 'Как указать городские части Брно на сайте агентства недвижимости?' },
  },
  postRealtyDistricts: {
    cs: {
      name: 'Stránky čtvrtí a lokalit realitní kanceláře',
      title: 'Stránky čtvrtí na webu realitky | Eranosian',
      description: 'Co má obsahovat stránka čtvrti na webu realitky, kolik stránek vytvořit a kdy jde o šablonové doorway stránky.',
      h1: 'Jak napsat stránku čtvrti na web realitní kanceláře?',
    },
    en: { name: 'Neighbourhood pages of a real estate agency', title: 'Neighbourhood pages of a real estate agency', description: 'Neighbourhood pages of a real estate agency', h1: 'How to write a neighbourhood page for a real estate agency website?' },
    ru: { name: 'Страницы районов и локаций сайта агентства недвижимости', title: 'Страницы районов и локаций сайта агентства недвижимости', description: 'Страницы районов и локаций сайта агентства недвижимости', h1: 'Как написать страницу района для сайта агентства недвижимости?' },
  },
  postAccountingNoLeads: {
    cs: {
      name: 'Proč web účetní kanceláře nepřináší poptávky',
      title: 'Web účetní kanceláře bez poptávek | Eranosian',
      description: 'Nemáte klienty z webu účetní kanceláře? Přehled příčin od viditelnosti v Googlu po první kontakt. Tabulka a checklist.',
      h1: 'Proč web účetní kanceláře nepřináší poptávky?',
    },
    en: { name: 'Why an accounting firm website brings no enquiries', title: 'Why an accounting firm website brings no enquiries', description: 'Why an accounting firm website brings no enquiries', h1: 'Why does an accounting firm website bring no enquiries?' },
    ru: { name: 'Почему сайт бухгалтерской фирмы не приносит заявок', title: 'Почему сайт бухгалтерской фирмы не приносит заявок', description: 'Почему сайт бухгалтерской фирмы не приносит заявок', h1: 'Почему сайт бухгалтерской фирмы не приносит заявок?' },
  },
  postAccountingSmall: {
    cs: {
      name: 'Má SEO smysl pro malou účetní kancelář',
      title: 'Malá účetní kancelář a SEO: kritéria | Eranosian',
      description: 'SEO pro malou účetní kancelář: kdy dává smysl, kdy zatím ne a čím se liší od velkých. Kritéria a checklist připravenosti.',
      h1: 'Má SEO smysl pro malou účetní kancelář?',
    },
    en: { name: 'Does SEO make sense for a small accounting firm', title: 'Does SEO make sense for a small accounting firm', description: 'Does SEO make sense for a small accounting firm', h1: 'Does SEO make sense for a small accounting firm?' },
    ru: { name: 'Имеет ли смысл SEO для небольшой бухгалтерской фирмы', title: 'Имеет ли смысл SEO для небольшой бухгалтерской фирмы', description: 'Имеет ли смысл SEO для небольшой бухгалтерской фирмы', h1: 'Имеет ли смысл SEO для небольшой бухгалтерской фирмы?' },
  },
  postAccountingLocal: {
    cs: {
      name: 'Lokální přítomnost účetní kanceláře',
      title: 'Profily účetní kanceláře a NAP | Eranosian',
      description: 'Jak vyplnit profil účetní kanceláře na Google, Mapy.com a Firmy.cz, co s adresou při práci z domova a proč mít stejné NAP.',
      h1: 'Jak má účetní kancelář vypadat na mapách a v katalozích?',
    },
    en: { name: 'Local presence of an accounting firm', title: 'Local presence of an accounting firm', description: 'Local presence of an accounting firm', h1: 'How should an accounting firm appear on maps and in directories?' },
    ru: { name: 'Локальное присутствие бухгалтерской фирмы', title: 'Локальное присутствие бухгалтерской фирмы', description: 'Локальное присутствие бухгалтерской фирмы', h1: 'Как бухгалтерской фирме выглядеть на картах и в каталогах?' },
  },
  postAccountingPages: {
    cs: {
      name: 'Jak napsat stránku služby účetní kanceláře',
      title: 'Stránky služeb účetní kanceláře | Eranosian',
      description: 'Stránky služeb účetní kanceláře: kdy mít samostatnou stránku, jak napsat úvod, pro koho je služba a jak stránky propojit.',
      h1: 'Jak napsat stránku služby účetní kanceláře?',
    },
    en: { name: 'How to write a service page of an accounting firm', title: 'How to write a service page of an accounting firm', description: 'How to write a service page of an accounting firm', h1: 'How to write a service page of an accounting firm?' },
    ru: { name: 'Как написать страницу услуги бухгалтерской фирмы', title: 'Как написать страницу услуги бухгалтерской фирмы', description: 'Как написать страницу услуги бухгалтерской фирмы', h1: 'Как написать страницу услуги бухгалтерской фирмы?' },
  },
  postAccountingTime: {
    cs: {
      name: 'Jak dlouho trvá SEO pro účetní kancelář',
      title: 'Jak dlouho trvá SEO u účetní kanceláře | Eranosian',
      description: 'Za jak dlouho se SEO projeví u účetní kanceláře: faktory, etapy práce a co měřit v prvních měsících. Tabulky a checklisty.',
      h1: 'Jak dlouho trvá SEO pro účetní kancelář?',
    },
    en: { name: 'How long does SEO take for an accounting firm', title: 'How long does SEO take for an accounting firm', description: 'How long does SEO take for an accounting firm', h1: 'How long does SEO take for an accounting firm?' },
    ru: { name: 'Сколько времени занимает SEO для бухгалтерской фирмы', title: 'Сколько времени занимает SEO для бухгалтерской фирмы', description: 'Сколько времени занимает SEO для бухгалтерской фирмы', h1: 'Сколько времени занимает SEO для бухгалтерской фирмы?' },
  },
  postRedesignPlan: {
    cs: {
      name: 'Jak zkontrolovat SEO před redesignem nebo migrací webu',
      title: 'Redesign webu a SEO: checklist | Eranosian',
      description: 'Redesign webu a SEO: jak zafixovat starý web, připravit mapu URL a přesměrování a ověřit nový web před spuštěním.',
      h1: 'Jak zkontrolovat SEO před redesignem nebo migrací webu?',
    },
    en: { name: 'SEO before a website redesign or migration', title: 'SEO before a website redesign or migration', description: 'SEO before a website redesign or migration', h1: 'How to check SEO before a website redesign or migration?' },
    ru: { name: 'SEO перед редизайном или миграцией сайта', title: 'SEO перед редизайном или миграцией сайта', description: 'SEO перед редизайном или миграцией сайта', h1: 'Как проверить SEO перед редизайном или миграцией сайта?' },
  },
  postSelectSpecialist: {
    cs: {
      name: 'Jak vybrat SEO specialistu a na co se ho zeptat',
      title: 'Jak vybrat SEO specialistu | Eranosian',
      description: 'Jak vybrat SEO specialistu: otázky před spoluprací, varovné signály, přístup do Search Console a ověření referencí.',
      h1: 'Jak vybrat SEO specialistu a na co se ho zeptat?',
    },
    en: { name: 'How to choose an SEO specialist', title: 'How to choose an SEO specialist', description: 'How to choose an SEO specialist', h1: 'How to choose an SEO specialist and what to ask them?' },
    ru: { name: 'Как выбрать SEO-специалиста', title: 'Как выбрать SEO-специалиста', description: 'Как выбрать SEO-специалиста', h1: 'Как выбрать SEO-специалиста и о чём его спросить?' },
  },
  postSeoPlan: {
    cs: {
      name: 'Jak vypadá SEO plán na 12 měsíců',
      title: 'SEO plán na 12 měsíců: co obsahuje | Eranosian',
      description: 'Co má obsahovat SEO plán: cíl, výchozí stav, priority, etapy, měření a odpovědnosti. Plán není záruka výsledků.',
      h1: 'Jak vypadá SEO plán na 12 měsíců a co má obsahovat?',
    },
    en: { name: 'What a 12-month SEO plan looks like', title: 'What a 12-month SEO plan looks like', description: 'What a 12-month SEO plan looks like', h1: 'What does a 12-month SEO plan look like and what should it contain?' },
    ru: { name: 'Как выглядит SEO-план на 12 месяцев', title: 'Как выглядит SEO-план на 12 месяцев', description: 'Как выглядит SEO-план на 12 месяцев', h1: 'Как выглядит SEO-план на 12 месяцев и что в нём должно быть?' },
  },
  postRealtyPortals: {
    cs: {
      name: 'Vlastní web, nebo realitní portály',
      title: 'Realitní portály vs vlastní web | Eranosian',
      description: 'Má smysl vlastní web realitní kanceláře, když jsou portály? Jak se doplňují, kdy stačí portál a co ověří bezplatný audit.',
      h1: 'Vlastní web, nebo realitní portály? Jak spolu fungují',
    },
    en: { name: 'Own website or real estate portals', title: 'Own website or real estate portals', description: 'Own website or real estate portals', h1: 'Own website or real estate portals? How they work together' },
    ru: { name: 'Собственный сайт или порталы недвижимости', title: 'Собственный сайт или порталы недвижимости', description: 'Собственный сайт или порталы недвижимости', h1: 'Собственный сайт или порталы недвижимости? Как они работают вместе' },
  },
  postRealtyListings: {
    cs: {
      name: 'Nabídky nemovitostí a SEO',
      title: 'Nabídky nemovitostí a duplicity | Eranosian',
      description: 'Jak se nabídky nemovitostí indexují, odkud jsou duplicity z filtrů a co s prodanými nabídkami. Co zachytí bezplatný audit.',
      h1: 'Nabídky nemovitostí a SEO: indexace, duplicity filtrů, prodané nabídky',
    },
    en: { name: 'Property listings and SEO', title: 'Property listings and SEO', description: 'Property listings and SEO', h1: 'Property listings and SEO: indexing, filter duplicates, sold listings' },
    ru: { name: 'Объявления о недвижимости и SEO', title: 'Объявления о недвижимости и SEO', description: 'Объявления о недвижимости и SEO', h1: 'Объявления о недвижимости и SEO: индексация, дубли фильтров, проданные объекты' },
  },
  postRealtySmall: {
    cs: {
      name: 'Má SEO smysl pro malou realitní kancelář',
      title: 'SEO pro malou realitní kancelář | Eranosian',
      description: 'Má SEO smysl pro malou realitní kancelář? Kdy ano, kdy ne, jaké cíle jsou reálné a co zkontrolovat první.',
      h1: 'Má SEO smysl pro malou realitní kancelář?',
    },
    en: { name: 'Does SEO make sense for a small real estate agency', title: 'Does SEO make sense for a small real estate agency', description: 'Does SEO make sense for a small real estate agency', h1: 'Does SEO make sense for a small real estate agency?' },
    ru: { name: 'Имеет ли смысл SEO для небольшого агентства недвижимости', title: 'Имеет ли смысл SEO для небольшого агентства недвижимости', description: 'Имеет ли смысл SEO для небольшого агентства недвижимости', h1: 'Имеет ли смысл SEO для небольшого агентства недвижимости?' },
  },
  postRealtyNoLeads: {
    cs: {
      name: 'Proč web realitní kanceláře nepřináší poptávky',
      title: 'Web realitní kanceláře bez poptávek | Eranosian',
      description: 'Proč web realitní kanceláře nepřináší poptávky? Tabulka příčin, jak je poznat a co zkontrolovat první. Bezplatný audit.',
      h1: 'Proč web realitní kanceláře nepřináší poptávky?',
    },
    en: { name: 'Why a real estate agency website brings no enquiries', title: 'Why a real estate agency website brings no enquiries', description: 'Why a real estate agency website brings no enquiries', h1: 'Why a real estate agency website brings no enquiries' },
    ru: { name: 'Почему сайт агентства недвижимости не приносит заявок', title: 'Почему сайт агентства недвижимости не приносит заявок', description: 'Почему сайт агентства недвижимости не приносит заявок', h1: 'Почему сайт агентства недвижимости не приносит заявок' },
  },
  postRealty: {
    cs: {
      name: 'Jak získat klienty pro realitní kancelář',
      title: 'Klienti pro realitní kancelář: kanály | Eranosian',
      description: 'Odkud se berou klienti realitní kanceláře? Porovnávám portály, web, doporučení, reklamu a SEO a ukazuji, čím začít.',
      h1: 'Jak získat klienty pro realitní kancelář: přehled kanálů',
    },
    en: { name: 'How to get clients for a real estate agency', title: 'How to get clients for a real estate agency', description: 'How to get clients for a real estate agency', h1: 'How to get clients for a real estate agency' },
    ru: { name: 'Как получить клиентов агентству недвижимости', title: 'Как получить клиентов агентству недвижимости', description: 'Как получить клиентов агентству недвижимости', h1: 'Как получить клиентов агентству недвижимости' },
  },
  postPairs: {
    cs: {
      name: 'Potřebuje překladatelská agentura stránku pro každý jazykový pár',
      title: 'Stránky jazykových párů v SEO | Eranosian',
      description: 'Potřebuje překladatelská agentura stránku pro každý jazykový pár? Ne vždy: kdy dává smysl a co má obsahovat.',
      h1: 'Potřebuje překladatelská agentura stránku pro každý jazykový pár?',
    },
    en: { name: 'Does a translation agency need a page for every language pair', title: 'Does a translation agency need a page for every language pair', description: 'Does a translation agency need a page for every language pair', h1: 'Does a translation agency need a page for every language pair?' },
    ru: { name: 'Нужна ли переводческому агентству страница для каждой языковой пары', title: 'Нужна ли агентству страница для каждой пары', description: 'Нужна ли переводческому агентству страница для каждой языковой пары', h1: 'Нужна ли переводческому агентству страница для каждой языковой пары?' },
  },
  postB2b: {
    cs: {
      name: 'Jak získat B2B klienty pro překladatelskou agenturu',
      title: 'Překladatelská agentura: B2B klienti | Eranosian',
      description: 'Jak získat B2B klienty pro překladatelskou agenturu? Co má ukázat stránka pro firmy a jak firmy vybírají.',
      h1: 'Jak získat B2B klienty pro překladatelskou agenturu?',
    },
    en: { name: 'How to get B2B clients for a translation agency', title: 'How to get B2B clients for a translation agency', description: 'How to get B2B clients for a translation agency', h1: 'How to get B2B clients for a translation agency' },
    ru: { name: 'Как получить B2B-клиентов переводческому агентству', title: 'Как получить B2B-клиентов агентству', description: 'Как получить B2B-клиентов агентству', h1: 'Как получить B2B-клиентов агентству' },
  },
  postClients: {
    cs: {
      name: 'Jak získat klienty pro překladatelskou agenturu',
      title: 'Klienti pro překladatelskou agenturu | Eranosian',
      description: 'Jak získat klienty pro překladatelskou agenturu? Porovnávám SEO, reklamu, mapy, partnerství a B2B. Bezplatný audit webu.',
      h1: 'Jak získat klienty pro překladatelskou agenturu: přehled kanálů',
    },
    en: { name: 'How to get clients for a translation agency', title: 'How to get clients for a translation agency', description: 'How to get clients for a translation agency', h1: 'How to get clients for a translation agency' },
    ru: { name: 'Как получить клиентов переводческому агентству', title: 'Как получить клиентов агентству', description: 'Как получить клиентов агентству', h1: 'Как получить клиентов агентству' },
  },
  postNoLeads: {
    cs: {
      name: 'Proč překladatelská agentura nemá poptávky z webu?',
      title: 'Překladatelská agentura bez poptávek | Eranosian',
      description: 'Web překladatelské agentury nepřináší poptávky? Co zkontrolovat první: indexaci, jazykové verze, stránky pro firmy.',
      h1: 'Proč překladatelská agentura nemá poptávky z webu?',
    },
    en: { name: 'Why a translation agency gets no leads from its website', title: 'Why a translation agency gets no leads', description: 'Why a translation agency gets no leads', h1: 'Why a translation agency gets no leads' },
    ru: { name: 'Почему у переводческого агентства нет заявок с сайта', title: 'Почему у агентства нет заявок', description: 'Почему у агентства нет заявок', h1: 'Почему у агентства нет заявок' },
  },
  postChoose: {
    cs: {
      name: 'Audit zdarma, konzultace, nebo Start',
      title: 'Audit, konzultace nebo start SEO | Eranosian',
      description: 'Nevíte, jak začít s SEO? Vyberte podle situace: bezplatný audit, konzultace, nebo SEO start na 3 měsíce. Poradím, kde začít.',
      h1: 'Audit zdarma, konzultace, nebo Start: co si vybrat jako první krok v SEO',
    },
    en: { name: 'Free audit, consulting or Start', title: 'Free audit, consulting or Start', description: 'Free audit, consulting or Start', h1: 'Free audit, consulting or Start' },
    ru: { name: 'Аудит, консультация или Старт', title: 'Аудит, консультация или Старт', description: 'Аудит, консультация или Старт', h1: 'Аудит, консультация или Старт' },
  },
  postNewSite: {
    cs: {
      name: 'Nový web a Google ho nevidí',
      title: 'Nový web nevidí Google: co dělat | Eranosian',
      description: 'Google nový web nevidí? Ověřte web v Search Console, odešlete mapu webu a zkontrolujte noindex. Pomůže i bezplatný audit.',
      h1: 'Nový web a Google ho nevidí: jak dlouho trvá indexace a co udělat',
    },
    en: { name: 'New site not in Google', title: 'New site not in Google', description: 'New site not in Google', h1: 'New site not in Google' },
    ru: { name: 'Новый сайт не виден в Google', title: 'Новый сайт не виден в Google', description: 'Новый сайт не виден в Google', h1: 'Новый сайт не виден в Google' },
  },
  postRedirects: {
    cs: {
      name: 'Přesměrování 301 a chyby 404',
      title: 'Přesměrování 301 a chyby 404 | Eranosian',
      description: 'Po změně adres webu pomůže správné přesměrování 301. Postup, nejčastější chyby a kontrolní seznam. Bezplatný audit.',
      h1: 'Přesměrování 301 a chyby 404: co dělat po změně adres webu',
    },
    en: { name: '301 redirects and 404 errors', title: '301 redirects and 404 errors', description: '301 redirects and 404 errors', h1: '301 redirects and 404 errors' },
    ru: { name: 'Редирект 301 и ошибки 404', title: 'Редирект 301 и ошибки 404', description: 'Редирект 301 и ошибки 404', h1: 'Редирект 301 и ошибки 404' },
  },
  postAds: {
    cs: {
      name: 'SEO a reklama',
      title: 'SEO a reklama: jak je kombinovat | Eranosian',
      description: 'SEO nebo reklama? Reklama dodá návštěvníky rychle, ale výsledek závisí na webu. Jak SEO reklamě pomáhá a jak je kombinovat.',
      h1: 'SEO a reklama: proč reklama funguje lépe na optimalizovaném webu',
    },
    en: { name: 'SEO and advertising', title: 'SEO and advertising', description: 'SEO and advertising', h1: 'SEO and advertising' },
    ru: { name: 'SEO и реклама', title: 'SEO и реклама', description: 'SEO и реклама', h1: 'SEO и реклама' },
  },
  postRedesign: {
    cs: {
      name: 'Po redesignu klesla návštěvnost',
      title: 'Po redesignu klesla návštěvnost | Eranosian',
      description: 'Po redesignu klesla návštěvnost? Zkontrolujte adresy bez přesměrování, noindex i měření. Bezplatný audit technických chyb.',
      h1: 'Po redesignu webu klesla návštěvnost: co se stalo a kde hledat chybu',
    },
    en: { name: 'Traffic drop after a redesign', title: 'Traffic drop after a redesign', description: 'Traffic drop after a redesign', h1: 'Traffic drop after a redesign' },
    ru: { name: 'Падение трафика после редизайна', title: 'Падение трафика после редизайна', description: 'Падение трафика после редизайна', h1: 'Падение трафика после редизайна' },
  },
  postDuplicates: {
    cs: {
      name: 'Duplicitní obsah',
      title: 'Duplicitní obsah a jak ho vyřešit | Eranosian',
      description: 'Co je duplicitní obsah, odkud se bere a proč škodí. Jak ho poznat v Search Console a vyřešit přes 301 nebo canonical.',
      h1: 'Duplicitní obsah: co to je, jak ho poznat a jak ho vyřešit',
    },
    en: { name: 'Duplicate content', title: 'Duplicate content', description: 'Duplicate content', h1: 'Duplicate content' },
    ru: { name: 'Дубли контента', title: 'Дубли контента', description: 'Дубли контента', h1: 'Дубли контента' },
  },
  postSeoAudit: {
    cs: {
      name: 'Co je SEO audit',
      title: 'Co je SEO audit a co obsahuje | Eranosian',
      description: 'Co je SEO audit, z čeho se skládá a jak poznat dobrý. Co zjistí bezplatný audit a co ne. Kdy stačí a kdy je potřeba víc.',
      h1: 'Co je SEO audit a co by měl obsahovat: průvodce pro majitele webu',
    },
    en: { name: 'What is an SEO audit', title: 'What is an SEO audit', description: 'What is an SEO audit', h1: 'What is an SEO audit' },
    ru: { name: 'Что такое SEO-аудит', title: 'Что такое SEO-аудит', description: 'Что такое SEO-аудит', h1: 'Что такое SEO-аудит' },
  },
  postNotShown: {
    cs: {
      name: 'Proč se web nezobrazuje v Googlu',
      title: 'Proč se web nezobrazuje v Googlu | Eranosian',
      description: 'Proč se váš web nezobrazuje v Googlu: noindex, robots.txt, nový web i duplicity. Co zkontrolovat dnes a co zjistí audit.',
      h1: 'Proč se můj web nezobrazuje v Googlu: 7 nejčastějších důvodů',
    },
    en: { name: 'Why is my site not in Google', title: 'Why is my site not in Google', description: 'Why is my site not in Google', h1: 'Why is my site not in Google' },
    ru: { name: 'Почему сайта нет в Google', title: 'Почему сайта нет в Google', description: 'Почему сайта нет в Google', h1: 'Почему сайта нет в Google' },
  },
  postIndexing: {
    cs: {
      name: 'Jak zjistit, jestli je web indexovaný',
      title: 'Jak zjistit, zda je web v Googlu | Eranosian',
      description: 'Jak za 5 minut zjistit, zda Google vidí váš web: operátor site: i Search Console. Co dělat, když stránky chybí.',
      h1: 'Jak zjistit, jestli je web indexovaný v Googlu: 5 jednoduchých způsobů',
    },
    en: { name: 'How to check if a site is indexed', title: 'How to check if a site is indexed', description: 'How to check if a site is indexed', h1: 'How to check if a site is indexed' },
    ru: { name: 'Как проверить индексацию сайта', title: 'Как проверить индексацию сайта', description: 'Как проверить индексацию сайта', h1: 'Как проверить индексацию сайта' },
  },
  nicheBrno: {
    cs: {
      name: 'SEO pro překladatelské agentury v Brně',
      title: nicheTitleCs('SEO překladatelské agentury Brno', 'translation'),
      description: 'Pomáhám překladatelským agenturám v Brně s B2B poptávkami přes Google a Mapy.com. Prezentace bezplatného auditu do 24 hodin.',
      h1: 'SEO a GEO/AEO pro překladatelské agentury v Brně: poptávky z Googlu a AI',
    },
    en: { name: 'SEO for translation agencies in Brno', title: 'SEO for translation agencies in Brno', description: 'SEO for translation agencies in Brno', h1: 'SEO for translation agencies in Brno' },
    ru: {
      name: 'SEO для переводческих агентств в Брно',
      title: 'SEO для переводческих агентств в Брно | Eranosian',
      description: 'Делаю SEO и GEO/AEO для переводческих агентств в Брно: сайт, языковые версии, карты, FAQ. Закажите бесплатный технический аудит.',
      h1: 'SEO и GEO/AEO для переводческих агентств в Брно: заявки из Google и ИИ',
    },
  },
  nicheAccounting: {
    cs: {
      name: 'SEO pro účetní kanceláře v Praze',
      title: nicheTitleCs('SEO pro účetní kanceláře Praha', 'accounting'),
      description: 'Dělám SEO a GEO/AEO pro účetní kanceláře v Praze: stránky služeb, FAQ a struktura webu. Bezplatný audit technických chyb.',
      h1: 'SEO a GEO/AEO pro účetní kanceláře v Praze: poptávky z Googlu a AI',
    },
    en: {
      name: 'SEO for accounting firms in Prague',
      title: nicheTitleEn('Accounting Firm SEO Prague', 'accounting'),
      description: 'SEO and GEO/AEO for accounting firms in Prague: site structure, service pages, FAQ and a free audit of technical errors.',
      h1: 'SEO and GEO/AEO for accounting firms in Prague: enquiries from Google and AI',
    },
    ru: {
      name: 'SEO для бухгалтерских компаний в Праге',
      title: 'SEO для бухгалтерских компаний | Eranosian',
      description: 'Делаю SEO и GEO/AEO для бухгалтерских компаний в Праге: сайт, страницы услуг, FAQ. Закажите бесплатный технический аудит.',
      h1: 'SEO и GEO/AEO для бухгалтерских компаний в Праге: заявки из Google и ИИ',
    },
  },
  nicheAccountingBrno: {
    cs: {
      name: 'SEO pro účetní kanceláře v Brně',
      title: nicheTitleCs('SEO pro účetní kanceláře Brno', 'accounting'),
      description: 'Dělám SEO a GEO/AEO pro účetní kanceláře v Brně: stránky služeb, FAQ, struktura pro vyhledávání i AI. Požádejte o bezplatný audit.',
      h1: 'SEO a GEO/AEO pro účetní kanceláře v Brně: poptávky z Googlu a AI',
    },
    en: { name: 'SEO for accounting firms in Brno', title: 'SEO for accounting firms in Brno', description: 'SEO for accounting firms in Brno', h1: 'SEO for accounting firms in Brno' },
    ru: { name: 'SEO для бухгалтерских компаний в Брно', title: 'SEO для бухгалтерских компаний в Брно', description: 'SEO для бухгалтерских компаний в Брно', h1: 'SEO для бухгалтерских компаний в Брно' },
  },
  nicheDental: {
    cs: {
      name: 'SEO pro zubní ordinace v Praze',
      title: nicheTitleCs('SEO pro zubní ordinace Praha', 'dental'),
      description: 'Dělám SEO a GEO/AEO pro zubní ordinace v Praze: technický základ webu, stránky služeb, FAQ. Požádejte o bezplatný technický audit.',
      h1: 'SEO a GEO/AEO pro zubní ordinace v Praze: poptávky z Googlu a AI',
    },
    en: { name: 'SEO for dental practices in Prague', title: 'SEO for dental practices in Prague', description: 'SEO for dental practices in Prague', h1: 'SEO for dental practices in Prague' },
    ru: {
      name: 'SEO для стоматологий в Праге',
      title: 'SEO для стоматологий Прага от 24 000 Kč/мес',
      description: 'Делаю SEO и GEO/AEO для стоматологий в Праге: технический базис сайта, страницы услуг и FAQ. Старт: бесплатный технический аудит.',
      h1: 'SEO и GEO/AEO для стоматологий в Праге: заявки из Google и ИИ',
    },
  },
  blogPrivateClinicsPrice: {
    cs: {
      name: 'Kolik stojí SEO pro soukromou kliniku',
      title: 'Kolik stojí SEO pro soukromou kliniku v Praze?',
      description: 'Cena SEO pro soukromou kliniku s více odděleními: z čeho se skládá, co zahrnuje a orientační kalkulačka rozsahu prací.',
      h1: 'Kolik stojí SEO pro soukromou kliniku a z čeho se cena skládá?',
    },
  },
  blogPrivateClinicsSerp: {
    cs: {
      name: 'Soukromá klinika v Praze: Google a Seznam',
      title: 'Soukromá klinika Praha: Google a Seznam se liší',
      description: 'U dotazu „soukromá klinika Praha“ se na Googlu a Seznamu shoduje jen 12 z 40 webů. Přehled výsledků a toho, co na nich je.',
      h1: 'Soukromá klinika v Praze: Google a Seznam sdílejí jen 12 z 40 webů',
    },
  },
  publications: {
    cs: {
      name: 'Odborné publikace',
      title: 'Odborné publikace – Arsenii Eranosian',
      description: 'Články a výzkumy o SEO, GEO/AEO a lokalizaci webů, které jsem publikoval na externích odborných webech.',
      h1: 'Odborné publikace',
    },
  },
  nicheClinics: {
    cs: {
      name: 'SEO pro soukromé kliniky Praha',
      title: 'SEO pro soukromé kliniky Praha: web, mapy a AI',
      description: 'Dělám SEO a GEO/AEO pro soukromé kliniky v Praze: struktura webu pro více oddělení, stránky služeb, FAQ. Bezplatný audit.',
      h1: 'SEO a GEO/AEO pro soukromé kliniky v Praze: poptávky z Googlu a AI',
    },
  },
  nicheDentalBrno: {
    cs: {
      name: 'SEO pro zubní ordinace Brno',
      title: nicheTitleCs('SEO pro zubní ordinace Brno', 'dental'),
      description: 'SEO a GEO/AEO pro zubní ordinace v Brně: audit technických chyb webu, stránky služeb a FAQ. Výsledek ani termín nezaručuji.',
      h1: 'SEO a GEO/AEO pro zubní ordinace v Brně: stránky služeb a FAQ',
    },
    en: { name: 'SEO for dental practices in Brno', title: 'SEO for dental practices in Brno', description: 'SEO for dental practices in Brno', h1: 'SEO for dental practices in Brno' },
    ru: { name: 'SEO для стоматологий в Брно', title: 'SEO для стоматологий в Брно', description: 'SEO для стоматологий в Брно', h1: 'SEO для стоматологий в Брно' },
  },
  nicheRealtyBrno: {
    cs: {
      name: 'SEO pro realitní kanceláře v Brně',
      title: nicheTitleCs('SEO pro realitní kanceláře Brno', 'realty'),
      description: 'Dělám SEO a GEO/AEO pro realitní kanceláře v Brně: nabídky, lokality, indexace, FAQ. Požádejte o bezplatný technický audit.',
      h1: 'SEO a GEO/AEO pro realitní kanceláře v Brně: poptávky z Googlu a AI',
    },
    en: { name: 'SEO for real estate agencies in Brno', title: 'SEO for real estate agencies in Brno', description: 'SEO for real estate agencies in Brno', h1: 'SEO for real estate agencies in Brno' },
    ru: { name: 'SEO для агентств недвижимости в Брно', title: 'SEO для агентств недвижимости в Брно', description: 'SEO для агентств недвижимости в Брно', h1: 'SEO для агентств недвижимости в Брно' },
  },
  nicheFitness: {
    cs: { name: 'SEO pro online fitness a wellness v Praze', title: 'SEO pro online fitness a wellness', description: 'SEO pro online fitness a wellness', h1: 'SEO a GEO/AEO pro online fitness a wellness v Praze' },
    en: { name: 'SEO for online fitness and wellness in Prague', title: 'SEO for online fitness and wellness', description: 'SEO for online fitness and wellness', h1: 'SEO and GEO/AEO for online fitness and wellness in Prague' },
    ru: {
      name: 'SEO для онлайн-фитнеса и wellness',
      title: 'SEO для онлайн-фитнеса и wellness от 15 000 Kč/мес',
      description: 'Делаю SEO и GEO/AEO для онлайн-фитнеса и wellness в Праге: FAQ, структура адресов, заголовки, блог. Старт: бесплатный аудит.',
      h1: 'SEO и GEO/AEO для онлайн-фитнеса и wellness в Праге: записи из Google и ИИ',
    },
  },
  nicheElectronics: {
    cs: {
      name: 'SEO pro obchody s elektronikou',
      title: nicheTitleCs('SEO pro obchody s elektronikou', 'electronics'),
      description: 'Dělám SEO a GEO/AEO pro obchody s elektronikou a technikou: kategorie, filtry, varianty produktů, FAQ. Bezplatný technický audit.',
      h1: 'SEO a GEO/AEO pro obchody s elektronikou: objednávky z Googlu a AI',
    },
    en: { name: 'SEO for electronics stores', title: 'SEO for electronics stores', description: 'SEO for electronics stores', h1: 'SEO and GEO/AEO for electronics stores' },
    ru: {
      name: 'SEO для магазинов электроники',
      title: 'SEO для магазинов электроники в Праге | Eranosian',
      description: 'Делаю SEO и GEO/AEO для магазинов электроники в Праге: категории, фильтры, варианты товаров. Старт: бесплатный технический аудит.',
      h1: 'SEO и GEO/AEO для магазинов электроники в Праге: заказы из Google и ИИ',
    },
  },
  nicheGaming: {
    cs: {
      name: 'SEO a GEO/AEO pro počítačové herny v Praze',
      title: nicheTitleCs('SEO pro počítačové herny', 'gaming'),
      description: 'Dělám SEO a GEO/AEO pro počítačové herny a herní kluby v Praze: služby, tarify, rezervace, akce, FAQ. Technický audit zdarma.',
      h1: 'SEO a GEO/AEO pro počítačové herny v Praze: rezervace z Googlu a AI',
    },
    en: { name: 'SEO for gaming clubs in Prague', title: 'SEO for gaming clubs in Prague', description: 'SEO for gaming clubs in Prague', h1: 'SEO and GEO/AEO for gaming clubs in Prague' },
    ru: {
      name: 'SEO для компьютерных клубов',
      title: 'SEO для компьютерных клубов в Праге | Eranosian',
      description: 'Делаю SEO и GEO/AEO для компьютерных клубов в Праге: сайт, бронирование, тарифы, акции, FAQ. Бесплатный технический аудит.',
      h1: 'SEO и GEO/AEO для компьютерных клубов в Праге: бронирования из Google и ИИ',
    },
  },
  nicheMachinery: {
    cs: {
      name: 'SEO a GEO/AEO pro strojírenské firmy',
      title: nicheTitleCs('SEO pro strojírenské firmy', 'machinery'),
      description: 'Dělám SEO a GEO/AEO pro strojírenské a výrobní firmy: stránky technologií, PDF katalogy, poptávkový formulář. Audit zdarma.',
      h1: 'SEO a GEO/AEO pro strojírenské firmy: poptávky z Googlu a AI',
    },
    en: { name: 'SEO for machinery companies', title: 'SEO for machinery companies', description: 'SEO for machinery companies', h1: 'SEO and GEO/AEO for machinery companies' },
    ru: { name: 'SEO для машиностроительных компаний', title: 'SEO для машиностроительных компаний', description: 'SEO для машиностроительных компаний', h1: 'SEO и GEO/AEO для машиностроительных компаний' },
  },
  nicheTypography: {
    cs: {
      name: 'SEO a GEO/AEO pro tiskárny a polygrafii',
      title: nicheTitleCs('SEO pro tiskárny a polygrafii', 'printing'),
      description: 'Dělám SEO a GEO/AEO pro tiskárny a polygrafické firmy: katalog, varianty produktů, kalkulačky, FAQ. Technický audit zdarma.',
      h1: 'SEO a GEO/AEO pro tiskárny a polygrafii: poptávky z Googlu a AI',
    },
    en: { name: 'SEO for printing companies', title: 'SEO for printing companies', description: 'SEO for printing companies', h1: 'SEO and GEO/AEO for printing companies' },
    ru: { name: 'SEO для типографий', title: 'SEO для типографий', description: 'SEO для типографий', h1: 'SEO и GEO/AEO для типографий' },
  },
  nicheFinance: {
    cs: { name: 'SEO pro finanční poradce v Česku', title: 'SEO pro finanční poradce v Česku', description: 'SEO pro finanční poradce v Česku', h1: 'SEO pro finanční poradce v Česku' },
    en: { name: 'SEO for financial consultants in Czechia', title: 'SEO for financial consultants in Czechia', description: 'SEO for financial consultants in Czechia', h1: 'SEO for financial consultants in Czechia' },
    ru: {
      name: 'SEO для финансовых консультантов в Чехии',
      title: 'SEO для финансового консультанта | Eranosian',
      description: 'SEO для финансового консультанта: как разделить услуги по страницам, добавить FAQ и подготовить сайт для поиска и ИИ.',
      h1: 'SEO и GEO/AEO для финансовых консультантов в Чехии: заявки из Google и ИИ',
    },
  },
  nicheRealty: {
    cs: {
      name: 'SEO pro realitní kanceláře v Praze',
      title: nicheTitleCs('SEO pro realitní kanceláře Praha', 'realty'),
      description: 'Dělám SEO a GEO/AEO pro realitní kanceláře v Praze: stránky nabídek a čtvrtí, indexace, Mapy.com. Bezplatný technický audit.',
      h1: 'SEO a GEO/AEO pro realitní kanceláře v Praze: poptávky z Googlu a AI',
    },
    en: { name: 'SEO for real estate agencies in Prague', title: 'SEO for real estate agencies in Prague', description: 'SEO for real estate agencies in Prague', h1: 'SEO for real estate agencies in Prague' },
    ru: {
      name: 'SEO для агентств недвижимости в Праге',
      title: 'SEO для агентств недвижимости в Праге | Eranosian',
      description: 'Делаю SEO и GEO/AEO для агентств недвижимости в Праге: страницы объектов и районов, индексация, Mapy.com. Бесплатный аудит.',
      h1: 'SEO и GEO/AEO для агентств недвижимости в Праге: заявки из Google и ИИ',
    },
  },
  nichePardubice: {
    cs: {
      name: 'SEO pro překladatelské agentury v Pardubicích',
      title: nicheTitleCs('SEO agentur překladů Pardubice', 'translation'),
      description: 'Dělám SEO a GEO/AEO pro překladatelské agentury v Pardubicích: jazykové páry, služby, Mapy.com. Bezplatný audit technických chyb.',
      h1: 'SEO a GEO/AEO pro překladatelské agentury v Pardubicích: poptávky z Googlu a AI',
    },
    en: { name: 'SEO for translation agencies in Pardubice', title: 'SEO for translation agencies in Pardubice', description: 'SEO for translation agencies in Pardubice', h1: 'SEO for translation agencies in Pardubice' },
    ru: {
      name: 'SEO для переводческих агентств в Пардубице',
      title: 'SEO для агентств переводов, Пардубице | Eranosian',
      description: 'Делаю SEO и GEO/AEO для переводческих агентств в Пардубице: сайт, языковые версии, карты, FAQ. Бесплатный технический аудит.',
      h1: 'SEO и GEO/AEO для переводческих агентств в Пардубице: заявки из Google и ИИ',
    },
  },
  nicheTranslation: {
    cs: {
      name: 'SEO pro překladatelské agentury v Praze',
      title: nicheTitleCs('SEO překladatelské agentury Praha', 'translation'),
      description: 'Dělám SEO a GEO/AEO pro překladatelské agentury v Praze: jazykové páry, služby, B2B stránky. Bezplatný audit technických chyb.',
      h1: 'SEO a GEO/AEO pro překladatelské agentury v Praze: poptávky z Googlu a AI',
    },
    en: {
      name: 'SEO for translation agencies in Prague',
      title: nicheTitleEn('Translation Agency SEO Prague', 'translation'),
      description: 'SEO and GEO/AEO for translation agencies in Prague: language pairs, services, B2B pages and a free audit of technical errors.',
      h1: 'SEO and GEO/AEO for translation agencies in Prague: enquiries from Google and AI',
    },
    ru: {
      name: 'SEO для переводческих агентств в Праге',
      title: 'SEO для бюро переводов в Праге | Eranosian',
      description: 'Делаю SEO и GEO/AEO для бюро переводов и агентств в Праге: страницы языковых пар, языковые версии, кейс. Бесплатный аудит.',
      h1: 'SEO и GEO/AEO для переводческих агентств в Праге: заявки из Google и ИИ',
    },
  },
  caseKb: {
    cs: {
      name: 'SEO pro překladatelskou agenturu',
      title: 'SEO překladatelské agentury: 4 měsíce | Eranosian',
      description: 'Jak jsem pomohl překladatelské agentuře získat prvního B2B klienta přes SEO: lokální stránky ve 3 městech a AI Overviews.',
      h1: 'SEO pro překladatelskou agenturu se třemi pobočkami',
    },
    en: { name: 'SEO for a translation agency', title: 'SEO Case Study: Translation Agency | Eranosian', description: 'How I helped a translation agency win its first B2B client through SEO: local pages in 3 cities and AI Overviews.', h1: 'SEO for a translation agency with three branches' },
    ru: {
      name: 'SEO для переводческого агентства',
      title: 'Кейс: SEO для переводческого агентства | Eranosian',
      description: 'Как переводческое агентство получило первого B2B-клиента через SEO: локальные страницы в 3 городах, контент, AI Overviews.',
      h1: 'SEO для переводческого агентства с тремя филиалами',
    },
  },
  reviews: {
    cs: {
      name: 'Recenze',
      title: 'Recenze klientů – zkušenosti se SEO spoluprací',
      description: 'Co o spolupráci říkají klienti: recenze a zkušenosti se SEO konzultacemi, tříměsíčním startem, celoročním SEO a lokálním SEO.',
      h1: 'Recenze klientů',
    },
    en: {
      name: 'Reviews',
      title: 'Client Reviews | Eranosian',
      description: 'What clients say: reviews of SEO consulting, the 3-month start, full-year SEO and local SEO work.',
      h1: 'Client reviews',
    },
    ru: {
      name: 'Отзывы',
      title: 'Отзывы клиентов – опыт SEO-сотрудничества',
      description: 'Что говорят клиенты: отзывы о SEO-консультациях, старте на 3 месяца, SEO на год и локальном SEO.',
      h1: 'Отзывы клиентов',
    },
  },
  blog: {
    cs: {
      name: 'Blog',
      title: 'SEO blog – návody a novinky ze světa SEO a GEO/AEO',
      description: 'Praktické články o SEO, GEO/AEO, lokálním SEO a vyhledávání v Google, Seznamu a AI. Návody, které můžete hned použít.',
      h1: 'Blog o SEO a GEO/AEO',
    },
    en: {
      name: 'Blog',
      title: 'SEO Blog – Guides and News on SEO and GEO/AEO',
      description: 'Practical articles on SEO, GEO/AEO, local SEO and search in Google, Seznam and AI assistants. Guides you can apply right away.',
      h1: 'Blog about SEO and GEO/AEO',
    },
    ru: {
      name: 'Статьи',
      title: 'SEO-блог – статьи о SEO и GEO/AEO',
      description: 'Практические статьи об SEO, GEO/AEO, локальном SEO и поиске в Google, Seznam и нейросетях. Советы, которые можно применить сразу.',
      h1: 'Блог об SEO и GEO/AEO',
    },
  },
  faq: {
    cs: {
      name: 'Časté dotazy',
      title: 'Časté dotazy o SEO a spolupráci | Eranosian',
      description: 'Odpovědi na časté otázky o SEO a GEO/AEO: kolik stojí Full SEO, Start a konzultace, co zahrnuje audit a jak probíhá spolupráce.',
      h1: 'Časté dotazy o SEO a GEO/AEO',
    },
    en: {
      name: 'FAQ',
      title: 'SEO FAQ: Prices, Process and Results | Eranosian',
      description: 'Answers about SEO prices, packages, the free audit, working together, timelines and GEO/AEO.',
      h1: 'Frequently asked questions about SEO and GEO/AEO',
    },
    ru: {
      name: 'Вопросы и ответы',
      title: 'Частые вопросы об SEO: цены, сроки | Eranosian',
      description: 'Ответы на частые вопросы об SEO и GEO/AEO: цены Full SEO, Старта и консультации, что входит в аудит, как строится работа.',
      h1: 'Частые вопросы об SEO и GEO/AEO',
    },
  },
  about: {
    cs: {
      name: 'O mně',
      title: 'Arsenii Eranosian, SEO a GEO/AEO specialista',
      description: 'Jsem Arsenii Eranosian, SEO a GEO/AEO specialista v Praze. Začínám od byznys modelu, ne od klíčových slov. Napište mi.',
      h1: 'Arsenii Eranosian: SEO a GEO/AEO specialista v Praze',
    },
    en: {
      name: 'About',
      title: 'About Arsenii Eranosian – SEO Specialist in Prague',
      description: 'Arsenii Eranosian, SEO specialist in Prague. Organic traffic up to +775% YoY in 3 years. SEO that turns search into revenue.',
      h1: 'Arsenii Eranosian, SEO specialist',
    },
    ru: {
      name: 'Обо мне',
      title: 'Обо мне – SEO-специалист Arsenii Eranosian',
      description: 'Arsenii Eranosian, SEO-специалист из Праги. За 3 года рост трафика до +775% за год. SEO как система, превращающая поиск в выручку.',
      h1: 'Arsenii Eranosian, SEO-специалист',
    },
  },
  contact: {
    cs: {
      name: 'Kontakt',
      title: 'Kontakt – poptávka SEO | Arsenii Eranosian',
      description: 'Napište mi poptávku SEO, konzultace nebo bezplatného auditu. Odpovím do 15 minut. Praha a celá ČR.',
      h1: 'Kontakt',
    },
    en: {
      name: 'Contact',
      title: 'Contact – Request SEO Services | Arsenii Eranosian',
      description: 'Send an enquiry about SEO, consulting or a free audit. I reply within 15 minutes. Prague, Czechia and remote.',
      h1: 'Contact',
    },
    ru: {
      name: 'Контакты',
      title: 'Контакты – заявка на SEO | Arsenii Eranosian',
      description: 'Оставьте заявку на SEO, консультацию или бесплатный аудит. Отвечу в течение 15 минут. Прага и удалённо.',
      h1: 'Контакты',
    },
  },
  privacy: {
    cs: {
      name: 'Ochrana osobních údajů',
      title: 'Zásady ochrany osobních údajů | Arsenii Eranosian',
      description: 'Jak zpracovávám osobní údaje z kontaktního formuláře a analytických cookies, na jakém právním základě a jaká máte práva.',
      h1: 'Zásady ochrany osobních údajů',
    },
    en: {
      name: 'Privacy policy',
      title: 'Privacy Policy | Eranosian',
      description: 'How I process personal data from the contact form and analytics cookies, on what legal basis, and what rights you have.',
      h1: 'Privacy policy',
    },
    ru: {
      name: 'Политика конфиденциальности',
      title: 'Политика конфиденциальности | Arsenii Eranosian',
      description: 'Как я обрабатываю персональные данные из формы заявки и аналитических cookie, на каком основании и какие у вас права.',
      h1: 'Политика конфиденциальности',
    },
  },
  thanksAudit: {
    en: {
      name: 'Free SEO Audit Requested',
      title: 'Free SEO Audit Requested | Eranosian',
      description: 'Your free SEO audit request has been received. You will get a short presentation by e-mail within 24 hours.',
      h1: 'Thank you, I have your request',
    },
  },
  thanks: {
    cs: {
      name: 'Děkuji',
      title: 'Děkuji za poptávku | Arsenii Eranosian',
      description: 'Vaše poptávka byla odeslána. Ozvu se vám během 15 minut.',
      h1: 'Děkuji, poptávka je odeslaná',
    },
    en: {
      name: 'Thank you',
      title: 'Thank You for Your Enquiry | Arsenii Eranosian',
      description: 'Your enquiry has been sent. I will get back to you within 15 minutes.',
      h1: 'Thank you, your enquiry has been sent',
    },
    ru: {
      name: 'Спасибо',
      title: 'Спасибо за заявку | Arsenii Eranosian',
      description: 'Ваша заявка отправлена. Я свяжусь с вами в течение 15 минут.',
      h1: 'Спасибо, заявка отправлена',
    },
  },
};

// Ukrainian: the entries of meta-uk.ts; a page without one falls back to the Russian entry (it is not built in Ukrainian, see UK_READY in routes.ts).
export const META = Object.fromEntries(
  (Object.keys(META_BASE) as PageKey[]).map((k) => [k, { ...META_BASE[k], uk: META_UK[k] ?? META_BASE[k].ru }]),
) as Record<PageKey, Record<Lang, PageMeta>>;
