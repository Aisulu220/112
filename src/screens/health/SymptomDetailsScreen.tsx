import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useLanguage } from '../../context/LanguageContext';

const symptomContent: Record<string, { title: string; description: string; causes: string; care: string; icon: keyof typeof Ionicons.glyphMap }> = {
  headache: {
    title: 'symptomHeadacheTitle',
    description: 'symptomHeadacheDescription',
    causes: 'symptomHeadacheCauses',
    care: 'symptomHeadacheCare',
    icon: 'medical-outline',
  },
  fever: {
    title: 'symptomFeverTitle',
    description: 'symptomFeverDescription',
    causes: 'symptomFeverCauses',
    care: 'symptomFeverCare',
    icon: 'thermometer-outline',
  },
  cough: {
    title: 'symptomCoughTitle',
    description: 'symptomCoughDescription',
    causes: 'symptomCoughCauses',
    care: 'symptomCoughCare',
    icon: 'fitness-outline',
  },
  fatigue: {
    title: 'symptomFatigueTitle',
    description: 'symptomFatigueDescription',
    causes: 'symptomFatigueCauses',
    care: 'symptomFatigueCare',
    icon: 'bed-outline',
  },
  nausea: {
    title: 'symptomNauseaTitle',
    description: 'symptomNauseaDescription',
    causes: 'symptomNauseaCauses',
    care: 'symptomNauseaCare',
    icon: 'sad-outline',
  },
};

export default function SymptomDetailsScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { t } = useLanguage();

  const symptomId = route.params?.symptomId || 'headache';
  const symptom = symptomContent[symptomId] || symptomContent.headache;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.75}
        >
          <Ionicons name="arrow-back" size={23} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.subtitle}>{t('symptomsEyebrow')}</Text>
        <Text style={styles.title}>{t('symptomDetailsTitle')}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.mainCard}>
          <View style={styles.iconBox}>
            <Ionicons name={symptom.icon} size={32} color="#269B78" />
          </View>
          <Text style={styles.symptomTitle}>{t(symptom.title as any)}</Text>
          <Text style={styles.description}>{t(symptom.description as any)}</Text>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.sectionHeading}>
            <Ionicons name="help-circle-outline" size={23} color="#269B78" />
            <Text style={styles.sectionTitle}>{t('symptomCauses')}</Text>
          </View>
          <Text style={styles.bodyText}>{t(symptom.causes as any)}</Text>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.sectionHeading}>
            <Ionicons name="heart-outline" size={23} color="#269B78" />
            <Text style={styles.sectionTitle}>{t('symptomCare')}</Text>
          </View>
          <Text style={styles.bodyText}>{t(symptom.care as any)}</Text>
        </View>

        <View style={styles.warningCard}>
          <Ionicons name="alert-circle-outline" size={23} color="#C47B20" />
          <Text style={styles.warningText}>{t('symptomWarning')}</Text>
        </View>

        <Text style={styles.disclaimer}>{t('symptomDisclaimer')}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F9F7' },
  contentContainer: { paddingBottom: 25 },
  header: {
    backgroundColor: '#269B78',
    padding: 25,
    paddingTop: 55,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#52B797',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },
  subtitle: { color: '#D5F5E8', fontSize: 12, fontWeight: 'bold' },
  title: { color: '#FFFFFF', fontSize: 25, fontWeight: 'bold', marginTop: 10 },
  content: { padding: 20 },
  mainCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
    marginBottom: 16,
  },
  iconBox: {
    width: 68,
    height: 68,
    borderRadius: 20,
    backgroundColor: '#E5F5EF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  symptomTitle: { color: '#263B35', fontSize: 22, fontWeight: 'bold', textAlign: 'center' },
  description: { color: '#718078', fontSize: 14, textAlign: 'center', marginTop: 8, lineHeight: 21 },
  infoCard: { backgroundColor: '#FFFFFF', padding: 18, borderRadius: 16, marginBottom: 14 },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 12 },
  sectionTitle: { color: '#263B35', fontSize: 16, fontWeight: 'bold', flex: 1 },
  bodyText: { color: '#536A61', fontSize: 14, lineHeight: 22 },
  warningCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#FFF4E5',
    padding: 16,
    borderRadius: 14,
    marginTop: 3,
  },
  warningText: { flex: 1, color: '#80551D', fontSize: 12, lineHeight: 19 },
  disclaimer: { color: '#8A9D95', fontSize: 11, lineHeight: 17, marginTop: 14, textAlign: 'center' },
});
