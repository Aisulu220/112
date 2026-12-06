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
import { homeStyles as styles } from '../../styles/homeStyles';
import { useLanguage } from '../../context/LanguageContext';

const homeTranslations = {
  en: {
    welcome: 'Hi, Welcome Back',
    doctors: 'Doctors',
    favorite: 'Favorite',
    search: 'Search doctors...',
    healthCenter: 'Health Center',
    healthDescription: 'Your health tools and medical records',
    schedule: 'Your Schedule',
    today: 'Today',
    available: 'Available Doctors',
    seeAll: 'See all',
    noAppointments: 'No upcoming appointments',
    noDoctors: 'No doctors found',
    trySearch: 'Try searching with another name',
  },
  ru: {
    welcome: 'С возвращением!',
    doctors: 'Врачи',
    favorite: 'Избранное',
    search: 'Поиск врачей...',
    healthCenter: 'Центр здоровья',
    healthDescription: 'Ваши медицинские инструменты и записи',
    schedule: 'Ваше расписание',
    today: 'Сегодня',
    available: 'Доступные врачи',
    seeAll: 'Все',
    noAppointments: 'Нет предстоящих записей',
    noDoctors: 'Врачи не найдены',
    trySearch: 'Попробуйте другое имя',
  },
  kk: {
    welcome: 'Қайта оралғаныңызға қуаныштымыз!',
    doctors: 'Дәрігерлер',
    favorite: 'Таңдаулылар',
    search: 'Дәрігерлерді іздеу...',
    healthCenter: 'Денсаулық орталығы',
    healthDescription: 'Денсаулық құралдары мен медициналық жазбалар',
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
  const tr = homeTranslations[language] || homeTranslations.en;

  const [appointments] = useAppointments();

  const [selectedDate, setSelectedDate] = useState('11');
  const [favorites, setFavorites] = useState<number[]>([1]);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('Home');

  const getAppointmentDay = (date: string) => {
    const match = date.match(/\b(\d{1,2})\b/);
    return match ? String(Number(match[1])) : '';
  };

  const homeAppointments = appointments.filter(
    item =>
      item.status === 'Upcoming' &&
      getAppointmentDay(item.date) === selectedDate
  );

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
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.profile}>
            <View style={styles.userAvatar}>
              <Ionicons name="person" size={25} color="#FFFFFF" />
            </View>

            <View>
              <Text style={styles.welcome}>{tr.welcome}</Text>
              <Text style={styles.userName}>John Doe</Text>
            </View>
          </View>

          <View style={styles.headerIcons}>
            <TouchableOpacity
              style={styles.roundButton}
              onPress={() => navigation.navigate('NotificationSettings')}
              accessibilityRole="button"
              accessibilityLabel="Notifications"
            >
              <Ionicons
                name="notifications-outline"
                size={21}
                color="#365FF5"
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.roundButton}
              onPress={() => navigation.navigate('Settings')}
              accessibilityRole="button"
              accessibilityLabel="Settings"
            >
              <Ionicons
                name="settings-outline"
                size={21}
                color="#34446D"
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.searchSection}>
          <TouchableOpacity
            style={styles.shortcut}
            onPress={() => navigation.navigate('Doctors')}
            accessibilityRole="button"
          >
            <Ionicons name="medkit-outline" size={21} color="#7593FF" />
            <Text style={styles.shortcutText}>{tr.doctors}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.shortcut}
            onPress={() => navigation.navigate('FavoriteDoctors')}
            accessibilityRole="button"
          >
            <Ionicons name="heart-outline" size={21} color="#7593FF" />
            <Text style={styles.shortcutText}>{tr.favorite}</Text>
          </TouchableOpacity>

          <View style={styles.searchBox}>
            <Ionicons name="options-outline" size={19} color="#53658C" />

            <TextInput
              placeholder={tr.search}
              placeholderTextColor="#8996BA"
              style={styles.searchInput}
              value={search}
              onChangeText={setSearch}
              autoCapitalize="none"
              returnKeyType="search"
            />

            {search.length > 0 ? (
              <TouchableOpacity
                onPress={() => setSearch('')}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
              >
                <Ionicons name="close-circle" size={20} color="#7593FF" />
              </TouchableOpacity>
            ) : (
              <Ionicons name="search-outline" size={21} color="#7593FF" />
            )}
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          <TouchableOpacity
            onPress={() => navigation.navigate('HealthOverview')}
            style={{
              backgroundColor: '#EEF3FF',
              padding: 18,
              borderRadius: 18,
              marginBottom: 22,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
            accessibilityRole="button"
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View
                style={{
                  backgroundColor: '#FFFFFF',
                  padding: 12,
                  borderRadius: 14,
                }}
              >
                <Ionicons name="medkit-outline" size={25} color="#365FF5" />
              </View>

              <View>
                <Text style={{ color: '#24345B', fontSize: 16, fontWeight: '700' }}>
                  {tr.healthCenter}
                </Text>
                <Text style={{ color: '#7181A5', fontSize: 12, marginTop: 4 }}>
                  {tr.healthDescription}
                </Text>
              </View>
            </View>

            <Ionicons
              name="arrow-forward-circle"
              size={27}
              color="#365FF5"
            />
          </TouchableOpacity>

          <View style={styles.dateSection}>
            <Text style={styles.sectionTitle}>{tr.schedule}</Text>

            <DateSelector
              selectedDate={selectedDate}
              onSelect={setSelectedDate}
            />
          </View>

          <View style={styles.appointmentSection}>
            <View style={styles.appointmentHeader}>
              <Text style={styles.timeLabel}>9 AM</Text>
              <Text style={styles.todayLabel}>
                {selectedDate} - {tr.today}
              </Text>
            </View>

            {homeAppointments.length > 0 ? (
              homeAppointments.map(appointment => (
                <View style={styles.timeLine} key={appointment.id}>
                  <Text style={styles.time}>{appointment.time}</Text>

                  <AppointmentCard
                    item={appointment}
                    onDetails={() =>
                      navigation.navigate('UpcomingAppointment')
                    }
                    onCancel={() =>
                      navigation.navigate('CancelAppointment', {
                        appointment,
                      })
                    }
                    onReview={() =>
                      navigation.navigate('Review', {
                        doctor: appointment.doctor,
                      })
                    }
                    onRebook={() =>
                      navigation.navigate('Schedule', {
                        appointment,
                      })
                    }
                  />
                </View>
              ))
            ) : (
              <View style={styles.timeLine}>
                <Text style={styles.time}>10 AM</Text>
                <Text style={{ color: '#777', padding: 16 }}>
                  {tr.noAppointments}
                </Text>
              </View>
            )}

            <View style={styles.timeRow}>
              <Text style={styles.time}>11 AM</Text>
              <View style={styles.dottedLine} />
            </View>

            <View style={styles.timeRow}>
              <Text style={styles.time}>12 PM</Text>
              <View style={styles.dottedLine} />
            </View>
          </View>

          <View style={styles.doctorsSection}>
            <View style={styles.doctorSectionHeader}>
              <Text style={styles.sectionTitle}>{tr.available}</Text>

              <TouchableOpacity
                onPress={() => navigation.navigate('Doctors')}
                accessibilityRole="button"
              >
                <Text style={styles.seeAll}>{tr.seeAll}</Text>
              </TouchableOpacity>
            </View>

            {filteredDoctors.map(doctor => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                isFavorite={favorites.includes(doctor.id)}
                onFavorite={() => toggleFavorite(doctor.id)}
                onInfo={() =>
                  navigation.navigate('DoctorInfo', { doctor })
                }
              />
            ))}

            {filteredDoctors.length === 0 && (
              <View style={localStyles.emptyContainer}>
                <Ionicons
                  name="search-outline"
                  size={40}
                  color="#AAB8E8"
                />

                <Text style={localStyles.emptyTitle}>
                  {tr.noDoctors}
                </Text>

                <Text style={localStyles.emptyDescription}>
                  {tr.trySearch}
                </Text>
              </View>
            )}
          </View>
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
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 35,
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
});