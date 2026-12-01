import { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../i18n/translations';

const LANG_STORAGE_KEY = 'tourism_expert_lang_v1';
const CURRENCY_STORAGE_KEY = 'tourism_expert_currency_v1';
export const EUR_RATE = 49.17;

const LanguageContext = createContext(null);

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage має використовуватися всередині LanguageProvider');
  return ctx;
}

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'en' ? 'en' : 'uk';
  });

  const [currency, setCurrency] = useState(() => {
    const saved = localStorage.getItem(CURRENCY_STORAGE_KEY);
    return saved === 'EUR' ? 'EUR' : 'UAH';
  });

  useEffect(() => {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
  }, [currency]);

  const switchLanguage = (newLang) => {
    if (newLang === 'uk' || newLang === 'en') {
      setLang(newLang);
    }
  };

  const switchCurrency = (newCurrency) => {
    if (newCurrency === 'UAH' || newCurrency === 'EUR') {
      setCurrency(newCurrency);
    }
  };

  const toDisplayAmount = (uahAmount) => {
    const val = Number(uahAmount) || 0;
    return currency === 'EUR' ? Math.round(val / EUR_RATE) : Math.round(val);
  };

  const toBaseUah = (displayAmount) => {
    const val = Number(displayAmount) || 0;
    return currency === 'EUR' ? Math.round(val * EUR_RATE) : Math.round(val);
  };

  const formatPrice = (uahAmount, showSecondary = false) => {
    const uahVal = Math.round(Number(uahAmount) || 0);
    const eurVal = Math.round(uahVal / EUR_RATE);
    const uahUnit = lang === 'en' ? 'UAH' : 'грн';

    const uahStr = `${uahVal.toLocaleString('uk-UA')} ${uahUnit}`;
    const eurStr = `€${eurVal.toLocaleString('uk-UA')}`;

    if (currency === 'EUR') {
      return showSecondary ? `${eurStr} (${uahStr})` : eurStr;
    }
    return showSecondary ? `${uahStr} (≈ ${eurStr})` : uahStr;
  };

  const t = translations[lang];

  return (
    <LanguageContext.Provider
      value={{
        lang,
        switchLanguage,
        t,
        currency,
        switchCurrency,
        eurRate: EUR_RATE,
        formatPrice,
        toDisplayAmount,
        toBaseUah
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}