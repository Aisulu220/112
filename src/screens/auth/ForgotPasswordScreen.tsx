import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';

const translations = {
  en: {
    title: 'Forgot Password?',
    description: 'Enter your email address. We will help you reset your password.',
    email: 'Email Address',
    placeholder: 'example@email.com',
    reset: 'Reset Password',
    login: 'Back to Login',
    invalidTitle: 'Invalid email',
    invalidMessage: 'Please enter a valid email address.',
    receivedTitle: 'Request received',
    receivedMessage: 'Password reset requires a connected email service. This feature is not connected yet.',
    back: 'Go back',
  },
  ru: {
    title: 'Забыли пароль?',
    description: 'Введите свой адрес электронной почты. Мы поможем вам восстановить пароль.',
    email: 'Электронная почта',
    placeholder: 'example@email.com',
    reset: 'Сбросить пароль',
    login: 'Вернуться ко входу',
    invalidTitle: 'Неверный email',
    invalidMessage: 'Пожалуйста, введите правильный адрес электронной почты.',
    receivedTitle: 'Запрос принят',
    receivedMessage: 'Для восстановления пароля необходимо подключить почтовый сервис. Эта функция пока не подключена.',
    back: 'Назад',
  },
  kk: {
    title: 'Құпиясөзді ұмыттыңыз ба?',
    description: 'Электрондық пошта мекенжайыңызды енгізіңіз. Біз құпиясөзді қалпына келтіруге көмектесеміз.',
    email: 'Электрондық пошта',
    placeholder: 'example@email.com',
    reset: 'Құпиясөзді қалпына келтіру',
    login: 'Кіру бетіне оралу',
    invalidTitle: 'Email қате',
    invalidMessage: 'Дұрыс электрондық пошта мекенжайын енгізіңіз.',
    receivedTitle: 'Сұраныс қабылданды',
    receivedMessage: 'Құпиясөзді қалпына келтіру үшін пошта қызметін қосу қажет. Бұл функция әзірге қосылмаған.',
    back: 'Артқа',
  },
};

export default function ForgotPasswordScreen({ navigation }: any) {
  const [email, setEmail] = useState('');

  const { language } = useLanguage();
  const t =
    translations[language as keyof typeof translations] ??
    translations.en;

  const handleReset = () => {
    const trimmedEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(trimmedEmail)) {
      Alert.alert(t.invalidTitle, t.invalidMessage);
      return;
    }

    Alert.alert(t.receivedTitle, t.receivedMessage);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <TouchableOpacity
            style={styles.back}
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
            accessibilityLabel={t.back}
          >
            <Ionicons name="arrow-back" size={24} color="#263B70" />
          </TouchableOpacity>

          <View style={styles.content}>
            <View style={styles.iconBox}>
              <Ionicons
                name="lock-closed-outline"
                size={42}
                color="#365FF5"
              />
            </View>

            <Text style={styles.title}>{t.title}</Text>

            <Text style={styles.description}>
              {t.description}
            </Text>

            <Text style={styles.label}>{t.email}</Text>

            <TextInput
              style={styles.input}
              placeholder={t.placeholder}
              placeholderTextColor="#9AA7C2"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              returnKeyType="done"
              onSubmitEditing={handleReset}
              accessibilityLabel={t.email}
            />

            <TouchableOpacity
              style={styles.button}
              onPress={handleReset}
              accessibilityRole="button"
            >
              <Text style={styles.buttonText}>{t.reset}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigation.goBack()}
              accessibilityRole="button"
            >
              <Text style={styles.login}>{t.login}</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F8FF',
  },
  keyboard: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  back: {
    margin: 22,
    alignSelf: 'flex-start',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 30,
  },
  iconBox: {
    width: 90,
    height: 90,
    borderRadius: 28,
    backgroundColor: '#E5EBFF',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 28,
  },
  title: {
    fontSize: 27,
    fontWeight: '800',
    color: '#263B70',
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#8491AD',
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 35,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#34446D',
    marginBottom: 10,
  },
  input: {
    height: 55,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E1E7F5',
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#263B70',
  },
  button: {
    height: 55,
    backgroundColor: '#365FF5',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  login: {
    color: '#365FF5',
    textAlign: 'center',
    fontWeight: '700',
    marginTop: 25,
  },
});
