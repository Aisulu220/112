import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useLanguage } from '../../context/LanguageContext';

const symptoms = [
  { id: 'headache', titleKey: 'symptomHeadacheTitle', descriptionKey: 'symptomHeadacheDescription', icon: 'medical-outline' as const },
  { id: 'fever', titleKey: 'symptomFeverTitle', descriptionKey: 'symptomFeverDescription', icon: 'thermometer-outline' as const },
  { id: 'cough', titleKey: 'symptomCoughTitle', descriptionKey: 'symptomCoughDescription', icon: 'fitness-outline' as const },
  { id: 'fatigue', titleKey: 'symptomFatigueTitle', descriptionKey: 'symptomFatigueDescription', icon: 'bed-outline' as const },
  { id: 'nausea', titleKey: 'symptomNauseaTitle', descriptionKey: 'symptomNauseaDescription', icon: 'sad-outline' as const },
];

export default function SymptomsScreen() {
  const navigation = useNavigation<any>();
  const { t } = useLanguage();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.subtitle}>{t('symptomsEyebrow')}</Text>
        <Text style={styles.title}>{t('symptomsTitle')}</Text>
        <Text style={styles.description}>{t('symptomsSubtitle')}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.heading}>{t('symptomsCommon')}</Text>

        {symptoms.map((item) => (
          <TouchableOpacity
            style={styles.card}
            key={item.id}
            activeOpacity={0.75}
            onPress={() => navigation.navigate('SymptomDetails', { symptomId: item.id })}
          >
            <View style={styles.iconBox}>
              <Ionicons name={item.icon} size={27} color="#269B78" />
            </View>

            <View style={styles.info}>
              <Text style={styles.cardTitle}>{t(item.titleKey as any)}</Text>
              <Text style={styles.cardDescription}>{t(item.descriptionKey as any)}</Text>
            </View>

            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        ))}

        <View style={styles.note}>
          <Ionicons name="information-circle-outline" size={22} color="#269B78" />
          <Text style={styles.noteText}>{t('symptomsTapHint')}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F9F7' },
  contentContainer: { paddingBottom: 20 },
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
  heading: { fontSize: 19, fontWeight: 'bold', color: '#263B35', marginBottom: 18 },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    elevation: 2,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: '#E5F5EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: { flex: 1, marginLeft: 14 },
  cardTitle: { fontSize: 15, fontWeight: 'bold', color: '#263B35' },
  cardDescription: { fontSize: 12, color: '#777777', marginTop: 5, flexShrink: 1 },
  note: {
    flexDirection: 'row',
    backgroundColor: '#E5F5EF',
    padding: 15,
    borderRadius: 14,
    marginTop: 10,
    alignItems: 'center',
    gap: 10,
  },
  noteText: { flex: 1, color: '#47665B', fontSize: 12 },
});
