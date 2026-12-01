import type { LocaleCode } from '../../utils/i18n';
import type { FactText } from '../factPool/types';
import { factTextFr } from './fr';
import { factTextEs } from './es';
import { factTextDe } from './de';
import { factTextPtBR } from './ptBR';
import { factTextZh } from './zh';

// English lives with the facts themselves in ../factPool. Every other locale
// carries the same ids here, and src/data/__tests__/factText.test.ts fails if
// one is missing.
export const FACT_TEXT: Record<Exclude<LocaleCode, 'en'>, Record<string, FactText>> = {
  fr: factTextFr,
  es: factTextEs,
  de: factTextDe,
  'pt-BR': factTextPtBR,
  zh: factTextZh,
};
