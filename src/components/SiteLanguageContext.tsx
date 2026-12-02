'use client';

import React, { createContext, useContext, useSyncExternalStore } from 'react';

export type SiteLocale = 'de' | 'en';

interface SiteLanguageContextValue {
  locale: SiteLocale;
  setLocale: (next: SiteLocale) => void;
  toggleLocale: () => void;
}

const STORAGE_KEY = 'deutschpruefung_locale';
const LOCALE_CHANGE_EVENT = 'deutschpruefung-locale-change';

const SiteLanguageContext = createContext<SiteLanguageContextValue>({
  locale: 'de',
  setLocale: () => {},
  toggleLocale: () => {},
});

function subscribeLocale(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(LOCALE_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(LOCALE_CHANGE_EVENT, callback);
  };
}

function getLocaleSnapshot(): SiteLocale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'de') {
      return saved;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return 'de';
}

function getServerLocaleSnapshot(): SiteLocale {
  return 'de';
}

export function SiteLanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot
  );

  const setLocale = (next: SiteLocale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access restrictions
    }
    window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
  };

  const toggleLocale = () => {
    setLocale(locale === 'de' ? 'en' : 'de');
  };

  return (
    <SiteLanguageContext.Provider value={{ locale, setLocale, toggleLocale }}>
      {children}
    </SiteLanguageContext.Provider>
  );
}

export function useSiteLocale() {
  return useContext(SiteLanguageContext);
}
