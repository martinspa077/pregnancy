import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { NativeModules, Platform } from 'react-native';

import { STRINGS, type StringKey } from '@/data/strings';
import type { Lang } from '@/data/types';
import { kvStore } from '@/lib/kvStore';

type Strings = Record<StringKey, string>;

type I18nContextValue = {
  lang: Lang;
  t: Strings;
  setLang: (l: Lang) => void;
};

const STORAGE_KEY = 'luna.lang.v1';

function detectDeviceLang(): Lang {
  try {
    const locale =
      Platform.OS === 'ios'
        ? NativeModules.SettingsManager?.settings?.AppleLocale ??
          NativeModules.SettingsManager?.settings?.AppleLanguages?.[0]
        : NativeModules.I18nManager?.localeIdentifier;
    if (typeof locale === 'string' && locale.toLowerCase().startsWith('es')) return 'es';
  } catch {
    // best effort only
  }
  return 'en';
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('es');

  useEffect(() => {
    kvStore.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw === 'es' || raw === 'en') {
          setLangState(raw);
        } else {
          setLangState(detectDeviceLang());
        }
      })
      .catch(() => setLangState(detectDeviceLang()));
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    kvStore.setItem(STORAGE_KEY, l).catch(() => {});
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({ lang, t: STRINGS[lang], setLang }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
