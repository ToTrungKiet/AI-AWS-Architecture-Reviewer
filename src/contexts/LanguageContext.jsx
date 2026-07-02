import { createContext, useState, useContext, useCallback } from 'react';
import locales from '../locales';

// eslint-disable-next-line react-refresh/only-export-components
export const LanguageContext = createContext();

/**
 * Safely retrieve a nested value from an object using a dot-path key.
 * Returns undefined if any segment is missing.
 */
const getNestedValue = (obj, path) =>
  path.split('.').reduce((current, key) => current?.[key], obj);

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('app_language');
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'vi')) {
      return savedLanguage;
    }
    return 'en';
  });

  const changeLanguage = useCallback((language) => {
    if (language === 'en' || language === 'vi') {
      setCurrentLanguage(language);
      localStorage.setItem('app_language', language);
    }
  }, []);

  /**
   * Helper function to get nested translation strings.
   * Priority: selected language → English fallback → last key segment (never raw dotted key).
   * Example: t('dashboard.welcomeTitle')
   */
  const t = (key) => {
    const translatedValue = getNestedValue(locales[currentLanguage], key);
    if (translatedValue) return translatedValue;

    const fallbackValue = getNestedValue(locales.en, key);
    if (fallbackValue) return fallbackValue;

    // Return only the last segment of the key so the UI is still readable
    return key.split('.').pop();
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => useContext(LanguageContext);
