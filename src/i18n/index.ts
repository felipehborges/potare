import { getLocales } from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import type { LanguageMode } from '../features/settings/settingsStore';
import en from './locales/en';
import es from './locales/es';
import fr from './locales/fr';
import pt from './locales/pt';

export const SUPPORTED_LANGUAGES = ['pt', 'en', 'fr', 'es'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

const FALLBACK: SupportedLanguage = 'en';

const resources = {
  pt: { translation: pt },
  en: { translation: en },
  fr: { translation: fr },
  es: { translation: es },
};

/** Idioma do sistema operacional, restrito ao que suportamos. */
export function deviceLanguage(): SupportedLanguage {
  const code = getLocales()[0]?.languageCode ?? FALLBACK;
  return (SUPPORTED_LANGUAGES as readonly string[]).includes(code)
    ? (code as SupportedLanguage)
    : FALLBACK;
}

/** Converte a preferência do usuário em um idioma concreto. */
export function resolveLanguage(mode: LanguageMode): SupportedLanguage {
  return mode === 'system' ? deviceLanguage() : mode;
}

/** Inicializa o i18next uma única vez. */
export function initI18n(mode: LanguageMode): typeof i18n {
  if (!i18n.isInitialized) {
    i18n.use(initReactI18next).init({
      resources,
      lng: resolveLanguage(mode),
      fallbackLng: FALLBACK,
      interpolation: { escapeValue: false },
    });
  }
  return i18n;
}

/** Troca o idioma em runtime (usado quando o usuário muda nas configurações). */
export function applyLanguage(mode: LanguageMode): void {
  const lng = resolveLanguage(mode);
  if (i18n.language !== lng) {
    void i18n.changeLanguage(lng);
  }
}

export default i18n;
