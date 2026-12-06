import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Linking,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';

export default function HospitalDetailsScreen() {
  const { t } = useLanguage();

  const address = 'Almaty, Kazakhstan';

  const callHospital = () => {
    Alert.alert(
      t('hospitalDetailsSamplePhoneTitle'),
      t('hospitalDetailsSamplePhoneMessage')
    );
  };

  const openMap = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

    Linking.openURL(url).catch(() =>
      Alert.alert(
        t('hospitalDetailsErrorTitle'),
        t('hospitalDetailsMapError')
      )
    );
  };

  const details = [
    {
      label: t('hospitalDetailsInstitution'),
      value: t('hospitalDetailsName'),
      icon: 'business-outline',
    },
    {
      label: t('hospitalDetailsCategory'),
      value: t('hospitalDetailsType'),
      icon: 'medical-outline',
    },
    {
      label: t('hospitalDetailsAddress'),
      value: 'Almaty, Kazakhstan',
      icon: 'location-outline',
    },
    {
      label: t('hospitalDetailsHours'),
      value: t('hospitalDetailsOpenAllDay'),
      icon: 'time-outline',
    },
    {
      label: t('hospitalDetailsPhone'),
      value: '+7 727 000 00 00',
      icon: 'call-outline',
    },
    {
      label: t('hospitalDetailsServices'),
      value: t('hospitalDetailsServicesValue'),
      icon: 'heart-outline',
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {t('hospitalDetailsTitle')}
        </Text>
        <Text style={styles.subtitle}>
          {t('hospitalDetailsSubtitle')}
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.hospitalCard}>
          <View style={styles.mainIcon}>
            <Ionicons name="business" size={36} color="#FFFFFF" />
          </View>

          <Text style={styles.hospitalName}>
            {t('hospitalDetailsName')}
          </Text>

          <View style={styles.ratingBox}>
            <Ionicons name="star" size={17} color="#E9A832" />
            <Text style={styles.rating}>4.8 / 5.0</Text>
          </View>

          <Text style={styles.ratingLabel}>
            {t('hospitalDetailsRating')}
          </Text>

          <Text style={styles.hospitalType}>
            {t('hospitalDetailsType')}
          </Text>

          <View style={styles.status}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>
              {t('hospitalDetailsOpenAllDay')}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          {t('hospitalDetailsMainInfo')}
        </Text>

        <View style={styles.detailsCard}>
          {details.map((item, index) => (
            <View key={index}>
              <View style={styles.detailRow}>
                <View style={styles.detailIcon}>
                  <Ionicons
                    name={item.icon as any}
                    size={20}
                    color="#269B78"
                  />
                </View>
                <View style={styles.detailText}>
                  <Text style={styles.label}>{item.label}</Text>
                  <Text style={styles.value}>{item.value}</Text>
                </View>
              </View>
              {index !== details.length - 1 && (
                <View style={styles.divider} />
              )}
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>
          {t('hospitalDetailsContact')}
        </Text>

        <View style={styles.actionsCard}>
          <Pressable
            style={styles.actionButton}
            onPress={callHospital}
          >
            <Ionicons name="call" size={21} color="#FFFFFF" />
            <Text style={styles.actionText}>
              {t('hospitalDetailsCall')}
            </Text>
          </Pressable>

          <Pressable
            style={styles.mapButton}
            onPress={openMap}
          >
            <Ionicons name="location" size={21} color="#269B78" />
            <Text style={styles.mapText}>
              {t('hospitalDetailsMap')}
            </Text>
          </Pressable>
        </View>

        <View style={styles.infoCard}>
          <Ionicons
            name="information-circle-outline"
            size={23}
            color="#269B78"
          />
          <Text style={styles.infoText}>
            {t('hospitalDetailsSampleNotice')}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F9F7',
  },
  header: {
    backgroundColor: '#269B78',
    padding: 25,
    paddingTop: 55,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#D5F5E8',
    fontSize: 14,
    marginTop: 8,
  },
  content: {
    padding: 20,
  },
  hospitalCard: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 25,
  },
  mainIcon: {
    width: 70,
    height: 70,
    borderRadius: 20,
    backgroundColor: '#269B78',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  hospitalName: {
    color: '#263B35',
    fontSize: 19,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF6E4',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 12,
    marginTop: 12,
  },
  rating: {
    color: '#A87519',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  ratingLabel: {
    color: '#8A9D95',
    fontSize: 11,
    marginTop: 5,
  },
  hospitalType: {
    color: '#8A9D95',
    fontSize: 13,
    marginTop: 10,
    textAlign: 'center',
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    backgroundColor: '#E5F5EF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#269B78',
    marginRight: 7,
  },
  statusText: {
    color: '#269B78',
    fontSize: 12,
    fontWeight: '600',
  },
  sectionTitle: {
    color: '#263B35',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  detailsCard: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 17,
    borderRadius: 16,
    marginBottom: 25,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  detailIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#E5F5EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  detailText: {
    flex: 1,
  },
  label: {
    color: '#8A9D95',
    fontSize: 12,
  },
  value: {
    color: '#263B35',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 5,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEF2F0',
  },
  actionsCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 16,
    gap: 10,
  },
  actionButton: {
    backgroundColor: '#269B78',
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  actionText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  mapButton: {
    backgroundColor: '#E5F5EF',
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  mapText: {
    color: '#269B78',
    fontWeight: 'bold',
    fontSize: 15,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E5F5EF',
    padding: 15,
    borderRadius: 14,
    marginTop: 18,
    marginBottom: 25,
  },
  infoText: {
    flex: 1,
    color: '#47665B',
    fontSize: 12,
    marginLeft: 10,
    lineHeight: 18,
  },
});
