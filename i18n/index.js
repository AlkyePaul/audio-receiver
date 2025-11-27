// i18n/index.js
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useMemo,
} from "react";
import * as Localization from "expo-localization";
import { I18n } from "i18n-js"; // ⬅️ named import, not default
import AsyncStorage from "@react-native-async-storage/async-storage";
import { translations } from "./translations";

const STORAGE_KEY = "app.language";
const DEFAULT_LOCALE = "it";

// Create an I18n instance
const i18n = new I18n(translations);
i18n.enableFallback = true; // or: i18n.fallbacks = true;
i18n.defaultLocale = DEFAULT_LOCALE;

function detectDeviceLanguage() {
  try {
    const locales = Localization.getLocales();
    const languageCode = locales?.[0]?.languageCode || DEFAULT_LOCALE;
    return translations[languageCode] ? languageCode : DEFAULT_LOCALE;
  } catch {
    return DEFAULT_LOCALE;
  }
}

// ---- Context ----
const I18nContext = createContext({
  locale: DEFAULT_LOCALE,
  t: (key, options) => key,
  setLocale: () => {},
  ready: false,
});

export function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(DEFAULT_LOCALE);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const init = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        const initial = saved || detectDeviceLanguage();

        i18n.locale = initial;
        setLocaleState(initial);
      } catch (e) {
        console.warn("Error initializing i18n", e);
        i18n.locale = DEFAULT_LOCALE;
        setLocaleState(DEFAULT_LOCALE);
      } finally {
        setReady(true);
      }
    };

    init();
  }, []);

  const setLocale = async (newLocale) => {
    i18n.locale = newLocale;
    setLocaleState(newLocale);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, newLocale);
    } catch (e) {
      console.warn("Error saving language", e);
    }
  };

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      ready,
      t: (key, options) => i18n.t(key, options),
    }),
    [locale, ready]
  );

  if (!ready) {
    // Puoi mettere un mini loader qui se vuoi
    return null;
  }

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
