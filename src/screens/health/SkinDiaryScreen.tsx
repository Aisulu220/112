import React, { useState } from 'react';
import { usePersistentState } from '../../hooks/usePersistentState';
import { useLanguage } from '../../context/LanguageContext';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

interface DiaryEntry {
  id: string;
  date: string;
  mood: string;
  hydration: number;
  note: string;
}

const INITIAL_ENTRIES: DiaryEntry[] = [
  {
    id: '1',
    date: 'Today · 08:30',
    mood: 'Calm',
    hydration: 80,
    note: 'No new redness around cheeks after morning routine.',
  },
  {
    id: '2',
    date: 'Yesterday · 21:15',
    mood: 'Dry',
    hydration: 55,
    note: 'Felt slight dryness after outdoor walk; applied barrier cream.',
  },
];

const MOODS = [
  { value: 'Calm', key: 'skinDiaryCalm' },
  { value: 'Glowing', key: 'skinDiaryGlowing' },
  { value: 'Dry', key: 'skinDiaryDry' },
  { value: 'Sensitive', key: 'skinDiarySensitive' },
] as const;

const MOOD_TRANSLATIONS: Record<string, string> = {
  Calm: 'skinDiaryCalm',
  Glowing: 'skinDiaryGlowing',
  Dry: 'skinDiaryDry',
  Sensitive: 'skinDiarySensitive',
};

export default function SkinDiaryScreen({ navigation }: any) {
  const { t, language } = useLanguage();

  const [entries, setEntries] = usePersistentState<DiaryEntry[]>(
    'skinDiary',
    INITIAL_ENTRIES
  );

  const [selectedMood, setSelectedMood] = useState<string>('Calm');
  const [hydration, setHydration] = useState<number>(75);
  const [noteText, setNoteText] = useState<string>('');

  const locale =
    language === 'kk'
      ? 'kk-KZ'
      : language === 'ru'
        ? 'ru-RU'
        : 'en-US';

  const formatEntryDate = (date: string) => {
    if (date.startsWith('Today ·')) {
      return `${t('skinDiaryToday')} · ${date.split(' · ')[1]}`;
    }

    if (date.startsWith('Yesterday ·')) {
      return `${t('skinDiaryYesterday')} · ${date.split(' · ')[1]}`;
    }

    if (date === 'Just now') {
      return t('skinDiaryJustNow');
    }

    const parsedDate = new Date(date);

    if (!Number.isNaN(parsedDate.getTime())) {
      return parsedDate.toLocaleString(locale, {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      });
    }

    return date;
  };

  const handleAddEntry = () => {
    const trimmed = noteText.trim();

    if (!trimmed) {
      Alert.alert(
        t('skinDiaryTitle'),
        t('skinDiaryNoteRequired')
      );
      return;
    }

    const newEntry: DiaryEntry = {
      id: String(Date.now()),
      date: new Date().toISOString(),
      mood: selectedMood,
      hydration,
      note: trimmed,
    };

    setEntries((prev) => [newEntry, ...prev]);
    setNoteText('');
  };

  const renderMood = (mood: string) => {
    const key = MOOD_TRANSLATIONS[mood];
    return key ? t(key as any) : mood;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation?.goBack?.()}
            style={styles.backButton}
            accessibilityRole="button"
          >
            <Text style={styles.backBtn}>{'<'}</Text>
          </TouchableOpacity>

          <Text style={styles.title}>
            {t('skinDiaryTitle')}
          </Text>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {entries.length} {t('skinDiaryLogs')}
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            {t('skinDiaryQuestion')}
          </Text>

          <View style={styles.moodsRow}>
            {MOODS.map((mood) => {
              const active = mood.value === selectedMood;

              return (
                <TouchableOpacity
                  key={mood.value}
                  style={[
                    styles.moodChip,
                    active && styles.moodChipActive,
                  ]}
                  onPress={() => setSelectedMood(mood.value)}
                >
                  <Text
                    style={[
                      styles.moodText,
                      active && styles.moodTextActive,
                    ]}
                  >
                    {t(mood.key as any)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.hydrationHeader}>
            <Text style={styles.sectionTitle}>
              {t('skinDiaryScore')}
            </Text>

            <Text style={styles.hydrationVal}>
              {hydration}%
            </Text>
          </View>

          <View style={styles.hydrationRow}>
            {[25, 50, 75, 100].map((value) => (
              <TouchableOpacity
                key={value}
                style={[
                  styles.stepBtn,
                  hydration === value && styles.stepBtnActive,
                ]}
                onPress={() => setHydration(value)}
              >
                <Text
                  style={[
                    styles.stepText,
                    hydration === value && styles.whiteText,
                  ]}
                >
                  {value}%
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            style={styles.input}
            placeholder={t('skinDiaryPlaceholder')}
            placeholderTextColor="#8A94A6"
            multiline
            value={noteText}
            onChangeText={setNoteText}
            textAlignVertical="top"
          />

          <TouchableOpacity
            style={styles.saveBtn}
            onPress={handleAddEntry}
            accessibilityRole="button"
          >
            <Text style={styles.saveBtnText}>
              {t('skinDiarySave')}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.listHeader}>
          <Text style={styles.listHeading}>
            {t('skinDiaryRecent')}
          </Text>

          <Text style={styles.entryCount}>
            {entries.length}
          </Text>
        </View>

        {entries.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>
              {t('skinDiaryEmpty')}
            </Text>
          </View>
        ) : (
          entries.map((entry) => (
            <View key={entry.id} style={styles.logCard}>
              <View style={styles.logTop}>
                <View style={styles.moodTag}>
                  <Text style={styles.moodTagText}>
                    {renderMood(entry.mood)}
                  </Text>
                </View>

                <Text style={styles.logMeta}>
                  {formatEntryDate(entry.date)} · {entry.hydration}%
                </Text>
              </View>

              <Text style={styles.logNote}>
                {entry.note}
              </Text>
            </View>
          ))
        )}

        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            {t('skinDiarySampleNotice')}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 16,
    paddingBottom: 28,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  backButton: {
    padding: 5,
  },
  backBtn: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2260FF',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2260FF',
  },
  badge: {
    backgroundColor: '#CAD6FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: '#2260FF',
    fontSize: 11,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#EEF2FF',
    borderRadius: 18,
    padding: 14,
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2260FF',
    marginBottom: 8,
    flexShrink: 1,
  },
  moodsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  moodChip: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },
  moodChipActive: {
    backgroundColor: '#2260FF',
  },
  moodText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2260FF',
  },
  moodTextActive: {
    color: '#FFFFFF',
  },
  hydrationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  hydrationVal: {
    fontSize: 13,
    fontWeight: '800',
    color: '#2260FF',
  },
  hydrationRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  stepBtn: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 7,
    borderRadius: 12,
    alignItems: 'center',
  },
  stepBtnActive: {
    backgroundColor: '#2260FF',
  },
  stepText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2260FF',
  },
  whiteText: {
    color: '#FFFFFF',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 11,
    minHeight: 72,
    fontSize: 12.5,
    color: '#1F2937',
  },
  saveBtn: {
    marginTop: 12,
    backgroundColor: '#2260FF',
    paddingVertical: 12,
    borderRadius: 22,
    alignItems: 'center',
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '700',
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  listHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
  },
  entryCount: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '700',
  },
  logCard: {
    backgroundColor: '#F6F8FF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 10,
  },
  logTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
    flexWrap: 'wrap',
    gap: 6,
  },
  moodTag: {
    backgroundColor: '#CAD6FF',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  moodTagText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2260FF',
  },
  logMeta: {
    fontSize: 11,
    color: '#6B7280',
  },
  logNote: {
    fontSize: 12.5,
    color: '#374151',
    lineHeight: 17,
  },
  empty: {
    backgroundColor: '#F6F8FF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    color: '#64748B',
    fontSize: 13,
    textAlign: 'center',
  },
  notice: {
    backgroundColor: '#EEF2FF',
    borderRadius: 14,
    padding: 13,
    marginTop: 8,
  },
  noticeText: {
    color: '#536A91',
    fontSize: 11,
    lineHeight: 17,
  },
});
