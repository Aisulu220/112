import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';

const translations = {
  en: {
    title: 'Delete Account',
    description:
      'Are you sure you want to delete your account? This action may permanently remove your profile, appointments and personal information.',
    warning:
      'This action cannot be undone once account deletion is connected.',
    delete: 'Delete My Account',
    keep: 'Keep My Account',
    dialogTitle: 'Delete Account?',
    dialogMessage:
      'Account deletion is not connected to a backend yet. No account data has been deleted.',
    cancel: 'Cancel',
    understood: 'Understood',
    back: 'Go back',
  },
  ru: {
    title: 'Удалить аккаунт',
    description:
      'Вы уверены, что хотите удалить аккаунт? Это действие может привести к безвозвратному удалению вашего профиля, записей на приём и личной информации.',
    warning:
      'После подключения функции удаления аккаунта это действие нельзя будет отменить.',
    delete: 'Удалить мой аккаунт',
    keep: 'Оставить аккаунт',
    dialogTitle: 'Удалить аккаунт?',
    dialogMessage:
      'Удаление аккаунта пока не подключено к серверу. Данные аккаунта не были удалены.',
    cancel: 'Отмена',
    understood: 'Понятно',
    back: 'Назад',
  },
  kk: {
    title: 'Аккаунтты жою',
    description:
      'Аккаунтыңызды жойғыңыз келетініне сенімдісіз бе? Бұл әрекет профиліңізді, қабылдауға жазылуларыңызды және жеке ақпаратыңызды біржола жоюы мүмкін.',
    warning:
      'Аккаунтты жою функциясы қосылғаннан кейін бұл әрекетті кері қайтару мүмкін болмайды.',
    delete: 'Аккаунтымды жою',
    keep: 'Аккаунтымды сақтау',
    dialogTitle: 'Аккаунтты жою керек пе?',
    dialogMessage:
      'Аккаунтты жою серверге әлі қосылмаған. Ешқандай аккаунт деректері жойылған жоқ.',
    cancel: 'Болдырмау',
    understood: 'Түсінікті',
    back: 'Артқа',
  },
};

export default function DeleteAccountScreen({ navigation }: any) {
  const { language } = useLanguage();

  const t =
    translations[language as keyof typeof translations] ??
    translations.en;

  const handleDelete = () => {
    Alert.alert(
      t.dialogTitle,
      t.dialogMessage,
      [
        {
          text: t.cancel,
          style: 'cancel',
        },
        {
          text: t.understood,
          style: 'destructive',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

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
            <Ionicons name="trash-outline" size={45} color="#E34D59" />
          </View>

          <Text style={styles.title}>{t.title}</Text>

          <Text style={styles.description}>
            {t.description}
          </Text>

          <View style={styles.warning}>
            <Ionicons
              name="warning-outline"
              size={22}
              color="#D68A25"
            />
            <Text style={styles.warningText}>
              {t.warning}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={handleDelete}
            accessibilityRole="button"
          >
            <Text style={styles.deleteText}>{t.delete}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
          >
            <Text style={styles.cancelText}>{t.keep}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F8FF',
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
    paddingHorizontal: 26,
    paddingVertical: 30,
  },
  iconBox: {
    width: 95,
    height: 95,
    borderRadius: 30,
    backgroundColor: '#FFE9EA',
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
    lineHeight: 23,
    color: '#8491AD',
    textAlign: 'center',
    marginTop: 15,
  },
  warning: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5E7',
    borderRadius: 14,
    padding: 15,
    marginTop: 28,
    gap: 10,
  },
  warningText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
    color: '#94621F',
  },
  deleteButton: {
    minHeight: 55,
    backgroundColor: '#E34D59',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    marginTop: 28,
  },
  deleteText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  cancelButton: {
    minHeight: 55,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  cancelText: {
    color: '#365FF5',
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
});
