// Topic selector of the ru consultation page. The prices are those shown in this page's own price table (PRICES_CONSULTING), so the block always matches it.
import { fmtKc, PRICES_CONSULTING as PRICES } from './consulting-shared';

const hour = fmtKc(PRICES.questions);
const audit = fmtKc(PRICES.audit);

export const TOPICS_RU = {
  title: 'Не знаете, что обсудить на консультации?',
  intro: 'Выберите темы, и я покажу, что подготовить и какой формат консультации подойдёт.',
  noscript: 'Чтобы воспользоваться выбором тем, отключите блокировку скриптов или посмотрите обзор услуг ниже.',
  groupLabel: 'Темы консультации',
  prepareTitle: 'Что подготовить',
  restart: 'Начать заново',
  cta: 'Хочу консультацию',
  disclaimer: 'Ориентировочная рекомендация: точный формат выберем после знакомства с вашим сайтом.',
  topics: [
    { id: 'technical', label: 'Технические ошибки сайта', prepare: 'Подготовьте доступы к Google Search Console и GA4.' },
    { id: 'content', label: 'Контент и ключевые слова', prepare: 'Выпишите 3–5 ключевых слов, по которым хотите быть заметны.' },
    { id: 'redesign', label: 'Редизайн или миграция сайта', prepare: 'Опишите текущее состояние сайта и планируемые изменения.', redesign: true },
    { id: 'competition', label: 'Анализ конкурентов', prepare: 'Выпишите 3–5 прямых конкурентов (URL).' },
    { id: 'maps', label: 'Карты и локальное SEO', prepare: 'Проверьте, есть ли у вас профиль Google Business Profile и профиль на Firmy.cz.' },
    { id: 'international', label: 'Международное SEO и hreflang', prepare: 'Подготовьте список языковых версий сайта и целевых стран.' },
    { id: 'geo', label: 'GEO/AEO: видимость в ответах ИИ', prepare: 'Опишите, в каких ИИ-инструментах вы хотите быть заметны (ChatGPT, Gemini, Perplexity и др.).' },
  ],
  formats: {
    hour: {
      lead: `Для ваших тем достаточно консультации за ${hour}.`,
      title: `Консультация за ${hour}`,
      text: 'Часовая консультация онлайн или в Праге. В конце вы получите краткое письменное резюме.',
      prefill: `Интересует: Ответы на ваши вопросы (${hour}, 1 час).`,
    },
    audit: {
      lead: `Рекомендуется консультация с аудитом и планом за ${audit}.`,
      title: `Консультация с аудитом и планом за ${audit}`,
      text: 'Без ограничения по времени. Аудит сайта и план действий на 12 месяцев в течение 2 рабочих дней, затем совместный созвон.',
      prefill: `Интересует: Консультация + аудит сайта (${audit}, план на 12 месяцев).`,
    },
  },
};
