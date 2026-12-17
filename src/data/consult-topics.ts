// Topic selector of the consultation pages, one dataset per language (same topics, same rule, same two formats).
import { TOPICS_CS } from './consult-topics-cs';
import { TOPICS_EN } from './consult-topics-en';
import { TOPICS_RU } from './consult-topics-ru';
import { TOPICS_UK } from './consult-topics-uk';
import type { Lang } from '../i18n/routes';

export const TOPICS = { cs: TOPICS_CS, en: TOPICS_EN, ru: TOPICS_RU, uk: TOPICS_UK } as Record<Lang, typeof TOPICS_CS>;
