import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePersistentState } from '../../hooks/usePersistentState';
import { useLanguage } from '../../context/LanguageContext';

const translations = {
  en: {
    title: 'Edit Profile',
    personal: 'Personal Information',
    name: 'Full Name',
    email: 'Email Address',
    phone: 'Phone Number',
    age: 'Age',
    namePlaceholder: 'Enter your name',
    emailPlaceholder: 'Enter your email',
    phonePlaceholder: 'Enter your phone',
    agePlaceholder: 'Enter your age',
    save: 'Save Changes',
    error: 'Error',
    success: 'Success',
    required: 'Please fill in all required fields.',
    invalidEmail: 'Please enter a valid email address.',
    invalidPhone: 'Please enter a valid phone number.',
    invalidAge: 'Please enter an age between 1 and 120.',
    updated: 'Profile updated successfully!',
    ok: 'OK',
  },
  ru: {
    title: 'Редактировать профиль',
    personal: 'Личная информация',
    name: 'Полное имя',
    email: 'Электронная почта',
    phone: 'Номер телефона',
    age: 'Возраст',
    namePlaceholder: 'Введите имя',
    emailPlaceholder: 'Введите email',
    phonePlaceholder: 'Введите телефон',
    agePlaceholder: 'Введите возраст',
    save: 'Сохранить изменения',
    error: 'Ошибка',
    success: 'Успешно',
    required: 'Заполните все обязательные поля.',
    invalidEmail: 'Введите корректный адрес электронной почты.',
    invalidPhone: 'Введите корректный номер телефона.',
    invalidAge: 'Введите возраст от 1 до 120.',
    updated: 'Профиль успешно обновлён!',
    ok: 'ОК',
  },
  kk: {
    title: 'Профильді өңдеу',
    personal: 'Жеке ақпарат',
    name: 'Толық аты-жөні',
    email: 'Электрондық пошта',
    phone: 'Телефон нөмірі',
    age: 'Жасы',
    namePlaceholder: 'Атыңызды енгізіңіз',
    emailPlaceholder: 'Email енгізіңіз',
    phonePlaceholder: 'Телефон нөмірін енгізіңіз',
    agePlaceholder: 'Жасыңызды енгізіңіз',
    save: 'Өзгерістерді сақтау',
    error: 'Қате',
    success: 'Сәтті',
    required: 'Міндетті өрістерді толтырыңыз.',
    invalidEmail: 'Электрондық пошта мекенжайын дұрыс енгізіңіз.',
    invalidPhone: 'Телефон нөмірін дұрыс енгізіңіз.',
    invalidAge: 'Жасты 1 мен 120 аралығында енгізіңіз.',
    updated: 'Профиль сәтті жаңартылды!',
    ok: 'Жарайды',
  },
};

export default function EditProfileScreen({ navigation }: any) {
  const { language } = useLanguage();
  const t = translations[language] || translations.en;

  const [name, setName] = usePersistentState('profileName', 'John Doe');
  const [email, setEmail] = usePersistentState('profileEmail', 'john@gmail.com');
  const [phone, setPhone] = usePersistentState('profilePhone', '+1 234 567 890');
  const [age, setAge] = usePersistentState('profileAge', '25');

  const handleSave = () => {
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();
    const cleanAge = age.trim();

    if (!cleanName || !cleanEmail || !cleanPhone) {
      Alert.alert(t.error, t.required);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      Alert.alert(t.error, t.invalidEmail);
      return;
    }

    const phoneDigits = cleanPhone.replace(/\D/g, '');

    if (phoneDigits.length < 7) {
      Alert.alert(t.error, t.invalidPhone);
      return;
    }

    if (cleanAge) {
      const ageNumber = Number(cleanAge);

      if (
        !Number.isInteger(ageNumber) ||
        ageNumber < 1 ||
        ageNumber > 120
      ) {
        Alert.alert(t.error, t.invalidAge);
        return;
      }
    }

    setName(cleanName);
    setEmail(cleanEmail);
    setPhone(cleanPhone);
    setAge(cleanAge);

    Alert.alert(t.success, t.updated, [
      {
        text: t.ok,
        onPress: () => navigation.goBack(),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={25} color="#24345C" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>{t.title}</Text>

        <View style={{ width: 25 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.avatar}>
          <Ionicons name="person" size={55} color="#FFFFFF" />
        </View>

        <Text style={styles.avatarText}>{t.personal}</Text>

        <Text style={styles.label}>{t.name}</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder={t.namePlaceholder}
          placeholderTextColor="#9AA5BD"
        />

        <Text style={styles.label}>{t.email}</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder={t.emailPlaceholder}
          placeholderTextColor="#9AA5BD"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Text style={styles.label}>{t.phone}</Text>
        <TextInput
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
          placeholder={t.phonePlaceholder}
          placeholderTextColor="#9AA5BD"
          keyboardType="phone-pad"
        />

        <Text style={styles.label}>{t.age}</Text>
        <TextInput
          style={styles.input}
          value={age}
          onChangeText={setAge}
          placeholder={t.agePlaceholder}
          placeholderTextColor="#9AA5BD"
          keyboardType="numeric"
        />

        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          activeOpacity={0.8}
        >
          <Text style={styles.saveText}>{t.save}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FF',
  },
  header: {
    height: 65,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#24345C',
  },
  content: {
    padding: 22,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#365FF5',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 15,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#24345C',
    textAlign: 'center',
    marginVertical: 25,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#34446D',
    marginBottom: 9,
    marginTop: 16,
  },
  input: {
    height: 53,
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#24345C',
    borderWidth: 1,
    borderColor: '#E5EAF7',
  },
  saveButton: {
    height: 55,
    backgroundColor: '#365FF5',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 35,
    marginBottom: 25,
  },
  saveText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});