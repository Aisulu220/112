import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';

type DiagnosisCategory = 'Respiratory' | 'Neurological' | 'Allergy';

type Diagnosis = {
  id: string;
  titleKey: 'diagnosisCommonCold' | 'diagnosisMigraine' | 'diagnosisRhinitis';
  descriptionKey: 'diagnosisColdShort' | 'diagnosisMigraineShort' | 'diagnosisRhinitisShort';
  detailsKey: 'diagnosisColdDetails' | 'diagnosisMigraineDetails' | 'diagnosisRhinitisDetails';
  date: string;
  icon: 'thermometer-outline' | 'fitness-outline' | 'leaf-outline';
  category: DiagnosisCategory;
};

const DIAGNOSES: Diagnosis[] = [
  {
    id: '1',
    titleKey: 'diagnosisCommonCold',
    descriptionKey: 'diagnosisColdShort',
    detailsKey: 'diagnosisColdDetails',
    date: 'November 20, 2026',
    icon: 'thermometer-outline',
    category: 'Respiratory',
  },
  {
    id: '2',
    titleKey: 'diagnosisMigraine',
    descriptionKey: 'diagnosisMigraineShort',
    detailsKey: 'diagnosisMigraineDetails',
    date: 'November 18, 2026',
    icon: 'fitness-outline',
    category: 'Neurological',
  },
  {
    id: '3',
    titleKey: 'diagnosisRhinitis',
    descriptionKey: 'diagnosisRhinitisShort',
    detailsKey: 'diagnosisRhinitisDetails',
    date: 'November 15, 2026',
    icon: 'leaf-outline',
    category: 'Allergy',
  },
];

const FILTERS: {
  value: 'All' | DiagnosisCategory;
  labelKey:
    | 'diagnosisFilterAll'
    | 'diagnosisFilterRespiratory'
    | 'diagnosisFilterNeurological'
    | 'diagnosisFilterAllergy';
}[] = [
  { value: 'All', labelKey: 'diagnosisFilterAll' },
  { value: 'Respiratory', labelKey: 'diagnosisFilterRespiratory' },
  { value: 'Neurological', labelKey: 'diagnosisFilterNeurological' },
  { value: 'Allergy', labelKey: 'diagnosisFilterAllergy' },
];

export default function DiagnosisScreen() {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Diagnosis | null>(null);
  const [filter, setFilter] = useState<'All' | DiagnosisCategory>('All');

  const filtered = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();

    return DIAGNOSES.filter((item) => {
      const title = t(item.titleKey).toLocaleLowerCase();
      const description = t(item.descriptionKey).toLocaleLowerCase();

      const matchesSearch =
        !query || title.includes(query) || description.includes(query);

      const matchesFilter = filter === 'All' || item.category === filter;

      return matchesSearch && matchesFilter;
    });
  }, [search, filter, t]);

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.header}>
        <Text style={styles.subtitle}>{t('diagnosisListSubtitle')}</Text>
        <Text style={styles.title}>{t('diagnosisListTitle')}</Text>
        <Text style={styles.description}>
          {t('diagnosisListDescription')}
        </Text>

        <View style={styles.headerStats}>
          <Ionicons name="document-text-outline" size={27} color="#FFFFFF" />
          <View style={styles.statInfo}>
            <Text style={styles.statNumber}>{DIAGNOSES.length}</Text>
            <Text style={styles.statLabel}>{t('diagnosisTotal')}</Text>
          </View>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={21} color="#269B78" />
          <TextInput
            style={styles.searchInput}
            placeholder={t('diagnosisSearch')}
            placeholderTextColor="#999"
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
          />
          {search.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearch('')}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <Ionicons name="close-circle" size={20} color="#999" />
            </TouchableOpacity>
          )}
        </View>

        <Text style={styles.heading}>{t('diagnosisHistory')}</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filters}
        >
          {FILTERS.map((item) => (
            <TouchableOpacity
              key={item.value}
              style={[
                styles.filterButton,
                filter === item.value && styles.activeFilter,
              ]}
              onPress={() => setFilter(item.value)}
              accessibilityRole="button"
              accessibilityState={{ selected: filter === item.value }}
            >
              <Text
                style={[
                  styles.filterText,
                  filter === item.value && styles.activeFilterText,
                ]}
              >
                {t(item.labelKey)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {filtered.length > 0 ? (
          filtered.map((item) => (
            <TouchableOpacity
              style={styles.card}
              key={item.id}
              activeOpacity={0.75}
              onPress={() => setSelected(item)}
              accessibilityRole="button"
            >
              <View style={styles.iconBox}>
                <Ionicons name={item.icon} size={27} color="#269B78" />
              </View>

              <View style={styles.info}>
                <Text style={styles.cardTitle}>{t(item.titleKey)}</Text>
                <Text style={styles.cardDescription}>
                  {t(item.descriptionKey)}
                </Text>
                <Text style={styles.date}>{item.date}</Text>
              </View>

              <Ionicons name="chevron-forward" size={20} color="#999" />
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={35} color="#269B78" />
            <Text style={styles.emptyText}>{t('diagnosisNoResults')}</Text>
          </View>
        )}

        <View style={styles.note}>
          <Ionicons
            name="information-circle-outline"
            size={22}
            color="#269B78"
          />
          <Text style={styles.noteText}>{t('diagnosisSampleNotice')}</Text>
        </View>
      </View>

      <Modal
        visible={selected !== null}
        transparent
        animationType="slide"
        onRequestClose={() => setSelected(null)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalCard}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setSelected(null)}
              accessibilityRole="button"
            >
              <Ionicons name="close" size={25} color="#263B35" />
            </TouchableOpacity>

            {selected && (
              <>
                <View style={styles.modalIcon}>
                  <Ionicons
                    name={selected.icon}
                    size={35}
                    color="#269B78"
                  />
                </View>
                <Text style={styles.modalTitle}>
                  {t(selected.titleKey)}
                </Text>
                <Text style={styles.modalCategory}>
                  {t(
                    selected.category === 'Respiratory'
                      ? 'diagnosisFilterRespiratory'
                      : selected.category === 'Neurological'
                        ? 'diagnosisFilterNeurological'
                        : 'diagnosisFilterAllergy',
                  )}
                </Text>
                <Text style={styles.modalDescription}>
                  {t(selected.detailsKey)}
                </Text>
                <Text style={styles.modalDate}>
                  {t('diagnosisRecordDate')}: {selected.date}
                </Text>
                <TouchableOpacity
                  style={styles.modalButton}
                  onPress={() => setSelected(null)}
                  accessibilityRole="button"
                >
                  <Text style={styles.modalButtonText}>
                    {t('diagnosisClose')}
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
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
  headerStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.16)',
    padding: 16,
    borderRadius: 15,
    marginTop: 22,
  },
  statInfo: { marginLeft: 12 },
  statNumber: { color: '#FFFFFF', fontSize: 22, fontWeight: 'bold' },
  statLabel: { color: '#E5F8EF', fontSize: 12, marginTop: 3 },
  content: { padding: 20 },
  searchBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    marginBottom: 24,
  },
  searchInput: { flex: 1, marginLeft: 10, color: '#263B35' },
  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#263B35',
    marginBottom: 15,
  },
  filters: { marginBottom: 18 },
  filterButton: {
    paddingHorizontal: 17,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginRight: 9,
  },
  activeFilter: { backgroundColor: '#269B78' },
  filterText: { color: '#47665B', fontSize: 12, fontWeight: '600' },
  activeFilterText: { color: '#FFFFFF' },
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
  cardDescription: { fontSize: 12, color: '#777777', marginTop: 5 },
  date: { fontSize: 11, color: '#269B78', marginTop: 7 },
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
  empty: { alignItems: 'center', padding: 35 },
  emptyText: { color: '#777', marginTop: 10 },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 22,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 25,
    alignItems: 'center',
  },
  closeButton: { alignSelf: 'flex-end' },
  modalIcon: {
    width: 70,
    height: 70,
    borderRadius: 22,
    backgroundColor: '#E5F5EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#263B35',
    marginTop: 16,
  },
  modalCategory: { color: '#269B78', marginTop: 6 },
  modalDescription: {
    color: '#666',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 18,
    textAlign: 'center',
  },
  modalDate: { color: '#269B78', marginTop: 16 },
  modalButton: {
    backgroundColor: '#269B78',
    padding: 15,
    borderRadius: 13,
    width: '100%',
    alignItems: 'center',
    marginTop: 22,
  },
  modalButtonText: { color: '#FFFFFF', fontWeight: 'bold' },
});
