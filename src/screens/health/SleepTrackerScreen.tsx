import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';

export default function SleepTrackerScreen() {
  const { t } = useLanguage();

  const week = [
    { day: 'sleepMonday', hours: 7 },
    { day: 'sleepTuesday', hours: 8 },
    { day: 'sleepWednesday', hours: 6 },
    { day: 'sleepThursday', hours: 7 },
    { day: 'sleepFriday', hours: 9 },
    { day: 'sleepSaturday', hours: 8 },
    { day: 'sleepSunday', hours: 7 },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {t('sleepScreenTitle')}
        </Text>

        <Text style={styles.subtitle}>
          {t('sleepScreenSubtitle')}
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.mainCard}>
          <View style={styles.moonIcon}>
            <Ionicons name="moon" size={35} color="#FFFFFF" />
          </View>

          <Text style={styles.mainLabel}>
            {t('sleepTodayDuration')}
          </Text>

          <Text style={styles.hours}>
            {t('sleepDurationValue')}
          </Text>

          <Text style={styles.mainDescription}>
            {t('sleepGoodResult')}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          {t('sleepWeeklyStats')}
        </Text>

        <View style={styles.chartCard}>
          <View style={styles.chart}>
            {week.map((item) => (
              <View style={styles.barColumn} key={item.day}>
                <Text style={styles.barValue}>
                  {item.hours}{t('sleepHoursUnit')}
                </Text>

                <View style={styles.barBackground}>
                  <View
                    style={[
                      styles.bar,
                      { height: `${(item.hours / 10) * 100}%` },
                    ]}
                  />
                </View>

                <Text style={styles.dayLabel}>
                  {t(item.day as any)}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          {t('sleepInformation')}
        </Text>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Ionicons name="bed-outline" size={23} color="#269B78" />
            </View>

            <View style={styles.infoText}>
              <Text style={styles.infoTitle}>
                {t('sleepBedtime')}
              </Text>

              <Text style={styles.infoValue}>22:30</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Ionicons name="sunny-outline" size={23} color="#E9A832" />
            </View>

            <View style={styles.infoText}>
              <Text style={styles.infoTitle}>
                {t('sleepWakeup')}
              </Text>

              <Text style={styles.infoValue}>06:00</Text>
            </View>
          </View>
        </View>

        <View style={styles.tipCard}>
          <Ionicons name="bulb-outline" size={23} color="#269B78" />

          <Text style={styles.tipText}>
            {t('sleepTip')}
          </Text>
        </View>

        <View style={styles.notice}>
          <Ionicons
            name="information-circle-outline"
            size={21}
            color="#269B78"
          />

          <Text style={styles.noticeText}>
            {t('sleepSampleNotice')}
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
  contentContainer: {
    paddingBottom: 20,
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
  mainCard: {
    backgroundColor: '#269B78',
    padding: 25,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 25,
  },
  moonIcon: {
    width: 65,
    height: 65,
    borderRadius: 22,
    backgroundColor: '#52B797',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  mainLabel: {
    color: '#D5F5E8',
    fontSize: 14,
    textAlign: 'center',
  },
  hours: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 8,
    textAlign: 'center',
  },
  mainDescription: {
    color: '#E5F8EF',
    fontSize: 13,
    marginTop: 8,
  },
  sectionTitle: {
    color: '#263B35',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  chartCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 16,
    marginBottom: 25,
  },
  chart: {
    height: 180,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: '100%',
  },
  barValue: {
    color: '#47665B',
    fontSize: 11,
    marginBottom: 7,
  },
  barBackground: {
    height: 125,
    width: 23,
    backgroundColor: '#E5F5EF',
    borderRadius: 10,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  bar: {
    width: '100%',
    backgroundColor: '#269B78',
    borderRadius: 10,
  },
  dayLabel: {
    color: '#8A9D95',
    fontSize: 12,
    marginTop: 8,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  infoIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: '#E5F5EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: {
    marginLeft: 12,
  },
  infoTitle: {
    color: '#8A9D95',
    fontSize: 12,
  },
  infoValue: {
    color: '#263B35',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEF2F0',
    marginVertical: 10,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E5F5EF',
    padding: 15,
    borderRadius: 14,
    marginTop: 18,
    marginBottom: 12,
    gap: 10,
  },
  tipText: {
    flex: 1,
    color: '#47665B',
    fontSize: 12,
    lineHeight: 18,
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 14,
    gap: 10,
  },
  noticeText: {
    flex: 1,
    color: '#536A61',
    fontSize: 11,
    lineHeight: 17,
  },
});
