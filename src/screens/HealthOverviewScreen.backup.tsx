import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const sections = [
  {
    title: 'Health Check',
    description: 'Symptoms, diagnosis and medical history',
    icon: 'medkit-outline' as const,
    color: '#3978F6',
    items: [
      { title: 'Symptoms', screen: 'Symptoms' },
      { title: 'Diagnosis', screen: 'Diagnosis' },
      { title: 'Medical History', screen: 'MedicalHistory' },
    ],
  },
  {
    title: 'Treatment Center',
    description: 'Treatment plans, medicines and vaccination',
    icon: 'fitness-outline' as const,
    color: '#16A085',
    items: [
      { title: 'Treatment', screen: 'Treatment' },
      { title: 'Medication Tracker', screen: 'MedicationTracker' },
      { title: 'Vaccination', screen: 'Vaccination' },
    ],
  },
  {
    title: 'Medical Records',
    description: 'Tests, results, allergies and documents',
    icon: 'folder-open-outline' as const,
    color: '#8B65D6',
    items: [
      { title: 'Blood Test', screen: 'BloodTest' },
      { title: 'Test Results', screen: 'TestResults' },
      { title: 'Medical Documents', screen: 'MedicalDocuments' },
      { title: 'Allergy', screen: 'Allergy' },
    ],
  },
  {
    title: 'Health Trackers',
    description: 'Monitor your daily health indicators',
    icon: 'analytics-outline' as const,
    color: '#E69A35',
    items: [
      { title: 'Heart Rate', screen: 'HeartRate' },
      { title: 'Blood Pressure', screen: 'BloodPressure' },
      { title: 'Sleep Tracker', screen: 'SleepTracker' },
      { title: 'Water Tracker', screen: 'WaterTracker' },
      { title: 'Weight Tracker', screen: 'WeightTracker' },
      { title: 'Health Goals', screen: 'HealthGoals' },
      { title: 'Health Calendar', screen: 'HealthCalendar' },
    ],
  },
  {
    title: 'Medical Services',
    description: 'Hospitals, pharmacies and insurance',
    icon: 'business-outline' as const,
    color: '#299DA8',
    items: [
      { title: 'Hospitals', screen: 'Hospital' },
      { title: 'Pharmacies', screen: 'Pharmacy' },
      { title: 'Insurance', screen: 'Insurance' },
    ],
  },
  {
    title: 'Emergency Center',
    description: 'Emergency assistance and contacts',
    icon: 'alert-circle-outline' as const,
    color: '#E45B65',
    items: [
      { title: 'Emergency Help', screen: 'Emergency' },
      { title: 'Emergency Contacts', screen: 'EmergencyContacts' },
    ],
  },
];

export default function HealthOverviewScreen({ navigation }: any) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.subtitle}>YOUR PERSONAL HEALTH SPACE</Text>
        <Text style={styles.title}>Health Center</Text>
        <Text style={styles.description}>
          All your health services and information in one place
        </Text>
        <View style={styles.headerBadge}>
          <Ionicons name="shield-checkmark-outline" size={17} color="#FFFFFF" />
          <Text style={styles.headerBadgeText}>Your health matters</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.sectionHeading}>
          <View>
            <Text style={styles.heading}>Explore Sections</Text>
            <Text style={styles.subheading}>Choose a category to get started</Text>
          </View>
          <Text style={styles.count}>06 SECTIONS</Text>
        </View>

        {sections.map((section) => (
          <View style={styles.card} key={section.title}>
            <View style={styles.cardHeader}>
              <View style={[styles.iconBox, { backgroundColor: section.color + '18' }]}>
                <Ionicons name={section.icon} size={25} color={section.color} />
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>{section.title}</Text>
                <Text style={styles.cardDescription}>{section.description}</Text>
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
                  <Text style={styles.itemText}>{item.title}</Text>
                  <Ionicons name="chevron-forward" size={18} color="#91A0B8" />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <View style={styles.note}>
          <Ionicons name="information-circle-outline" size={22} color="#3978F6" />
          <Text style={styles.noteText}>
            Health statistics and records should be updated with your own information.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FC',
  },
  header: {
    backgroundColor: '#2463D9',
    paddingHorizontal: 23,
    paddingTop: 58,
    paddingBottom: 30,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  subtitle: {
    color: '#C9DBFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '800',
    marginTop: 12,
  },
  description: {
    color: '#E1EAFF',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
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
  headerBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    padding: 18,
    paddingBottom: 35,
  },
  sectionHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 17,
  },
  heading: {
    fontSize: 21,
    fontWeight: '800',
    color: '#1C2B45',
  },
  subheading: {
    fontSize: 12,
    color: '#8290A7',
    marginTop: 5,
  },
  count: {
    color: '#3978F6',
    fontSize: 10,
    fontWeight: '800',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    padding: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#EAF0F8',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 13,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInfo: {
    flex: 1,
    marginLeft: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#24334D',
  },
  cardDescription: {
    fontSize: 11,
    color: '#8491A7',
    marginTop: 4,
  },
  numberBadge: {
    backgroundColor: '#F0F4FA',
    minWidth: 27,
    height: 27,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberText: {
    color: '#536681',
    fontSize: 12,
    fontWeight: '800',
  },
  itemList: {
    borderTopWidth: 1,
    borderTopColor: '#EEF2F7',
    paddingTop: 5,
  },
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
  itemText: {
    flex: 1,
    color: '#42516A',
    fontSize: 13,
    fontWeight: '600',
  },
  note: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF1FF',
    padding: 15,
    borderRadius: 14,
    gap: 10,
    marginTop: 3,
  },
  noteText: {
    flex: 1,
    color: '#536A91',
    fontSize: 12,
    lineHeight: 18,
  },
});
