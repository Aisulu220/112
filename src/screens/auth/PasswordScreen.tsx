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
    title: 'Set Password',
    description: 'Please enter and confirm your new password.',
    password: 'Password',
    passwordPlaceholder: 'Enter password',
    confirm: 'Confirm Password',
    confirmPlaceholder: 'Confirm password',
    create: 'Create New Password',
    error: 'Error',
    success: 'Success',
    fillFields: 'Fill in all fields.',
    mismatch: 'Passwords do not match.',
    shortPassword: 'Password must contain at least 8 characters.',
    created: 'Password passed validation successfully. You can now log in.',
    back: 'Go back',
  },
  ru: {
    title: 'Создать пароль',
    description: 'Введите и подтвердите новый пароль.',
    password: 'Пароль',
    passwordPlaceholder: 'Введите пароль',
    confirm: 'Подтвердите пароль',
    confirmPlaceholder: 'Повторите пароль',
    create: 'Создать новый пароль',
    error: 'Ошибка',
    success: 'Успешно',
    fillFields: 'Заполните все поля.',
    mismatch: 'Пароли не совпадают.',
    shortPassword: 'Пароль должен содержать не менее 8 символов.',
    created: 'Пароль успешно прошёл проверку. Теперь вы можете войти.',
    back: 'Назад',
  },
  kk: {
    title: 'Құпиясөз орнату',
    description: 'Жаңа құпиясөзді енгізіп, растаңыз.',
    password: 'Құпиясөз',
    passwordPlaceholder: 'Құпиясөзді енгізіңіз',
    confirm: 'Құпиясөзді растау',
    confirmPlaceholder: 'Құпиясөзді қайталаңыз',
    create: 'Жаңа құпиясөз жасау',
    error: 'Қате',
    success: 'Сәтті',
    fillFields: 'Барлық өрістерді толтырыңыз.',
    mismatch: 'Құпиясөздер сәйкес келмейді.',
    shortPassword: 'Құпиясөз кемінде 8 таңбадан тұруы керек.',
    created: 'Құпиясөз тексеруден өтті. Енді жүйеге кіре аласыз.',
    back: 'Артқа',
  },
};

type Props = {
  navigation: (screen: string) => void;
};

export default function PasswordScreen({ navigation }: Props) {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const { language } = useLanguage();
  const t =
    translations[language as keyof typeof translations] ??
    translations.en;

  const createPassword = () => {
    if (!password.trim() || !confirm.trim()) {
      Alert.alert(t.error, t.fillFields);
      return;
    }

    if (password.length < 8) {
      Alert.alert(t.error, t.shortPassword);
      return;
    }

    if (password !== confirm) {
      Alert.alert(t.error, t.mismatch);
      return;
    }

    Alert.alert(t.success, t.created, [
      {
        text: 'OK',
        onPress: () => navigation('login'),
      },
    ]);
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
          onPress={() => navigation('signup')}
          accessibilityRole="button"
          accessibilityLabel={t.back}
        >
          <Text style={styles.back}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.title}>{t.title}</Text>

        <Text style={styles.description}>
          {t.description}
        </Text>

        <CustomInput
          title={t.password}
          placeholder={t.passwordPlaceholder}
          secure
          value={password}
          onChangeText={setPassword}
        />

        <CustomInput
          title={t.confirm}
          placeholder={t.confirmPlaceholder}
          secure
          value={confirm}
          onChangeText={setConfirm}
        />

        <CustomButton
          title={t.create}
          onPress={createPassword}
        />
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
    fontSize: 35,
    color: '#3561F6',
  },
  title: {
    color: '#3561F6',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 40,
    marginBottom: 15,
  },
  description: {
    fontSize: 12,
    color: '#888888',
    marginBottom: 30,
  },
});
