import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { Appointment } from '../../types/appointment';
import { useLanguage } from '../../context/LanguageContext';

type Props = {
  item?: Appointment;
  onRebook?: (appointment: Appointment) => void;
  onDetails?: (appointment: Appointment) => void;
  onCancel?: (appointment: Appointment) => void;
  onReview?: (appointment: Appointment) => void;
};

const translations = {
  kk: {
    details: 'Толығырақ',
    cancel: 'Болдырмау',
    review: 'Пікір қалдыру',
    rebook: 'Қайта жазылу',
  },
  ru: {
    details: 'Подробнее',
    cancel: 'Отменить',
    review: 'Отзыв',
    rebook: 'Записаться снова',
  },
  en: {
    details: 'Details',
    cancel: 'Cancel',
    review: 'Review',
    rebook: 'Re-book',
  },
};

export default function AppointmentCard({
  item,
  onRebook,
  onDetails,
  onCancel,
  onReview,
}: Props) {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.doctor}>
          {item?.doctor || 'Dr. Olivia Turner, M.D.'}
        </Text>

        <View style={styles.icons}>
          <Ionicons
            name="checkmark-circle"
            size={16}
            color="#365FF5"
          />
          <Ionicons
            name="time-outline"
            size={16}
            color="#365FF5"
          />
        </View>
      </View>

      <Text style={styles.description}>
        {item?.specialty || 'Dermato-Endocrinology'}
      </Text>

      <Text style={styles.description}>
        {item ? `${item.date} · ${item.time}` : ''}
      </Text>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => item && onDetails?.(item)}
        >
          <Text style={styles.buttonText}>{t.details}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => item && onCancel?.(item)}
        >
          <Text style={styles.buttonText}>{t.cancel}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => item && onReview?.(item)}
        >
          <Text style={styles.buttonText}>{t.review}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.rebookButton}
          onPress={() => item && onRebook?.(item)}
        >
          <Text style={styles.rebookText}>{t.rebook}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#C3D0FF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  doctor: {
    fontSize: 12,
    fontWeight: '700',
    color: '#3456B9',
  },
  icons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  description: {
    fontSize: 10,
    color: '#52618C',
    marginTop: 3,
  },
  buttons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
  },
  button: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginRight: 6,
    marginBottom: 5,
  },
  buttonText: {
    fontSize: 10,
    color: '#3456B9',
    fontWeight: '600',
  },
  rebookButton: {
    backgroundColor: '#365FF5',
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginBottom: 5,
  },
  rebookText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
