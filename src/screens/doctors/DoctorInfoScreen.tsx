import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';

import DoctorHeader from '../../components/doctors/DoctorHeader';
import BottomNavigation from '../../components/navigation/BottomNavigation';
import { useLanguage } from '../../context/LanguageContext';
import { doctorStyles as styles } from '../../styles/doctorStyles';

export default function DoctorInfoScreen({ route, navigation }: any) {
  const { t } = useLanguage();

  const doctor = {
    name: 'Dr. Alexander Bennett, Ph.D.',
    specialty: 'Dermato-Genetics',
    rating: '4.5',
    reviews: '40',
    avatar: 'AB',
    color: '#B5C9D5',
    ...(route?.params?.doctor ?? {}),
  };

  const openChat = () => {
    navigation?.navigate?.('Chat');
  };

  const openFavorites = () => {
    navigation?.navigate?.('FavoriteDoctors');
  };

  const bookAppointment = () => {
    navigation?.navigate?.('Calendar', { doctor });
  };

  const showCallUnavailable = () => {
    Alert.alert(
      t('callUnavailableTitle'),
      t('callUnavailableMessage')
    );
  };

  return (
    <View style={styles.container}>
      <DoctorHeader
        title={t('doctorInfo')}
        onBack={() => navigation?.goBack?.()}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.profileTop}>
            <View
              style={[
                styles.profileAvatar,
                { backgroundColor: doctor.color || '#B5C9D5' },
              ]}
            >
              <Text style={styles.avatarText}>
                {doctor.avatar || 'DR'}
              </Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.profileName}>
                {doctor.name}
              </Text>

              <Text style={styles.description}>
                {doctor.specialty}
              </Text>

              <View
                style={{
                  backgroundColor: '#365FF5',
                  borderRadius: 12,
                  padding: 5,
                  alignSelf: 'flex-start',
                  marginTop: 7,
                }}
              >
                <Text style={{ color: '#FFFFFF', fontSize: 11 }}>
                  ⭐ {doctor.rating} · {doctor.reviews} {t('reviewsLabel')}
                </Text>
              </View>
            </View>
          </View>

          <View style={{ flexDirection: 'row', gap: 8, marginTop: 14 }}>
            <TouchableOpacity
              style={{
                backgroundColor: '#365FF5',
                borderRadius: 15,
                padding: 9,
                flex: 1,
                alignItems: 'center',
              }}
              onPress={openChat}
              accessibilityRole="button"
              accessibilityLabel={t('message')}
            >
              <Text style={{ color: '#FFFFFF', fontSize: 10 }}>
                {t('message')}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                backgroundColor: '#365FF5',
                borderRadius: 15,
                padding: 9,
                flex: 1,
                alignItems: 'center',
              }}
              onPress={showCallUnavailable}
              accessibilityRole="button"
              accessibilityLabel={t('call')}
            >
              <Text style={{ color: '#FFFFFF', fontSize: 10 }}>
                {t('call')}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                backgroundColor: '#365FF5',
                borderRadius: 15,
                padding: 9,
                flex: 1,
                alignItems: 'center',
              }}
              onPress={openFavorites}
              accessibilityRole="button"
              accessibilityLabel={t('favorites')}
            >
              <Text style={{ color: '#FFFFFF', fontSize: 10 }}>
                {t('favorites')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>{t('about')}</Text>
        <View style={{ paddingHorizontal: 17 }}>
          <Text style={styles.description}>
            {t('doctorAboutText')}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>{t('careerPath')}</Text>
        <View style={{ paddingHorizontal: 17 }}>
          <Text style={styles.description}>
            {t('educationText')}
          </Text>
          <Text style={styles.description}>
            {t('experienceText')}
          </Text>
          <Text style={styles.description}>
            {t('developmentText')}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>{t('highlights')}</Text>
        <View style={{ paddingHorizontal: 17 }}>
          <Text style={styles.description}>
            • {t('highlightOne')}
          </Text>
          <Text style={styles.description}>
            • {t('highlightTwo')}
          </Text>
          <Text style={styles.description}>
            • {t('highlightThree')}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.blueButton, { marginHorizontal: 17 }]}
          onPress={bookAppointment}
          accessibilityRole="button"
          accessibilityLabel={t('bookAppointment')}
        >
          <Text style={styles.buttonText}>
            {t('bookAppointment')}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <BottomNavigation
        activeTab="Home"
        onChange={(tab) => navigation?.navigate?.(tab)}
      />
    </View>
  );
}
