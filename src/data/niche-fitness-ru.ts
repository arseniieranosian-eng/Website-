// Russian niche landing page /ru/seo-dlya-onlajn-fitnesa-i-wellness-praga/ "SEO и GEO/AEO для онлайн-фитнеса и wellness в Праге: записи из Google и ИИ" (brief of 25.10.2026, rules A–G; ru only, no hreflang until the
// Czech pair is published). Commercial intent only. Defaults taken (no answers to the brief's open questions): slug as in the brief, Firmy.cz is stated for the packages (the author closed it: Firmy.cz is in all packages; the
// RU service pages already say so; the Czech Start / Full SEO pages do NOT yet: that is the precondition of the Czech version, not of this page), no platforms / systems of the clients' sites named, nothing about VAT, no funnel
// articles yet. The observation of 20.10.2026 (14 sites of online fitness and wellness in Prague) is the author's data and is quoted verbatim; its numbers must not be changed without him. No case in the niche (the author's
// decision), no quote, no health / medical / diet claims ("wellness" always as studios and online services), no competitors / platforms / apps / brands, no guarantees, "агентство" never about the author, only "GEO/AEO".
// Prices come from the single sources of the service pages. Review every 90 days and at any price change (23.01.2027).
import { OBS_NOTE } from './niche-obs-note';
import SUMMARIES from './niche-summaries.json';
import { fmtKc, PRICES } from './consulting-shared';
import { START_PAYMENTS, START_PRICE } from './start-shared';
import { NICHE_PRICE, priceAnswerRu, priceFaqRu } from './niche-prices';

// Publication date of this address (the brief: 25.10.2026); do NOT bump it when the page is edited (dateModified comes from git and moves with price edits).
export const NICHE_FITNESS_RU_PUBLISHED = '2026-10-25';
export const FITNESS_CAPACITY_DATE_RU = '05.12.2026'; // 05.12.2026 (was 25.10.2026): the author confirms that "свободна" is still true
const [PAY1, PAY2] = START_PAYMENTS;
const Q = fmtKc(PRICES.questions);
const A = fmtKc(PRICES.audit);
const S = fmtKc(START_PRICE);
const F = fmtKc(NICHE_PRICE.fitness.monthly); // Full SEO of this niche (niche-prices.ts)

export const NICHE_FITNESS_RU = {
  lang: 'ru' as const,
  published: NICHE_FITNESS_RU_PUBLISHED,
  authorLabel: 'Автор',
  authorName: 'Арсений Ераносьян',
  updatedLabel: 'Обновлено',

  lead: SUMMARIES['/ru/seo-dlya-onlajn-fitnesa-i-wellness-praga/'], // summary block (brief of 31.10.2026): data/niche-summaries.json
  heroAudit: 'Хочу бесплатный технический аудит',
  heroConsulting: 'Договориться о консультации',

  helpTitle: 'С чем я помогаю онлайн-фитнесу и wellness в Праге?',
  helpAnswer: 'Привожу в порядок технический базис сайта, чтобы поисковики видели страницы программ, тарифов и расписания. Рекомендую структуру адресов, FAQ и заголовки в формате вопросов, помогаю спланировать блог и готовлю сайт к цитированию в ответах ИИ. Структура, FAQ и тексты входят в платные форматы.',
  helpLead: 'Что вы получаете:',
  help: [
    'техническая проверка сайта',
    'рекомендации по структуре адресов',
    'набор вопросов для FAQ и формат ответов',
    'заголовки в формате вопросов',
    'план блога',
    'подготовка к GEO/AEO: прямые ответы, таблицы, актуальность',
  ],
  helpLinksLead: 'Подробности:',
  helpLinks: [
    { page: 'start' as const, text: 'Старт на 3 месяца' },
    { page: 'consulting' as const, text: 'Консультации' },
    { page: 'geo' as const, text: 'SEO и GEO/AEO' },
  ],

  // brief of 05.12.2026: shortened (no problem → solution list, no criterion sentence, no consultation link). Old seeTitle: 'Что я вижу на сайтах онлайн-фитнеса и что с этим делаю?'
  // Old seeAnswer: '20.10.2026 я просмотрел 14 сайтов онлайн-фитнеса и wellness в Праге: у 5 нет FAQ вообще, а полноценного нет ни у одного; у 12 нет блога; у 13 адреса страниц не говорят, о чём страница; ни на одном заголовки не сформулированы как вопросы. Эти пункты не входят в бесплатный аудит, их разбор идёт в консультации и пакете Start.'
  // seeCriterion: 'Адрес не говорит, о чём страница, поэтому поисковик и ИИ хуже понимают её.' seeLead: 'Проблема и что я предлагаю:' + 4 items (FAQ / блог / адреса / заголовки → что предлагаю) + seeLink 'Разобрать мой сайт на консультации'.
  seeTitle: 'Что я нашёл на сайтах онлайн-фитнеса и wellness в Праге?',
  seeAnswer: '20.10.2026 я просмотрел 14 сайтов онлайн-фитнеса и wellness в Праге. У 12 из них нет блога, ни у одного нет заголовков-вопросов, а у 13 адреса страниц не описывают их содержание. Это моя наблюдательная выборка, а не исследование рынка, и она не объясняет, почему сайты занимают свои позиции.',
  seeNote: OBS_NOTE.ru,

  forTitle: 'Для кого это и для кого нет?',
  forAnswer: 'Услуга для онлайн-фитнес-проектов и wellness-студий в Праге: онлайн-студий, платформ с подпиской, онлайн-тренеров и студий с физическим залом, которые хотят, чтобы их находили в Google и в ответах ИИ. Не подходит тем, кто ждёт гарантированного числа записей или первого места в выдаче.',
  forLang: 'Говорю на чешском, английском, русском и украинском; могу работать с сайтами на польском и словацком.',

  auditTitle: 'Что входит в бесплатный аудит, а что нет?',
  auditAnswer: 'Бесплатный аудит технический: проверяю индексацию, дубли и другие технические ошибки сайта. Презентацию вы получаете в течение 24 часов, без созвона и обязательств. В аудит не входят ключевые слова, конкуренты, карты, видимость в ИИ, скорость и мобильная версия. Остальные области решают платные услуги, о них вы решаете после аудита.',
  audit: {
    head: ['Входит', 'Не входит'],
    rows: [
      ['индексация', 'ключевые слова'],
      ['дубли', 'конкуренты'],
      ['другие технические ошибки', 'карты и видимость в ИИ'],
      ['презентация в течение 24 часов, без созвона и обязательств', 'скорость и мобильная версия'],
    ],
  },
  auditNote: 'FAQ, адреса страниц, заголовки, блог, структура и тексты: это консультация или Start.',
  auditChecksLead: 'Что технически проверяется на сайте фитнес-проекта:',
  auditChecks: [
    'страницы программ, тарифов и расписания в индексе',
    'что видит поисковик в закрытом за входом контенте',
    'видеостраницы',
    'страницы записи и расписания (виджеты, iframe)',
    'параметрические адреса и дубли',
    'языковые версии (если есть)',
  ],
  // Example of the audit presentation (the pilates-studio video of the audit page, brief of 06.11.2026): no studio name, the video is the same file as on /ru/audit-sajta-besplatno/.
  exTitle: 'Как выглядит презентация аудита?',
  exAnswer: 'Это короткая запись презентации бесплатного аудита для сайта студии пилатеса: итог краулинга, главный вывод о структуре сайта, технические предупреждения и план действий. Презентация на русском языке, студия не названа. Это пример формата и порядка изложения, а не вывод о вашем сайте.',
  auditLead: 'Подробнее об аудите:',
  auditLink: 'Бесплатный аудит',

  mapsTitle: 'А что с профилями студии на картах?',
  mapsAnswer: 'Профили студии на Google Картах, Mapy.com и Firmy.cz входят в пакеты Start и Full SEO без ограничения числа профилей. Есть и отдельная услуга по картам. В бесплатный аудит карты не входят. Подробности и условия на странице услуги. Решить, нужна ли эта услуга, можно после аудита.',
  mapsLead: 'Услуга описана на странице',
  mapsLink: 'SEO для Mapy',

  coopTitle: 'Как начать и сколько стоит?',
  coopAnswer: priceAnswerRu('fitness'), // the capacity sentence lives in the FAQ
  coopLinks: [
    { page: 'consulting' as const, text: 'Консультации' },
    { page: 'start' as const, text: 'Старт на 3 месяца' },
    { page: 'fullSeo' as const, text: 'Full SEO на год' },
  ],

  faqTitle: 'Частые вопросы',
  faq: [
    priceFaqRu('fitness', 'онлайн-фитнес-проекта'),
    { q: 'Что я получу после бесплатного аудита?', a: 'После аудита вы получаете презентацию технических ошибок сайта в течение 24 часов, без созвона и обязательств. Что делать дальше, решаете вы: консультация, пакет Start или Full SEO. FAQ, адреса страниц, заголовки и блог аудит не разбирает, это платные форматы. Также в аудит не входят ключевые слова, конкуренты, карты и видимость в ИИ.' },
    { q: 'Чем Start отличается от Full SEO?', a: `Start длится три месяца и стоит ${S}: ${fmtKc(PAY1)} в начале и ${fmtKc(PAY2)} по договорённости. Full SEO это работа на 12 месяцев от ${F} в месяц, точная цена зависит от объёма и ниши. В оба формата входят профили на картах. Выбрать формат поможет бесплатный аудит.` },
    { q: 'Что вы делаете с FAQ, заголовками и URL на сайте?', a: 'Рекомендую набор вопросов и формат ответов для FAQ, формулировки заголовков в виде вопросов и понятную структуру адресов страниц с переадресациями при смене. Это помогает посетителям и ИИ находить ответ. Это работа консультации и пакета Start, бесплатный технический аудит её не включает. Объём внедрения обсуждаем на консультации.' },
    { q: 'Можно ли начать только с консультации?', a: `Да. Часовая консультация за ${Q} это ответы на ваши вопросы и короткое письменное резюме. Консультация за ${A} включает аудит сайта и план на 12 месяцев: презентация готова за 2 рабочих дня после получения сайта, затем созвон. Start или Full SEO можно заказать позже.` },
    { q: 'Со сколькими компаниями из одной ниши вы работаете?', a: `Я работаю одновременно не более чем с тремя компаниями из одной ниши. Это предел моей загрузки, а не эксклюзивность. На ${FITNESS_CAPACITY_DATE_RU} ниша онлайн-фитнеса и wellness свободна. Если это изменится, я обновлю данные на странице, чтобы они были актуальными и одинаковыми во всех языковых версиях.` },
  ],

  endTitle: 'Следующий шаг',
  endText: 'Хотите узнать, есть ли на вашем сайте технические ошибки, которые мешают индексации страниц программ, тарифов и записи? Начните с бесплатного технического аудита.',
  endCta: 'Хочу бесплатный технический аудит',
  endConsulting: 'Договориться о консультации',
  statusLine: `На ${FITNESS_CAPACITY_DATE_RU} ниша онлайн-фитнеса и wellness свободна.`,

  schema: {
    serviceName: 'SEO и GEO/AEO для онлайн-фитнеса и wellness',
    serviceType: 'SEO и GEO/AEO',
    areaServed: 'Praha',
    description: 'SEO и GEO/AEO для онлайн-фитнеса и wellness в Праге: технический базис сайта, FAQ, адреса страниц, заголовки в формате вопросов, блог и подготовка к цитированию в ответах ИИ.',
  },
};
