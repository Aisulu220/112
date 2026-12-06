import React from 'react';
import { useAppointments } from '../../hooks/useAppointments';
import { useLanguage } from '../../context/LanguageContext';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const translations = {
  en: {
    reason: 'Reason:',
    comment: 'Comment:',
    notSpecified: 'Not specified',
    noAppointments: 'You have no cancelled appointments.',
    rescheduling: 'Rescheduling',
    weather: 'Weather Conditions',
    work: 'Unexpected Work',
    other: 'Others',
    doctor: 'Doctor',
    reBook: 'Book again',
    back: 'Go back',
  },
  ru: {
    reason: 'Причина:',
    comment: 'Комментарий:',
    notSpecified: 'Не указано',
    noAppointments: 'У вас нет отменённых записей.',
    rescheduling: 'Перенос записи',
    weather: 'Погодные условия',
    work: 'Неожиданная работа',
    other: 'Другое',
    doctor: 'Врач',
    reBook: 'Записаться снова',
    back: 'Назад',
  },
  kk: {
    reason: 'Себебі:',
    comment: 'Пікір:',
    notSpecified: 'Көрсетілмеген',
    noAppointments: 'Сізде бас тартылған қабылдаулар жоқ.',
    rescheduling: 'Перенос жасау',
    weather: 'Ауа райы жағдайлары',
    work: 'Күтпеген жұмыс',
    other: 'Басқа себеп',
    doctor: 'Дәрігер',
    reBook: 'Қайта жазылу',
    back: 'Артқа',
  },
};

export default function CancelledAppointmentScreen({ navigation }: any) {
  const { t, language } = useLanguage();
  const [appointments] = useAppointments();

  const tr = translations[language] || translations.en;

  const cancelledAppointments = appointments.filter(
    item => item.status === 'Cancelled'
  );

  const getReasonLabel = (reason?: string) => {
    switch (reason) {
      case 'Rescheduling':
        return tr.rescheduling;
      case 'Weather Conditions':
        return tr.weather;
      case 'Unexpected Work':
        return tr.work;
      case 'Others':
        return tr.other;
      default:
        return reason || tr.notSpecified;
    }
  };

  const renderAppointment = ({ item }: any) => {
    const doctorName = String(item.doctor || tr.doctor);
    const initials = doctorName
      .replace(/^Dr\.\s*/i, '')
      .trim()
      .slice(0, 2)
      .toUpperCase();

    return (
      <View style={styles.card}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {initials || 'DR'}
          </Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.doctorName}>{doctorName}</Text>

          <Text style={styles.specialty}>
            {item.specialty || ''}
          </Text>

          <Text style={styles.cancelDetail}>
            📅 {item.date || '—'} · {item.time || '—'}
          </Text>

          <Text style={styles.cancelDetail}>
            {tr.reason} {getReasonLabel(item.cancelReason)}
          </Text>

          {item.cancelComment ? (
            <Text style={styles.cancelDetail}>
              {tr.comment} {item.cancelComment}
            </Text>
          ) : null}

          <TouchableOpacity
            style={styles.rebookBtn}
            activeOpacity={0.75}
            onPress={() =>
              navigation?.navigate?.('Schedule', {
                appointment: item,
              })
            }
          >
            <Text style={styles.rebookBtnText}>
              {tr.reBook}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation?.goBack?.()}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel={tr.back}
        >
          <Text style={styles.backBtn}>{'<'}</Text>
        </TouchableOpacity>

        <Text style={styles.title}>
          {t('appointmentsTitle')}
        </Text>

        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.tabsRow}>
        <TouchableOpacity
          style={styles.tabInactive}
          activeOpacity={0.75}
          onPress={() =>
            navigation?.navigate?.('UpcomingAppointment')
          }
        >
          <Text style={styles.tabInactiveText}>
            {t('upcoming')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabInactive}
          activeOpacity={0.75}
          onPress={() =>
            navigation?.navigate?.('AllAppointment')
          }
        >
          <Text style={styles.tabInactiveText}>
            {t('completed')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabActive}
          activeOpacity={1}
          accessibilityRole="button"
          accessibilityState={{ selected: true }}
        >
          <Text style={styles.tabActiveText}>
            {t('cancelled')}
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={cancelledAppointments}
        keyExtractor={item => String(item.id)}
        renderItem={renderAppointment}
        contentContainerStyle={[
          styles.list,
          cancelledAppointments.length === 0 && styles.emptyList,
        ]}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {tr.noAppointments}
          </Text>
        }
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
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
  tabsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 12,
  },
  tabActive: {
    flex: 1,
    backgroundColor: '#2260FF',
    paddingVertical: 8,
    borderRadius: 18,
    alignItems: 'center',
  },
  tabActiveText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  tabInactive: {
    flex: 1,
    backgroundColor: '#CAD6FF',
    paddingVertical: 8,
    borderRadius: 18,
    alignItems: 'center',
  },
  tabInactiveText: {
    color: '#2260FF',
    fontSize: 12,
    fontWeight: '600',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 12,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  emptyText: {
    textAlign: 'center',
    color: '#667085',
    fontSize: 14,
    paddingHorizontal: 24,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    borderRadius: 18,
    padding: 12,
    gap: 12,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#CAD6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#2260FF',
    fontWeight: '800',
    fontSize: 15,
  },
  info: {
    flex: 1,
  },
  doctorName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2260FF',
  },
  specialty: {
    fontSize: 12,
    color: '#374151',
    marginTop: 2,
  },
  cancelDetail: {
    fontSize: 11,
    color: '#667085',
    marginTop: 4,
  },
  rebookBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#2260FF',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 14,
    marginTop: 8,
  },
  rebookBtnText: {
    color: '#FFFFFF',
    fontSize: 11.5,
    fontWeight: '700',
  },
});
