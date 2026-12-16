// Service selector of the home pages, one dataset per language (same tree and result keys everywhere).
import { PICKER_CS } from './picker-cs';
import { PICKER_EN } from './picker-en';
import { PICKER_RU } from './picker-ru';
import { PICKER_UK } from './picker-uk';
import type { Lang } from '../i18n/routes';

export const PICKERS = { cs: PICKER_CS, en: PICKER_EN, ru: PICKER_RU, uk: PICKER_UK } as Record<Lang, typeof PICKER_CS>;
