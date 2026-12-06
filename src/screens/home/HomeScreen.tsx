import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import DoctorCard from '../../components/doctors/DoctorCard';
import DateSelector from '../../components/common/DateSelector';
import BottomNavigation from '../../components/navigation/BottomNavigation';
import AppointmentCard from '../../components/appointments/AppointmentCard';

import { doctors } from '../../data/doctors';
import { useAppointments } from '../../hooks/useAppointments';
import { useLanguage } from '../../context/LanguageContext';

const translations = {
  en: {
    welcome: 'Welcome back',
    greeting: 'How are you feeling today?',
    doctors: 'Doctors',
    doctorsDesc: 'Find a specialist',
    favorite: 'Favorites',
    favoriteDesc: 'Your saved doctors',
    search: 'Search doctors...',
    health: 'Health Center',
    healthDesc: 'Your health tools and medical records',
    schedule: 'Your Schedule',
    today: 'Today',
    available: 'Available Doctors',
    seeAll: 'See all',
    noAppointments: 'No upcoming appointments',
    noDoctors: 'No doctors found',
    trySearch: 'Try searching with another name',
  },
  ru: {
    welcome: 'С возвращением',
    greeting: 'Как вы себя чувствуете сегодня?',
    doctors: 'Врачи',
    doctorsDesc: 'Найти специалиста',
    favorite: 'Избранное',
    favoriteDesc: 'Сохранённые врачи',
    search: 'Поиск врачей...',
    health: 'Центр здоровья',
    healthDesc: 'Медицинские инструменты и записи',
    schedule: 'Ваше расписание',
    today: 'Сегодня',
    available: 'Доступные врачи',
    seeAll: 'Все',
    noAppointments: 'Нет предстоящих записей',
    noDoctors: 'Врачи не найдены',
    trySearch: 'Попробуйте другое имя',
  },
  kk: {
    welcome: 'Қайта оралғаныңызға қуаныштымыз',
    greeting: 'Бүгін өзіңізді қалай сезінесіз?',
    doctors: 'Дәрігерлер',
    doctorsDesc: 'Маман табу',
    favorite: 'Таңдаулылар',
    favoriteDesc: 'Сақталған дәрігерлер',
    search: 'Дәрігерлерді іздеу...',
    health: 'Денсаулық орталығы',
    healthDesc: 'Медициналық құралдар мен жазбалар',
    schedule: 'Сіздің кестеңіз',
    today: 'Бүгін',
    available: 'Қолжетімді дәрігерлер',
    seeAll: 'Барлығы',
    noAppointments: 'Алдағы қабылдаулар жоқ',
    noDoctors: 'Дәрігерлер табылмады',
    trySearch: 'Басқа есіммен іздеп көріңіз',
  },
};

export default function HomeScreen({ navigation }: any) {
  const { language } = useLanguage();
  const tr = translations[language as keyof typeof translations] || translations.en;

  const [appointments] = useAppointments();
  const homeAppointment = appointments.find(
    item => item.status === 'Upcoming'
  );

  const [selectedDate, setSelectedDate] = useState('11');
  const [favorites, setFavorites] = useState<number[]>([1]);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('Home');

  const toggleFavorite = (id: number) => {
    setFavorites(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  };

  const filteredDoctors = doctors.filter(doctor =>
    `${doctor.name} ${doctor.specialty}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  const handleNavigation = (tab: string) => {
    setActiveTab(tab);

    switch (tab) {
      case 'Home':
        break;
      case 'Doctors':
        navigation.navigate('Doctors');
        break;
      case 'Favorite':
      case 'Favorites':
        navigation.navigate('FavoriteDoctors');
        break;
      case 'Chat':
        navigation.navigate('Chat');
        break;
      case 'Profile':
        navigation.navigate('Profile');
        break;
      case 'Calendar':
        navigation.navigate('Calendar');
        break;
      default:
        console.log('Unknown tab:', tab);
    }
  };

  return (
    <SafeAreaView style={localStyles.safe}>
      <StatusBar barStyle="dark-content" />

      <View style={localStyles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={localStyles.scrollContent}
        >
          <View style={localStyles.header}>
            <View style={localStyles.profile}>
              <View style={localStyles.avatar}>
                <Ionicons name="person" size={24} color="#FFFFFF" />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={localStyles.welcome}>{tr.welcome}</Text>
                <Text style={localStyles.userName}>John Doe</Text>
                <Text style={localStyles.greeting}>{tr.greeting}</Text>
              </View>
            </View>

            <TouchableOpacity
              style={localStyles.notificationButton}
              onPress={() => navigation.navigate('NotificationSettings')}
              accessibilityRole="button"
              accessibilityLabel="Notifications"
            >
              <Ionicons name="notifications-outline" size={23} color="#365FF5" />
            </TouchableOpacity>
          </View>

          <View style={localStyles.searchBox}>
            <Ionicons name="search-outline" size={21} color="#8A97B2" />
            <TextInput
              placeholder={tr.search}
              placeholderTextColor="#9AA5BA"
              style={localStyles.searchInput}
              value={search}
              onChangeText={setSearch}
              autoCapitalize="none"
              returnKeyType="search"
            />

            {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch('')}>
                <Ionicons name="close-circle" size={20} color="#7593FF" />
              </TouchableOpacity>
            )}
          </View>

          <View style={localStyles.quickActions}>
            <TouchableOpacity
              style={localStyles.actionCard}
              onPress={() => navigation.navigate('Doctors')}
              activeOpacity={0.8}
              accessibilityRole="button"
            >
              <View style={[localStyles.actionIcon, { backgroundColor: '#EAF0FF' }]}>
                <Ionicons name="medkit-outline" size={25} color="#365FF5" />
              </View>
              <Text style={localStyles.actionTitle}>{tr.doctors}</Text>
              <Text style={localStyles.actionDescription}>{tr.doctorsDesc}</Text>
              <Ionicons name="arrow-forward" size={17} color="#365FF5" />
            </TouchableOpacity>

            <TouchableOpacity
              style={localStyles.actionCard}
              onPress={() => navigation.navigate('FavoriteDoctors')}
              activeOpacity={0.8}
              accessibilityRole="button"
            >
              <View style={[localStyles.actionIcon, { backgroundColor: '#FFF0F2' }]}>
                <Ionicons name="heart-outline" size={25} color="#EF6683" />
              </View>
              <Text style={localStyles.actionTitle}>{tr.favorite}</Text>
              <Text style={localStyles.actionDescription}>{tr.favoriteDesc}</Text>
              <Ionicons name="arrow-forward" size={17} color="#EF6683" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={() => navigation.navigate('HealthOverview')}
            style={localStyles.healthCard}
            activeOpacity={0.85}
            accessibilityRole="button"
          >
            <View style={localStyles.healthIcon}>
              <Ionicons name="fitness-outline" size={30} color="#FFFFFF" />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={localStyles.healthTitle}>{tr.health}</Text>
              <Text style={localStyles.healthDescription}>{tr.healthDesc}</Text>
            </View>

            <Ionicons name="arrow-forward-circle" size={29} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={localStyles.sectionCard}>
            <Text style={localStyles.sectionTitle}>{tr.schedule}</Text>

            <DateSelector
              selectedDate={selectedDate}
              onSelect={setSelectedDate}
            />

            <View style={localStyles.appointmentHeader}>
              <Text style={localStyles.timeLabel}>10 AM</Text>
              <Text style={localStyles.todayLabel}>
                {selectedDate} - {tr.today}
              </Text>
            </View>

            {homeAppointment ? (
              <AppointmentCard
                item={homeAppointment}
                onDetails={() => navigation.navigate('UpcomingAppointment')}
                onCancel={() =>
                  navigation.navigate('CancelAppointment', {
                    appointment: homeAppointment,
                  })
                }
                onReview={() =>
                  navigation.navigate('Review', {
                    doctor: homeAppointment.doctor,
                  })
                }
                onRebook={() =>
                  navigation.navigate('Schedule', {
                    appointment: homeAppointment,
                  })
                }
              />
            ) : (
              <View style={localStyles.noAppointment}>
                <Ionicons name="calendar-outline" size={25} color="#8A9BC2" />
                <Text style={localStyles.noAppointmentText}>
                  {tr.noAppointments}
                </Text>
              </View>
            )}
          </View>

          <View style={localStyles.doctorsSection}>
            <View style={localStyles.doctorHeader}>
              <Text style={localStyles.sectionTitle}>{tr.available}</Text>

              <TouchableOpacity
                onPress={() => navigation.navigate('Doctors')}
                accessibilityRole="button"
              >
                <Text style={localStyles.seeAll}>{tr.seeAll}</Text>
              </TouchableOpacity>
            </View>

            {filteredDoctors.map(doctor => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                isFavorite={favorites.includes(doctor.id)}
                onFavorite={() => toggleFavorite(doctor.id)}
                onInfo={() => navigation.navigate('DoctorInfo', { doctor })}
              />
            ))}

            {filteredDoctors.length === 0 && (
              <View style={localStyles.emptyContainer}>
                <Ionicons name="search-outline" size={40} color="#AAB8E8" />
                <Text style={localStyles.emptyTitle}>{tr.noDoctors}</Text>
                <Text style={localStyles.emptyDescription}>{tr.trySearch}</Text>
              </View>
            )}
          </View>

          <TouchableOpacity
            style={localStyles.settingsButton}
            onPress={() => navigation.navigate('Settings')}
            accessibilityRole="button"
          >
            <Ionicons name="settings-outline" size={19} color="#64748B" />
            <Text style={localStyles.settingsText}>Settings</Text>
            <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
          </TouchableOpacity>
        </ScrollView>

        <BottomNavigation
          activeTab={activeTab}
          onChange={handleNavigation}
        />
      </View>
    </SafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F5F7FC',
  },
  container: {
    flex: 1,
    backgroundColor: '#F5F7FC',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 25,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  avatar: {
    width: 49,
    height: 49,
    borderRadius: 17,
    backgroundColor: '#365FF5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcome: {
    fontSize: 12,
    color: '#8A96AC',
  },
  userName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#202A44',
    marginTop: 2,
  },
  greeting: {
    fontSize: 11,
    color: '#8995AD',
    marginTop: 3,
  },
  notificationButton: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E9EDF5',
  },
  searchBox: {
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8ECF4',
    marginBottom: 19,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#34446D',
  },
  quickActions: {
    flexDirection: 'row',
    gap: 13,
    marginBottom: 18,
  },
  actionCard: {
    flex: 1,
    minHeight: 142,
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E9EDF5',
    justifyContent: 'space-between',
  },
  actionIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#263452',
    marginTop: 10,
  },
  actionDescription: {
    fontSize: 10,
    color: '#8995AD',
    marginTop: 4,
    marginBottom: 9,
  },
  healthCard: {
    minHeight: 105,
    backgroundColor: '#365FF5',
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    marginBottom: 19,
  },
  healthIcon: {
    width: 49,
    height: 49,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  healthTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  healthDescription: {
    fontSize: 11,
    color: '#E2E9FF',
    marginTop: 5,
    lineHeight: 16,
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 17,
    marginBottom: 19,
    borderWidth: 1,
    borderColor: '#E9EDF5',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#202A44',
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 12,
  },
  timeLabel: {
    fontSize: 11,
    color: '#8995AD',
  },
  todayLabel: {
    fontSize: 12,
    color: '#365FF5',
    fontWeight: '700',
  },
  noAppointment: {
    minHeight: 75,
    backgroundColor: '#F5F7FC',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 9,
    padding: 12,
  },
  noAppointmentText: {
    color: '#7583A8',
    fontSize: 12,
  },
  doctorsSection: {
    marginBottom: 15,
  },
  doctorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  seeAll: {
    fontSize: 12,
    color: '#365FF5',
    fontWeight: '700',
  },
  emptyContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 30,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#365FF5',
    marginTop: 10,
  },
  emptyDescription: {
    fontSize: 12,
    color: '#8996BA',
    marginTop: 5,
  },
  settingsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E9EDF5',
    marginBottom: 12,
  },
  settingsText: {
    flex: 1,
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
});
