import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { translations } from './translations';
import type { Lang, TranslationKey } from './translations';
import { captureTextSnapshot, finishActiveMorph, morphTextNodes } from './textMorph';
import type { TextSnapshot } from './textMorph';

const STORAGE_KEY = 'ija-lang';

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  try {
    return localStorage.getItem(STORAGE_KEY) === 'ko' ? 'ko' : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);
  const pendingSnapshot = useRef<TextSnapshot[] | null>(null);

  const setLang = (next: Lang) => {
    if (next === lang) return;
    finishActiveMorph();
    pendingSnapshot.current = captureTextSnapshot();
    setLangState(next);
  };

  useLayoutEffect(() => {
    const snapshot = pendingSnapshot.current;
    if (!snapshot) return;
    pendingSnapshot.current = null;
    morphTextNodes(snapshot);
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
    document.documentElement.lang = lang;
    document.title = translations[lang]['meta.title'];
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute('content', translations[lang]['meta.description']);
    }
  }, [lang]);

  useEffect(() => () => finishActiveMorph(), []);

  const t = (key: TranslationKey) => translations[lang][key];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
