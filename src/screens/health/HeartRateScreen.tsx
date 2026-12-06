import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';

export default function HeartRateScreen() {
  const { t } = useLanguage();

  const readings = [
    {
      id: 'morning',
      title: t('heartScreenMorning'),
      time: '08:00',
      value: '72 bpm',
      icon: 'sunny-outline' as const,
    },
    {
      id: 'afternoon',
      title: t('heartScreenAfternoon'),
      time: '13:00',
      value: '76 bpm',
      icon: 'time-outline' as const,
    },
    {
      id: 'evening',
      title: t('heartScreenEvening'),
      time: '20:00',
      value: '74 bpm',
      icon: 'moon-outline' as const,
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('heartScreenTitle')}</Text>
        <Text style={styles.subtitle}>{t('heartScreenSubtitle')}</Text>
        <Text style={styles.description}>
          {t('heartScreenDescription')}
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.mainCard}>
          <Ionicons name="heart" size={45} color="#E85D75" />
          <Text style={styles.currentLabel}>{t('heartScreenCurrent')}</Text>
          <Text style={styles.heartRate}>76</Text>
          <Text style={styles.unit}>{t('heartScreenUnit')}</Text>
          <View style={styles.status}>
            <Text style={styles.statusText}>{t('heartScreenNormal')}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          {t('heartScreenHistory')}
        </Text>

        {readings.map((reading) => (
          <View style={styles.card} key={reading.id}>
            <Ionicons name={reading.icon} size={25} color="#269B78" />
            <View style={styles.info}>
              <Text style={styles.cardTitle}>{reading.title}</Text>
              <Text style={styles.cardText}>{reading.time}</Text>
            </View>
            <Text style={styles.value}>{reading.value}</Text>
          </View>
        ))}

        <View style={styles.tipCard}>
          <Ionicons
            name="information-circle-outline"
            size={25}
            color="#269B78"
          />
          <Text style={styles.tip}>
            {t('heartScreenSampleNotice')}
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
  title: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#D5F5E8',
    fontSize: 17,
    marginTop: 8,
  },
  description: {
    color: '#E5F8EF',
    fontSize: 14,
    marginTop: 8,
  },
  content: {
    padding: 20,
  },
  mainCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 30,
    alignItems: 'center',
    marginBottom: 25,
  },
  currentLabel: {
    fontSize: 13,
    color: '#789087',
    marginTop: 12,
  },
  heartRate: {
    fontSize: 55,
    fontWeight: 'bold',
    color: '#263B35',
    marginTop: 5,
  },
  unit: {
    fontSize: 15,
    color: '#789087',
  },
  status: {
    backgroundColor: '#E5F5EF',
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 20,
    marginTop: 18,
  },
  statusText: {
    color: '#269B78',
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#263B35',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#263B35',
  },
  cardText: {
    fontSize: 13,
    color: '#789087',
    marginTop: 4,
  },
  value: {
    color: '#269B78',
    fontWeight: 'bold',
  },
  tipCard: {
    backgroundColor: '#E5F5EF',
    borderRadius: 15,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  tip: {
    flex: 1,
    color: '#47665B',
    fontSize: 13,
    marginLeft: 12,
    lineHeight: 19,
  },
});
