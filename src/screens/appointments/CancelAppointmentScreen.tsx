import React, { useState } from 'react';
import { useAppointments } from '../../hooks/useAppointments';
import { useLanguage } from '../../context/LanguageContext';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

const REASONS = [
  'Rescheduling',
  'Weather Conditions',
  'Unexpected Work',
  'Others',
];

const translations = {
  en: {
    reasons: ['Rescheduling', 'Weather Conditions', 'Unexpected Work', 'Others'],
    noAppointment: 'Appointment not found.',
    selectReason: 'Please select a cancellation reason.',
    confirmTitle: 'Cancel appointment?',
    confirmMessage: 'Are you sure you want to cancel this appointment?',
    confirmYes: 'Yes, cancel',
    confirmNo: 'Keep appointment',
    successTitle: 'Appointment cancelled',
    successMessage: 'Your appointment has been cancelled successfully.',
    back: 'Go back',
  },
  ru: {
    reasons: ['Перенос записи', 'Погодные условия', 'Неожиданная работа', 'Другое'],
    noAppointment: 'Запись не найдена.',
    selectReason: 'Пожалуйста, выберите причину отмены.',
    confirmTitle: 'Отменить запись?',
    confirmMessage: 'Вы уверены, что хотите отменить эту запись?',
    confirmYes: 'Да, отменить',
    confirmNo: 'Оставить запись',
    successTitle: 'Запись отменена',
    successMessage: 'Ваша запись успешно отменена.',
    back: 'Назад',
  },
  kk: {
    reasons: ['Перенос жасау', 'Ауа райы жағдайлары', 'Күтпеген жұмыс', 'Басқа себеп'],
    noAppointment: 'Қабылдау жазбасы табылмады.',
    selectReason: 'Бас тарту себебін таңдаңыз.',
    confirmTitle: 'Қабылдаудан бас тартасыз ба?',
    confirmMessage: 'Бұл қабылдаудан бас тартқыңыз келетініне сенімдісіз бе?',
    confirmYes: 'Иә, бас тарту',
    confirmNo: 'Қабылдауды сақтау',
    successTitle: 'Қабылдау тоқтатылды',
    successMessage: 'Қабылдау жазбасынан сәтті бас тартылды.',
    back: 'Артқа',
  },
};

export default function CancelAppointmentScreen({ navigation, route }: any) {
  const { t, language } = useLanguage();
  const [comment, setComment] = useState('');
  const [selectedReason, setSelectedReason] = useState(REASONS[0]);
  const [appointments, setAppointments] = useAppointments();

  const tr = translations[language] || translations.en;
  const selectedAppointment = route?.params?.appointment;

  const handleConfirmCancel = () => {
    if (!selectedReason) {
      Alert.alert(tr.selectReason);
      return;
    }

    const targetId =
      selectedAppointment?.id ??
      appointments.find(item => item.status === 'Upcoming')?.id;

    const targetAppointment = appointments.find(
      item => item.id === targetId
    );

    if (!targetAppointment || targetAppointment.status !== 'Upcoming') {
      Alert.alert(tr.noAppointment);
      return;
    }

    Alert.alert(
      tr.confirmTitle,
      tr.confirmMessage,
      [
        {
          text: tr.confirmNo,
          style: 'cancel',
        },
        {
          text: tr.confirmYes,
          style: 'destructive',
          onPress: () => {
            setAppointments(previous =>
              previous.map(item =>
                item.id === targetId
                  ? {
                      ...item,
                      status: 'Cancelled',
                      cancelReason: selectedReason,
                      cancelComment: comment.trim(),
                    }
                  : item
              )
            );

            navigation?.navigate?.('CancelledAppointment');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation?.goBack?.()}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={tr.back}
          >
            <Text style={styles.backBtn}>{'<'}</Text>
          </TouchableOpacity>

          <Text style={styles.title}>{t('cancelAppointment')}</Text>

          <View style={styles.headerSpacer} />
        </View>

        <Text style={styles.hint}>{t('cancelHint')}</Text>

        <View style={styles.reasonsList}>
          {REASONS.map((reason, index) => {
            const active = selectedReason === reason;

            return (
              <TouchableOpacity
                key={reason}
                style={styles.reasonRow}
                activeOpacity={0.7}
                onPress={() => setSelectedReason(reason)}
                accessibilityRole="radio"
                accessibilityState={{ selected: active }}
              >
                <View
                  style={[
                    styles.radioOuter,
                    active && styles.radioOuterActive,
                  ]}
                >
                  {active && <View style={styles.radioInner} />}
                </View>

                <Text style={styles.reasonLabel}>
                  {tr.reasons[index]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.fieldLabel}>{t('enterReason')}</Text>

        <TextInput
          style={styles.inputBox}
          placeholder={t('commentPlaceholder')}
          placeholderTextColor="#8A94A6"
          multiline
          value={comment}
          onChangeText={setComment}
          maxLength={500}
          textAlignVertical="top"
        />

        <Text style={styles.characterCount}>
          {comment.length}/500
        </Text>

        <TouchableOpacity
          style={styles.submitBtn}
          activeOpacity={0.8}
          onPress={handleConfirmCancel}
        >
          <Text style={styles.submitBtnText}>
            {t('confirmCancel')}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 16,
    paddingBottom: 28,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  backBtn: {
    fontSize: 20,
    color: '#2260FF',
    fontWeight: '700',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2260FF',
  },
  headerSpacer: {
    width: 20,
  },
  hint: {
    fontSize: 12.5,
    color: '#4B5563',
    lineHeight: 18,
    marginBottom: 14,
  },
  reasonsList: {
    gap: 12,
    marginBottom: 16,
  },
  reasonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 32,
  },
  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#2260FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: {
    borderColor: '#2260FF',
  },
  radioInner: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: '#2260FF',
  },
  reasonLabel: {
    fontSize: 13,
    color: '#1F2937',
    fontWeight: '500',
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2260FF',
    marginBottom: 8,
  },
  inputBox: {
    backgroundColor: '#EEF2FF',
    borderRadius: 16,
    padding: 12,
    minHeight: 110,
    fontSize: 12.5,
    color: '#1F2937',
  },
  characterCount: {
    textAlign: 'right',
    color: '#8A94A6',
    fontSize: 11,
    marginTop: 5,
  },
  submitBtn: {
    marginTop: 22,
    backgroundColor: '#2260FF',
    paddingVertical: 13,
    borderRadius: 24,
    alignItems: 'center',
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
