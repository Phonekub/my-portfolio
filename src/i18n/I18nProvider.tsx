import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import en from '../locales/en';
import th from '../locales/th';

type LocaleKey = 'en' | 'th';

const LOCALES: Record<LocaleKey, any> = {
  en,
  th,
};

type I18nContextType = {
  locale: LocaleKey;
  setLocale: (l: LocaleKey) => void;
  t: any;
};

const I18nContext = createContext<I18nContextType>({
  locale: 'en',
  setLocale: () => {},
  t: en,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<LocaleKey>('th');
  const t = LOCALES[locale];

  return <I18nContext.Provider value={{ locale, setLocale, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}

export default I18nProvider;
