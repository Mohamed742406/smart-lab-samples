import { useState, useCallback, useEffect } from 'react';
import type { Language, Translations } from '@/i18n/translations';
import { getTranslation } from '@/i18n/translations';

export const useLanguage = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [isRTL, setIsRTL] = useState(false);

  useEffect(() => {
    setIsRTL(language === 'ar');
    // Update document direction
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  const setLang = useCallback((lang: Language) => {
    setLanguage(lang);
  }, []);

  const t = useCallback(
    (key: keyof Translations): string => {
      return getTranslation(language, key);
    },
    [language]
  );

  return {
    language,
    isRTL,
    toggleLanguage,
    setLang,
    t,
  };
};

export default useLanguage;
