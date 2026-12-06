import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { useAppointments } from '../../hooks/useAppointments';
import { useLanguage } from '../../context/LanguageContext';

const translations = {
  en: {
    title: 'My Appointments',
    upcoming: 'Upcoming',
    completed: 'All',
    cancelled: 'Cancelled',
    noAppointments: 'You have no completed appointments yet.',
    date: 'Date',
    time: 'Time',
    doctor: 'Doctor',
    reBook: 'Book Again',
    addReview: 'Add Review',
    goBack: 'Go back',
  },
  ru: {
    title: 'Мои записи',
    upcoming: 'Предстоящие',
    completed: 'Все',
    cancelled: 'Отменённые',
    noAppointments: 'У вас пока нет завершённых приёмов.',
    date: 'Дата',
    time: 'Время',
    doctor: 'Врач',
    reBook: 'Записаться снова',
    addReview: 'Оставить отзыв',
    goBack: 'Назад',
  },
  kk: {
    title: 'Менің жазылымдарым',
    upcoming: 'Алдағы',
    completed: 'Барлығы',
    cancelled: 'Болдырылмаған',
    noAppointments: 'Әзірге аяқталған қабылдауларыңыз жоқ.',
    date: 'Күні',
    time: 'Уақыты',
    doctor: 'Дәрігер',
    reBook: 'Қайта жазылу',
    addReview: 'Пікір қалдыру',
    goBack: 'Артқа',
  },
};

type Props = {
  navigation: any;
};

export default function AllAppointmentScreen({ navigation }: Props) {
  const { language } = useLanguage();
  const [appointments] = useAppointments();

  const currentLanguage =
    language === 'kk' || language === 'ru' || language === 'en'
      ? language
      : 'en';

  const tr = translations[currentLanguage];

  const completedAppointments = appointments.filter(
    item => item.status === 'Complete',
  );

  const getInitials = (doctor: string) => {
    const name = doctor.replace(/^Dr\.\s*/i, '').trim();

    if (!name) {
      return 'DR';
    }

    return name
      .split(/\s+/)
      .slice(0, 2)
      .map(part => part.charAt(0).toUpperCase())
      .join('');
  };

  const renderAppointment = ({
    item,
  }: {
    item: (typeof appointments)[number];
  }) => {
    const doctorName =
      typeof item.doctor === 'string' && item.doctor.trim()
        ? item.doctor
        : tr.doctor;

    return (
      <View style={styles.card}>
        <View style={styles.topRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {getInitials(doctorName)}
            </Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.doctorName}>{doctorName}</Text>

            <Text style={styles.specialty}>
              {item.specialty || ''}
            </Text>

            <Text style={styles.scheduleText}>
              {tr.date}: {item.date || '—'}
            </Text>

            <Text style={styles.scheduleText}>
              {tr.time}: {item.time || '—'}
            </Text>

            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>
                {tr.completed}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.softBtn}
            activeOpacity={0.8}
            accessibilityRole="button"
            onPress={() =>
              navigation.navigate('Schedule', {
                appointment: item,
              })
            }
          >
            <Text style={styles.softBtnText}>
              {tr.reBook}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.primaryBtn}
            activeOpacity={0.8}
            accessibilityRole="button"
            onPress={() =>
              navigation.navigate('Review', {
                doctor: doctorName,
              })
            }
          >
            <Text style={styles.primaryBtnText}>
              {tr.addReview}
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
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel={tr.goBack}
        >
          <Text style={styles.backBtn}>{'<'}</Text>
        </TouchableOpacity>

        <Text style={styles.title}>{tr.title}</Text>

        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.tabsRow}>
        <TouchableOpacity
          style={styles.tabInactive}
          activeOpacity={0.8}
          onPress={() =>
            navigation.navigate('UpcomingAppointment')
          }
        >
          <Text style={styles.tabInactiveText}>
            {tr.upcoming}
          </Text>
        </TouchableOpacity>

        <View
          style={styles.tabActive}
          accessibilityRole="text"
          accessibilityState={{ selected: true }}
        >
          <Text style={styles.tabActiveText}>
            {tr.completed}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.tabInactive}
          activeOpacity={0.8}
          onPress={() =>
            navigation.navigate('CancelledAppointment')
          }
        >
          <Text style={styles.tabInactiveText}>
            {tr.cancelled}
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={completedAppointments}
        keyExtractor={item => String(item.id)}
        renderItem={renderAppointment}
        contentContainerStyle={[
          styles.list,
          completedAppointments.length === 0 && styles.emptyList,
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
  backButton: {
    width: 28,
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
    width: 28,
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
    justifyContent: 'center',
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
    justifyContent: 'center',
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
    lineHeight: 21,
  },
  card: {
    backgroundColor: '#EEF2FF',
    borderRadius: 18,
    padding: 12,
  },
  topRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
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
  scheduleText: {
    fontSize: 11,
    color: '#4B5563',
    marginTop: 4,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    marginTop: 6,
  },
  statusText: {
    fontSize: 11,
    color: '#2260FF',
    fontWeight: '700',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  softBtn: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 8,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  softBtnText: {
    color: '#2260FF',
    fontSize: 12,
    fontWeight: '600',
  },
  primaryBtn: {
    flex: 1,
    backgroundColor: '#2260FF',
    paddingVertical: 8,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
