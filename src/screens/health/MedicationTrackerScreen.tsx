import React from 'react';
import { usePersistentState } from '../../hooks/usePersistentState';
import { useLanguage } from '../../context/LanguageContext';
import {
  SafeAreaView,
  FlatList,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

interface MedItem {
  id: string;
  name: string;
  dosage: string;
  timeOfDay: string;
  taken: boolean;
}

export default function MedicationTrackerScreen({ navigation }: any) {
  const { t } = useLanguage();

  const [meds, setMeds] = usePersistentState<MedItem[]>('medications', [
    {
      id: '1',
      name: 'medTrackerCleanser',
      dosage: 'medTrackerMorning',
      timeOfDay: '08:00',
      taken: true,
    },
    {
      id: '2',
      name: 'medTrackerAzelaic',
      dosage: 'medTrackerAfternoon',
      timeOfDay: '13:00',
      taken: false,
    },
    {
      id: '3',
      name: 'medTrackerCream',
      dosage: 'medTrackerEvening',
      timeOfDay: '21:30',
      taken: false,
    },
  ]);

  const toggleTaken = (id: string) => {
    setMeds((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, taken: !item.taken } : item
      )
    );
  };

  const completedCount = meds.filter((item) => item.taken).length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation?.goBack?.()}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Text style={styles.backBtn}>{'<'}</Text>
        </TouchableOpacity>

        <Text style={styles.title}>{t('medTrackerTitle')}</Text>

        <Text style={styles.progressCounter}>
          {completedCount}/{meds.length}
        </Text>
      </View>

      <View style={styles.summaryBanner}>
        <Text style={styles.bannerTitle}>
          {t('medTrackerBannerTitle')}
        </Text>
        <Text style={styles.bannerSub}>
          {t('medTrackerBannerText')}
        </Text>
      </View>

      <FlatList
        data={meds}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.notice}>
            <Text style={styles.noticeText}>
              {t('medTrackerNotice')}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {t('medTrackerEmpty')}
          </Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => toggleTaken(item.id)}
            accessibilityRole="button"
            style={[styles.card, item.taken && styles.cardDone]}
          >
            <View style={styles.info}>
              <Text style={styles.medName}>{t(item.name as any)}</Text>
              <Text style={styles.medSub}>
                {t(item.dosage as any)} · {item.timeOfDay}
              </Text>
            </View>

            <View
              style={[
                styles.checkPill,
                item.taken && styles.checkPillActive,
              ]}
            >
              <Text
                style={[
                  styles.checkText,
                  item.taken && styles.checkTextActive,
                ]}
              >
                {item.taken ? `✓ ${t('medTrackerCompleted')}` : t('medTrackerMark')}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: { fontSize: 20, fontWeight: '700', color: '#2260FF' },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2260FF',
    flex: 1,
    textAlign: 'center',
  },
  progressCounter: {
    fontSize: 13,
    fontWeight: '800',
    color: '#2260FF',
    backgroundColor: '#CAD6FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  summaryBanner: {
    marginHorizontal: 16,
    backgroundColor: '#2260FF',
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
  },
  bannerTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  bannerSub: { color: '#DCE6FF', fontSize: 12, marginTop: 3, lineHeight: 18 },
  list: { paddingHorizontal: 16, paddingBottom: 24, gap: 10 },
  notice: {
    backgroundColor: '#FFF7E8',
    borderRadius: 12,
    padding: 13,
    marginBottom: 4,
  },
  noticeText: { color: '#795B28', fontSize: 12, lineHeight: 18 },
  emptyText: {
    textAlign: 'center',
    color: '#6B7280',
    padding: 24,
    fontSize: 14,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EEF2FF',
    borderRadius: 16,
    padding: 14,
  },
  cardDone: { backgroundColor: '#E1EAFF' },
  info: { flex: 1, paddingRight: 10 },
  medName: { fontSize: 14, fontWeight: '700', color: '#1F2937' },
  medSub: { fontSize: 12, color: '#4B5563', marginTop: 3 },
  checkPill: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 14,
  },
  checkPillActive: { backgroundColor: '#2260FF' },
  checkText: { fontSize: 12, fontWeight: '700', color: '#2260FF' },
  checkTextActive: { color: '#FFFFFF' },
});
