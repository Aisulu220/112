import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import { useLanguage } from '../../context/LanguageContext';

const translations = {
  en: {
    welcome: 'Welcome',
    description: 'Login into your account',
    email: 'Email or Mobile Number',
    emailPlaceholder: 'example@example.com',
    password: 'Password',
    passwordPlaceholder: 'Enter password',
    forgot: 'Forgot Password?',
    login: 'Log In',
    noAccount: "Don't have an account?",
    signup: 'Sign Up',
    error: 'Error',
    fillFields: 'Please fill in all fields',
  },
  ru: {
    welcome: 'Добро пожаловать',
    description: 'Войдите в свой аккаунт',
    email: 'Email или номер телефона',
    emailPlaceholder: 'example@example.com',
    password: 'Пароль',
    passwordPlaceholder: 'Введите пароль',
    forgot: 'Забыли пароль?',
    login: 'Войти',
    noAccount: 'Нет аккаунта?',
    signup: 'Регистрация',
    error: 'Ошибка',
    fillFields: 'Пожалуйста, заполните все поля',
  },
  kk: {
    welcome: 'Қош келдіңіз!',
    description: 'Аккаунтыңызға кіріңіз',
    email: 'Email немесе телефон нөмірі',
    emailPlaceholder: 'example@example.com',
    password: 'Құпиясөз',
    passwordPlaceholder: 'Құпиясөзді енгізіңіз',
    forgot: 'Құпиясөзді ұмыттыңыз ба?',
    login: 'Кіру',
    noAccount: 'Аккаунтыңыз жоқ па?',
    signup: 'Тіркелу',
    error: 'Қате',
    fillFields: 'Барлық өрістерді толтырыңыз',
  },
};

type Props = {
  navigation: (screen: string) => void;
};

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { language } = useLanguage();
  const t = translations[language];

  const login = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert(t.error, t.fillFields);
      return;
    }

    navigation('hello');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity onPress={() => navigation('welcome')}>
          <Text style={styles.back}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.title}>{t.welcome}</Text>

        <Text style={styles.description}>
          {t.description}
        </Text>

        <View style={styles.form}>
          <CustomInput
            title={t.email}
            placeholder={t.emailPlaceholder}
            value={email}
            onChangeText={setEmail}
          />

          <CustomInput
            title={t.password}
            placeholder={t.passwordPlaceholder}
            secure
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity
            onPress={() => navigation('password')}
          >
            <Text style={styles.forgot}>{t.forgot}</Text>
          </TouchableOpacity>

          <CustomButton
            title={t.login}
            onPress={login}
          />

          <Text style={styles.bottom}>
            {t.noAccount}{' '}
            <Text
              style={styles.link}
              onPress={() => navigation('signup')}
            >
              {t.signup}
            </Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    padding: 25,
    paddingTop: 55,
  },
  back: {
    fontSize: 35,
    color: '#3561F6',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#3561F6',
    marginTop: 35,
  },
  description: {
    color: '#888888',
    fontSize: 13,
    marginTop: 10,
    marginBottom: 35,
  },
  form: {
    width: '100%',
  },
  forgot: {
    color: '#3561F6',
    textAlign: 'right',
    fontSize: 11,
    marginBottom: 15,
  },
  bottom: {
    textAlign: 'center',
    marginTop: 35,
    fontSize: 12,
    color: '#777777',
  },
  link: {
    color: '#3561F6',
    fontWeight: 'bold',
  },
});
