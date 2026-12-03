
import React, { createContext, useContext, useState } from 'react';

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

type Language = 'en' | 'ru';
type TranslationKey = keyof typeof translations.en;

type LanguageContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: TranslationKey) => translations[language][key];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('LanguageProvider is missing');
  }

  return context;
}
