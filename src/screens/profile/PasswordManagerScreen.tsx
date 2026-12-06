import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProfileHeader from '../../components/profile/ProfileHeader';
import { profileStyles as styles } from '../../styles/profileStyles';
import { useLanguage } from '../../context/LanguageContext';

const translations = {
  en: {
    title: 'Password Manager',
    current: 'Current Password',
    newPassword: 'New Password',
    confirm: 'Confirm New Password',
    placeholder: 'Enter password',
    forgot: 'Forgot Password?',
    change: 'Change Password',
    error: 'Error',
    success: 'Success',
    complete: 'Please complete all fields.',
    minLength: 'New password must be at least 8 characters.',
    mismatch: 'Passwords do not match.',
    same: 'New password must be different from the current password.',
    demo: 'Password change request completed in demo mode. No actual password was changed.',
  },
  ru: {
    title: 'Менеджер паролей',
    current: 'Текущий пароль',
    newPassword: 'Новый пароль',
    confirm: 'Подтвердите новый пароль',
    placeholder: 'Введите пароль',
    forgot: 'Забыли пароль?',
    change: 'Изменить пароль',
    error: 'Ошибка',
    success: 'Успешно',
    complete: 'Пожалуйста, заполните все поля.',
    minLength: 'Новый пароль должен содержать не менее 8 символов.',
    mismatch: 'Пароли не совпадают.',
    same: 'Новый пароль должен отличаться от текущего.',
    demo: 'Запрос на изменение пароля выполнен в демо-режиме. Пароль фактически не изменён.',
  },
  kk: {
    title: 'Құпиясөзді басқару',
    current: 'Қазіргі құпиясөз',
    newPassword: 'Жаңа құпиясөз',
    confirm: 'Жаңа құпиясөзді растау',
    placeholder: 'Құпиясөзді енгізіңіз',
    forgot: 'Құпиясөзді ұмыттыңыз ба?',
    change: 'Құпиясөзді өзгерту',
    error: 'Қате',
    success: 'Сәтті',
    complete: 'Барлық өрісті толтырыңыз.',
    minLength: 'Жаңа құпиясөз кемінде 8 таңбадан тұруы керек.',
    mismatch: 'Құпиясөздер сәйкес келмейді.',
    same: 'Жаңа құпиясөз қазіргі құпиясөзден өзгеше болуы керек.',
    demo: 'Құпиясөзді өзгерту сұранысы демо режимінде орындалды. Нақты құпиясөз өзгертілген жоқ.',
  },
};

export default function PasswordManagerScreen({ navigation }: any) {
  const { language } = useLanguage();
  const t = translations[language];

  const [current, setCurrent] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const [showCurrent, setShowCurrent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const changePassword = () => {
    if (!current.trim() || !password.trim() || !confirm.trim()) {
      Alert.alert(t.error, t.complete);
      return;
    }

    if (password.length < 8) {
      Alert.alert(t.error, t.minLength);
      return;
    }

    if (password !== confirm) {
      Alert.alert(t.error, t.mismatch);
      return;
    }

    if (password === current) {
      Alert.alert(t.error, t.same);
      return;
    }

    Alert.alert(t.success, t.demo);

    setCurrent('');
    setPassword('');
    setConfirm('');
    setShowCurrent(false);
    setShowPassword(false);
    setShowConfirm(false);
  };

  const passwordField = (
    label: string,
    value: string,
    setter: (text: string) => void,
    visible: boolean,
    toggle: () => void
  ) => (
    <View style={{ marginBottom: 14 }}>
      <Text style={styles.label}>{label}</Text>

      <View
        style={{
          height: 43,
          backgroundColor: '#EDF1FF',
          borderRadius: 12,
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 12,
        }}
      >
        <TextInput
          value={value}
          onChangeText={setter}
          secureTextEntry={!visible}
          style={{ flex: 1, color: '#34446D', fontSize: 13 }}
          placeholder={t.placeholder}
          placeholderTextColor="#8292BE"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <TouchableOpacity
          onPress={toggle}
          accessibilityRole="button"
          accessibilityLabel={visible ? 'Hide password' : 'Show password'}
        >
          <Ionicons
            name={visible ? 'eye-outline' : 'eye-off-outline'}
            size={19}
            color="#8292BE"
          />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ProfileHeader
        title={t.title}
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {passwordField(
          t.current,
          current,
          setCurrent,
          showCurrent,
          () => setShowCurrent((previous) => !previous)
        )}

        <TouchableOpacity
          onPress={() => navigation.navigate('ForgotPassword')}
          style={{ alignSelf: 'flex-end', marginTop: -7, marginBottom: 15 }}
        >
          <Text style={{ color: '#365FF5', fontSize: 11 }}>
            {t.forgot}
          </Text>
        </TouchableOpacity>

        {passwordField(
          t.newPassword,
          password,
          setPassword,
          showPassword,
          () => setShowPassword((previous) => !previous)
        )}

        {passwordField(
          t.confirm,
          confirm,
          setConfirm,
          showConfirm,
          () => setShowConfirm((previous) => !previous)
        )}

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={changePassword}
        >
          <Text style={styles.primaryButtonText}>
            {t.change}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
