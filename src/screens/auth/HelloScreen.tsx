import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';

import { useLanguage } from '../../context/LanguageContext';

type Props = {
  navigation: (screen: string) => void;
};

const translations = {
  kk: {
    check: 'Тексеру',
    working: 'Батырма жұмыс істеп тұр!',
    ok: 'Жақсы',
    title: 'Сәлем!',
    subtitle: 'Қош келдіңіз',
    description: 'Сіз қосымшаға сәтті кірдіңіз.',
    continue: 'Жалғастыру',
  },
  ru: {
    check: 'Проверка',
    working: 'Кнопка работает!',
    ok: 'Хорошо',
    title: 'Привет!',
    subtitle: 'Добро пожаловать',
    description: 'Вы успешно вошли в приложение.',
    continue: 'Продолжить',
  },
  en: {
    check: 'Check',
    working: 'The button is working!',
    ok: 'OK',
    title: 'Hello!',
    subtitle: 'Welcome',
    description: 'You have successfully opened the application.',
    continue: 'Continue',
  },
};

export default function HelloScreen({ navigation }: Props) {
  const { language } = useLanguage();
  const t = translations[language];

  const handleContinue = () => {
    Alert.alert(
      t.check,
      t.working,
      [
        {
          text: t.ok,
          onPress: () => navigation('home'),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.back} onPress={() => navigation('login')}>
        ‹
      </Text>

      <Text style={styles.title}>{t.title}</Text>

      <Text style={styles.subtitle}>{t.subtitle}</Text>

      <Text style={styles.description}>
        {t.description}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={handleContinue}
      >
        <Text style={styles.buttonText}>{t.continue}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 25,
    paddingTop: 60,
  },
  back: {
    color: '#3561F6',
    fontSize: 35,
  },
  title: {
    color: '#3561F6',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 40,
  },
  subtitle: {
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 30,
  },
  description: {
    fontSize: 13,
    color: '#888888',
    marginTop: 15,
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#3561F6',
    padding: 16,
    borderRadius: 30,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
