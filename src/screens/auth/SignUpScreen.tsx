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
    title: 'New Account',
    name: 'Full name',
    namePlaceholder: 'Your full name',
    email: 'Email',
    emailPlaceholder: 'example@example.com',
    phone: 'Mobile Number',
    phonePlaceholder: '+7 700 000 00 00',
    password: 'Password',
    passwordPlaceholder: 'Enter password',
    signup: 'Sign Up',
    haveAccount: 'Already have an account?',
    login: 'Log In',
    error: 'Error',
    fillFields: 'Please fill in all fields.',
    invalidEmail: 'Please enter a valid email address.',
    invalidPhone: 'Please enter a valid phone number.',
    shortPassword: 'Password must contain at least 8 characters.',
  },
  ru: {
    title: 'Новый аккаунт',
    name: 'Полное имя',
    namePlaceholder: 'Введите ваше имя',
    email: 'Электронная почта',
    emailPlaceholder: 'example@example.com',
    phone: 'Номер телефона',
    phonePlaceholder: '+7 700 000 00 00',
    password: 'Пароль',
    passwordPlaceholder: 'Введите пароль',
    signup: 'Зарегистрироваться',
    haveAccount: 'Уже есть аккаунт?',
    login: 'Войти',
    error: 'Ошибка',
    fillFields: 'Пожалуйста, заполните все поля.',
    invalidEmail: 'Введите правильный адрес электронной почты.',
    invalidPhone: 'Введите правильный номер телефона.',
    shortPassword: 'Пароль должен содержать не менее 8 символов.',
  },
  kk: {
    title: 'Жаңа аккаунт',
    name: 'Толық аты-жөні',
    namePlaceholder: 'Аты-жөніңізді енгізіңіз',
    email: 'Электрондық пошта',
    emailPlaceholder: 'example@example.com',
    phone: 'Телефон нөмірі',
    phonePlaceholder: '+7 700 000 00 00',
    password: 'Құпиясөз',
    passwordPlaceholder: 'Құпиясөзді енгізіңіз',
    signup: 'Тіркелу',
    haveAccount: 'Аккаунтыңыз бар ма?',
    login: 'Кіру',
    error: 'Қате',
    fillFields: 'Барлық өрістерді толтырыңыз.',
    invalidEmail: 'Дұрыс электрондық пошта мекенжайын енгізіңіз.',
    invalidPhone: 'Дұрыс телефон нөмірін енгізіңіз.',
    shortPassword: 'Құпиясөз кемінде 8 таңбадан тұруы керек.',
  },
};

type Props = {
  navigation: (screen: string) => void;
};

export default function SignUpScreen({ navigation }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const { language } = useLanguage();
  const t =
    translations[language as keyof typeof translations] ??
    translations.en;

  const signup = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (
      !trimmedName ||
      !trimmedEmail ||
      !trimmedPhone ||
      !password.trim()
    ) {
      Alert.alert(t.error, t.fillFields);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(trimmedEmail)) {
      Alert.alert(t.error, t.invalidEmail);
      return;
    }

    const phoneDigits = trimmedPhone.replace(/\D/g, '');

    if (phoneDigits.length < 7) {
      Alert.alert(t.error, t.invalidPhone);
      return;
    }

    if (password.length < 8) {
      Alert.alert(t.error, t.shortPassword);
      return;
    }

    navigation('password');
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboard}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity
          onPress={() => navigation('welcome')}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Text style={styles.back}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.title}>{t.title}</Text>

        <View style={styles.form}>
          <CustomInput
            title={t.name}
            placeholder={t.namePlaceholder}
            value={name}
            onChangeText={setName}
          />

          <CustomInput
            title={t.email}
            placeholder={t.emailPlaceholder}
            value={email}
            onChangeText={setEmail}
          />

          <CustomInput
            title={t.phone}
            placeholder={t.phonePlaceholder}
            value={phone}
            onChangeText={setPhone}
          />

          <CustomInput
            title={t.password}
            placeholder={t.passwordPlaceholder}
            secure
            value={password}
            onChangeText={setPassword}
          />

          <CustomButton
            title={t.signup}
            onPress={signup}
          />

          <Text style={styles.bottom}>
            {t.haveAccount}{' '}
            <Text
              style={styles.link}
              onPress={() => navigation('login')}
            >
              {t.login}
            </Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboard: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    padding: 25,
    paddingTop: 55,
  },
  back: {
    color: '#3561F6',
    fontSize: 35,
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 30,
    color: '#3561F6',
  },
  form: {
    width: '100%',
  },
  bottom: {
    textAlign: 'center',
    marginTop: 25,
    fontSize: 12,
    color: '#777777',
  },
  link: {
    color: '#3561F6',
    fontWeight: 'bold',
  },
});
