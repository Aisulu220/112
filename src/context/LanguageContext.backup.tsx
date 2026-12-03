
import React, { createContext, useContext, useState } from 'react';

type Language = 'en' | 'ru';

const translations = {
  en: {
    settings: 'Settings',
    notifications: 'Notification Settings',
    password: 'Password Manager',
    deleteAccount: 'Delete Account',
    language: 'Language',
    english: 'English',
    russian: 'Russian',
  },
  ru: {
    settings: 'Настройки',
    notifications: 'Настройки уведомлений',
    password: 'Управление паролем',
    deleteAccount: 'Удалить аккаунт',
    language: 'Язык',
    english: 'Английский',
    russian: 'Русский',
  },
};

type ContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: keyof typeof translations.en) => string;
};

const LanguageContext = createContext<ContextType | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: keyof typeof translations.en) => translations[language][key];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('LanguageProvider is missing');
  return context;
}
