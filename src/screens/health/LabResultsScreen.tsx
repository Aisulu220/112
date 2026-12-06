import React, { useState } from 'react';
import {
  SafeAreaView,
  FlatList,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useLanguage } from '../../context/LanguageContext';

interface LabReport {
  id: string;
  testName: string;
  date: string;
  status: 'Normal' | 'Review';
  summary: string;
}

export default function LabResultsScreen({ navigation }: any) {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string | null>('1');

  const labReports: LabReport[] = [
    {
      id: '1',
      testName: t('labScreenVitaminD'),
      date: t('labScreenDate1'),
      status: 'Review',
      summary: t('labScreenVitaminSummary'),
    },
    {
      id: '2',
      testName: t('labScreenSkinScan'),
      date: t('labScreenDate2'),
      status: 'Normal',
      summary: t('labScreenSkinSummary'),
    },
    {
      id: '3',
      testName: t('labScreenBloodCount'),
      date: t('labScreenDate3'),
      status: 'Normal',
      summary: t('labScreenBloodSummary'),
    },
  ];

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
        <Text style={styles.title}>{t('labScreenTitle')}</Text>
        <View style={{ width: 20 }} />
      </View>

      <FlatList
        data={labReports}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.notice}>
            <Text style={styles.noticeText}>
              {t('labScreenNotice')}
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const expanded = selectedId === item.id;
          const statusLabel =
            item.status === 'Review'
              ? t('labScreenReview')
              : t('labScreenNormal');

          return (
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setSelectedId(expanded ? null : item.id)}
              style={styles.card}
            >
              <View style={styles.topRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.testTitle}>{item.testName}</Text>
                  <Text style={styles.dateText}>{item.date}</Text>
                </View>

                <View
                  style={[
                    styles.statusPill,
                    item.status === 'Review' && styles.statusReview,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      item.status === 'Review' && styles.statusReviewText,
                    ]}
                  >
                    {statusLabel}
                  </Text>
                </View>
              </View>

              {expanded && (
                <Text style={styles.summaryText}>{item.summary}</Text>
              )}
            </TouchableOpacity>
          );
        }}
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
  title: { fontSize: 18, fontWeight: '700', color: '#2260FF' },
  list: { paddingHorizontal: 16, paddingBottom: 24, gap: 12 },
  notice: {
    backgroundColor: '#FFF7E8',
    borderRadius: 12,
    padding: 13,
    marginBottom: 4,
  },
  noticeText: {
    color: '#795B28',
    fontSize: 12,
    lineHeight: 18,
  },
  card: {
    backgroundColor: '#EEF2FF',
    borderRadius: 16,
    padding: 14,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  testTitle: { fontSize: 14, fontWeight: '700', color: '#1F2937' },
  dateText: { fontSize: 11.5, color: '#6B7280', marginTop: 2 },
  statusPill: {
    backgroundColor: '#CAD6FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusReview: { backgroundColor: '#2260FF' },
  statusText: { fontSize: 11, fontWeight: '700', color: '#2260FF' },
  statusReviewText: { color: '#FFFFFF' },
  summaryText: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#DCE4FF',
    fontSize: 12.5,
    color: '#374151',
    lineHeight: 18,
  },
});
