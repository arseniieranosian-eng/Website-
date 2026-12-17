// Topic selector of the uk consultation page. The prices are those shown in this page's own price table (PRICES_CONSULTING), so the block always matches it.
import { fmtKc, PRICES_CONSULTING as PRICES } from './consulting-shared';

const hour = fmtKc(PRICES.questions);
const audit = fmtKc(PRICES.audit);

export const TOPICS_UK = {
  title: 'Не знаєте, що обговорити на консультації?',
  intro: 'Оберіть теми, і я покажу, що підготувати та який формат консультації підійде.',
  noscript: 'Щоб скористатися вибором тем, вимкніть блокування скриптів або перегляньте огляд послуг нижче.',
  groupLabel: 'Теми консультації',
  prepareTitle: 'Що підготувати',
  restart: 'Почати спочатку',
  cta: 'Хочу консультацію',
  disclaimer: 'Орієнтовна рекомендація: точний формат оберемо після знайомства з вашим сайтом.',
  topics: [
    { id: 'technical', label: 'Технічні помилки сайту', prepare: 'Підготуйте доступи до Google Search Console і GA4.' },
    { id: 'content', label: 'Контент і ключові слова', prepare: 'Випишіть 3–5 ключових слів, за якими хочете бути помітні.' },
    { id: 'redesign', label: 'Редизайн або міграція сайту', prepare: 'Опишіть поточний стан сайту та заплановані зміни.', redesign: true },
    { id: 'competition', label: 'Аналіз конкурентів', prepare: 'Випишіть 3–5 прямих конкурентів (URL).' },
    { id: 'maps', label: 'Мапи та локальне SEO', prepare: 'Перевірте, чи є у вас профіль Google Business Profile і профіль на Firmy.cz.' },
    { id: 'international', label: 'Міжнародне SEO та hreflang', prepare: 'Підготуйте список мовних версій сайту та цільових країн.' },
    { id: 'geo', label: 'GEO/AEO: видимість у відповідях ШІ', prepare: 'Опишіть, у яких ШІ-інструментах ви хочете бути помітні (ChatGPT, Gemini, Perplexity тощо).' },
  ],
  formats: {
    hour: {
      lead: `Для ваших тем достатньо консультації за ${hour}.`,
      title: `Консультація за ${hour}`,
      text: 'Годинна консультація онлайн або в Празі. Наприкінці ви отримаєте коротке письмове резюме.',
      prefill: `Цікавить: Відповіді на ваші запитання (${hour}, 1 година).`,
    },
    audit: {
      lead: `Рекомендується консультація з аудитом і планом за ${audit}.`,
      title: `Консультація з аудитом і планом за ${audit}`,
      text: 'Без обмеження за часом. Аудит сайту та план дій на 12 місяців протягом 2 робочих днів, потім спільний дзвінок.',
      prefill: `Цікавить: Консультація + аудит сайту (${audit}, план на 12 місяців).`,
    },
  },
};
