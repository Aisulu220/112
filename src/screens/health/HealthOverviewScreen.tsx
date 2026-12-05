import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';

const sections = [
  {
    title: 'healthCheck' as const,
    description: 'healthCheckDesc' as const,
    icon: 'medkit-outline' as const,
    color: '#3978F6',
    items: [
      { title: 'symptoms' as const, screen: 'Symptoms' },
      { title: 'diagnosis' as const, screen: 'Diagnosis' },
      { title: 'medicalHistory' as const, screen: 'MedicalHistory' },
    ],
  },
  {
    title: 'treatmentCenter' as const,
    description: 'treatmentCenterDesc' as const,
    icon: 'fitness-outline' as const,
    color: '#16A085',
    items: [
      { title: 'treatment' as const, screen: 'Treatment' },
      { title: 'medicationTracker' as const, screen: 'MedicationTracker' },
      { title: 'vaccination' as const, screen: 'Vaccination' },
      { title: 'prescription' as const, screen: 'Prescription' },
    ],
  },
  {
    title: 'medicalRecords' as const,
    description: 'medicalRecordsDesc' as const,
    icon: 'folder-open-outline' as const,
    color: '#8B65D6',
    items: [
      { title: 'bloodTest' as const, screen: 'BloodTest' },
      { title: 'testResults' as const, screen: 'TestResults' },
      { title: 'medicalDocuments' as const, screen: 'MedicalDocuments' },
      { title: 'allergy' as const, screen: 'Allergy' },
      { title: 'labResults' as const, screen: 'LabResults' },
    ],
  },
  {
    title: 'healthTrackers' as const,
    description: 'healthTrackersDesc' as const,
    icon: 'analytics-outline' as const,
    color: '#E69A35',
    items: [
      { title: 'heartRate' as const, screen: 'HeartRate' },
      { title: 'bloodPressure' as const, screen: 'BloodPressure' },
      { title: 'sleepTracker' as const, screen: 'SleepTracker' },
      { title: 'waterTracker' as const, screen: 'WaterTracker' },
      { title: 'weightTracker' as const, screen: 'WeightTracker' },
      { title: 'healthGoals' as const, screen: 'HealthGoals' },
      { title: 'healthCalendar' as const, screen: 'HealthCalendar' },
      { title: 'wellnessTips' as const, screen: 'WellnessTips' },
    ],
  },
  {
    title: 'medicalServices' as const,
    description: 'medicalServicesDesc' as const,
    icon: 'business-outline' as const,
    color: '#299DA8',
    items: [
      { title: 'hospitals' as const, screen: 'Hospital' },
      { title: 'pharmacies' as const, screen: 'Pharmacy' },
      { title: 'insurance' as const, screen: 'Insurance' },
      { title: 'clinicLocations' as const, screen: 'ClinicLocations' },
    ],
  },
  {
    title: 'emergencyCenter' as const,
    description: 'emergencyCenterDesc' as const,
    icon: 'alert-circle-outline' as const,
    color: '#E45B65',
    items: [
      { title: 'emergencyHelp' as const, screen: 'Emergency' },
      { title: 'emergencyContacts' as const, screen: 'EmergencyContacts' },
    ],
  },
];

export default function HealthOverviewScreen({ navigation }: any) {
  const { t } = useLanguage();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.subtitle}>{t('healthSubtitle')}</Text>
        <Text style={styles.title}>{t('healthTitle')}</Text>
        <Text style={styles.description}>{t('healthDescription')}</Text>
        <View style={styles.headerBadge}>
          <Ionicons name="shield-checkmark-outline" size={17} color="#FFFFFF" />
          <Text style={styles.headerBadgeText}>{t('healthPromise')}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.sectionHeading}>
          <View>
            <Text style={styles.heading}>{t('exploreSections')}</Text>
            <Text style={styles.subheading}>{t('chooseCategory')}</Text>
          </View>
          <Text style={styles.count}>{t('sectionsCount')}</Text>
        </View>

        {sections.map((section) => (
          <View style={styles.card} key={section.title}>
            <View style={styles.cardHeader}>
              <View style={[styles.iconBox, { backgroundColor: section.color + '18' }]}>
                <Ionicons name={section.icon} size={25} color={section.color} />
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>{t(section.title)}</Text>
                <Text style={styles.cardDescription}>{t(section.description)}</Text>
              </View>
              <View style={styles.numberBadge}>
                <Text style={styles.numberText}>{section.items.length}</Text>
              </View>
            </View>

            <View style={styles.itemList}>
              {section.items.map((item) => (
                <TouchableOpacity
                  key={item.screen}
                  style={styles.item}
                  activeOpacity={0.7}
                  onPress={() => navigation.navigate(item.screen)}
                >
                  <View style={styles.itemDot} />
                  <Text style={styles.itemText}>{t(item.title)}</Text>
                  <Ionicons name="chevron-forward" size={18} color="#91A0B8" />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <View style={styles.note}>
          <Ionicons name="information-circle-outline" size={22} color="#3978F6" />
          <Text style={styles.noteText}>{t('healthNote')}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F7FC' },
  header: {
    backgroundColor: '#2463D9',
    paddingHorizontal: 23,
    paddingTop: 58,
    paddingBottom: 30,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  subtitle: { color: '#C9DBFF', fontSize: 11, fontWeight: '800', letterSpacing: 1.4 },
  title: { color: '#FFFFFF', fontSize: 30, fontWeight: '800', marginTop: 12 },
  description: { color: '#E1EAFF', fontSize: 14, lineHeight: 21, marginTop: 8 },
  headerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF25',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 20,
    gap: 7,
  },
  headerBadgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  content: { padding: 18, paddingBottom: 35 },
  sectionHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 17,
  },
  heading: { fontSize: 21, fontWeight: '800', color: '#1C2B45' },
  subheading: { fontSize: 12, color: '#8290A7', marginTop: 5 },
  count: { color: '#3978F6', fontSize: 10, fontWeight: '800' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    padding: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#EAF0F8',
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 13 },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInfo: { flex: 1, marginLeft: 12 },
  cardTitle: { fontSize: 16, fontWeight: '800', color: '#24334D' },
  cardDescription: { fontSize: 11, color: '#8491A7', marginTop: 4 },
  numberBadge: {
    backgroundColor: '#F0F4FA',
    minWidth: 27,
    height: 27,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberText: { color: '#536681', fontSize: 12, fontWeight: '800' },
  itemList: { borderTopWidth: 1, borderTopColor: '#EEF2F7', paddingTop: 5 },
  item: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F2F5F9',
  },
  itemDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#8AA9E8',
    marginRight: 11,
  },
  itemText: { flex: 1, color: '#42516A', fontSize: 13, fontWeight: '600' },
  note: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF1FF',
    padding: 15,
    borderRadius: 14,
    gap: 10,
    marginTop: 3,
  },
  noteText: { flex: 1, color: '#536A91', fontSize: 12, lineHeight: 18 },
});