import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import Logo from '../../components/common/Logo';
import CustomButton from '../../components/common/CustomButton';
import { useLanguage } from '../../context/LanguageContext';

type Props = {
  navigation: (screen: string) => void;
};

const translations = {
  kk: {
    description: 'Skin First дерматология орталығына қош келдіңіз. Теріңіздің саулығы мен күтімі біз үшін маңызды.',
    login: 'Кіру',
    signup: 'Тіркелу',
  },
  ru: {
    description: 'Добро пожаловать в дерматологический центр Skin First. Здоровье и уход за вашей кожей важны для нас.',
    login: 'Войти',
    signup: 'Регистрация',
  },
  en: {
    description: 'Welcome to Skin First Dermatology Center. Your skin health and care matter to us.',
    login: 'Log In',
    signup: 'Sign Up',
  },
};

export default function WelcomeScreen({ navigation }: Props) {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Logo />
      </View>

      <Text style={styles.description}>
        {t.description}
      </Text>

      <View style={styles.buttons}>
        <CustomButton
          title={t.login}
          onPress={() => navigation('login')}
        />

        <CustomButton
          title={t.signup}
          light
          onPress={() => navigation('signup')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  logo: {
    marginBottom: 70,
  },
  description: {
    fontSize: 11,
    color: '#777777',
    textAlign: 'center',
    marginBottom: 30,
  },
  buttons: {
    width: '85%',
  },
});
