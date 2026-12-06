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

export default function DiagnosisDetailsScreen({ navigation }: any) {
  const { t } = useLanguage();

  const symptoms = ['Cough', 'Sore throat', 'Runny nose'];

  const recommendations = [
    { title: t('diagnosisFluids'), icon: 'water-outline' as const },
    { title: t('diagnosisRest'), icon: 'bed-outline' as const },
    { title: t('diagnosisAdvice'), icon: 'medical-outline' as const },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.subtitle}>{t('diagnosisSubtitle')}</Text>
        <Text style={styles.title}>{t('diagnosisDetailsTitle')}</Text>
        <Text style={styles.description}>
          {t('diagnosisDescription')}
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.mainCard}>
          <View style={styles.iconBox}>
            <Ionicons name="medical-outline" size={35} color="#269B78" />
          </View>
          <Text style={styles.diagnosisTitle}>{t('diagnosisCold')}</Text>
          <Text style={styles.status}>{t('diagnosisSample')}</Text>
          <Text style={styles.cardDescription}>
            {t('diagnosisColdDescription')}
          </Text>
        </View>

        <Text style={styles.heading}>{t('diagnosisInformation')}</Text>

        <View style={styles.infoCard}>
          <Text style={styles.label}>{t('diagnosisDate')}</Text>
          <Text style={styles.value}>November 20, 2026</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>{t('diagnosisDoctor')}</Text>
          <Text style={styles.value}>Dr. Sarah Wilson</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>{t('diagnosisSymptoms')}</Text>
          <View style={styles.symptomList}>
            {symptoms.map((item) => (
              <View style={styles.symptomTag} key={item}>
                <Text style={styles.symptomText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        <Text style={styles.heading}>{t('diagnosisRecommendations')}</Text>

        {recommendations.map((item, index) => (
          <View style={styles.recommendation} key={index}>
            <Ionicons name={item.icon} size={23} color="#269B78" />
            <Text style={styles.recommendationText}>{item.title}</Text>
            <Ionicons
              name="checkmark-circle-outline"
              size={20}
              color="#269B78"
            />
          </View>
        ))}

        <View style={styles.warning}>
          <Ionicons name="alert-circle-outline" size={23} color="#D68B27" />
          <Text style={styles.warningText}>{t('diagnosisWarning')}</Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.85}
          onPress={() => navigation?.navigate?.('Treatment')}
          accessibilityRole="button"
        >
          <Ionicons name="clipboard-outline" size={21} color="#FFFFFF" />
          <Text style={styles.buttonText}>
            {t('diagnosisTreatmentPlan')}
          </Text>
          <Ionicons name="arrow-forward" size={19} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F9F7' },
  header: {
    backgroundColor: '#269B78',
    padding: 25,
    paddingTop: 55,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  subtitle: { color: '#D5F5E8', fontSize: 12, fontWeight: 'bold' },
  title: { color: '#FFFFFF', fontSize: 27, fontWeight: 'bold', marginTop: 12 },
  description: { color: '#E5F8EF', marginTop: 8, fontSize: 14 },
  content: { padding: 20 },
  mainCard: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 25,
    elevation: 2,
  },
  iconBox: {
    width: 70,
    height: 70,
    borderRadius: 20,
    backgroundColor: '#E5F5EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  diagnosisTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#263B35',
    marginTop: 14,
  },
  status: {
    color: '#269B78',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 7,
  },
  cardDescription: {
    fontSize: 13,
    color: '#777777',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 20,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#263B35',
    marginBottom: 15,
    marginTop: 5,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 1,
  },
  label: { fontSize: 12, color: '#888888' },
  value: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#263B35',
    marginTop: 6,
  },
  symptomList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  symptomTag: {
    backgroundColor: '#E5F5EF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  symptomText: { color: '#269B78', fontSize: 12, fontWeight: '600' },
  recommendation: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    gap: 12,
    elevation: 1,
  },
  recommendationText: { flex: 1, fontSize: 13, color: '#47665B' },
  warning: {
    flexDirection: 'row',
    backgroundColor: '#FFF5E5',
    padding: 15,
    borderRadius: 14,
    gap: 10,
    marginTop: 12,
  },
  warningText: { flex: 1, fontSize: 12, color: '#795B32', lineHeight: 19 },
  button: {
    backgroundColor: '#269B78',
    padding: 17,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    flex: 1,
    marginLeft: 10,
  },
});
