import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  FlatList,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';
import { usePersistentState } from '../../hooks/usePersistentState';

interface PrescriptionItem {
  id: string;
  medicineKey: 'medicineAdapalene' | 'medicinePanthenol';
  instructionsKey: 'adapaleneInstructions' | 'panthenolInstructions';
  durationKey: 'days30' | 'days45';
  refillRequested: boolean;
}

const INITIAL_PRESCRIPTIONS: PrescriptionItem[] = [
  {
    id: '1',
    medicineKey: 'medicineAdapalene',
    instructionsKey: 'adapaleneInstructions',
    durationKey: 'days30',
    refillRequested: false,
  },
  {
    id: '2',
    medicineKey: 'medicinePanthenol',
    instructionsKey: 'panthenolInstructions',
    durationKey: 'days45',
    refillRequested: false,
  },
];

export default function PrescriptionScreen({ navigation }: any) {
  const { t, language } = useLanguage();

  const [items, setItems] = usePersistentState<PrescriptionItem[]>(
    'prescriptions',
    INITIAL_PRESCRIPTIONS
  );
  const [search, setSearch] = useState('');
  const [showAll, setShowAll] = useState(false);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const medicineName = t(item.medicineKey).toLowerCase();
      const matchesSearch = medicineName.includes(search.trim().toLowerCase());
      const matchesStatus = showAll || !item.refillRequested;

      return matchesSearch && matchesStatus;
    });
  }, [items, search, showAll, language]);

  const handleRequestRefill = (id: string) => {
    const selected = items.find((item) => item.id === id);

    if (!selected || selected.refillRequested) return;

    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, refillRequested: true }
          : item
      )
    );

    Alert.alert(
      t('refillLocalSuccessTitle'),
      t('refillLocalSuccessMessage')
    );
  };

  const renderPrescription = ({ item }: { item: PrescriptionItem }) => (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <View style={styles.medicineIcon}>
          <Ionicons name="medical-outline" size={25} color="#2864E8" />
        </View>

        <View style={styles.medicineInfo}>
          <Text style={styles.medicineName}>
            {t(item.medicineKey)}
          </Text>

          <Text style={styles.doctor}>
            {t('prescribedBy')}: {t('prescriptionSampleDoctor')}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.infoRow}>
        <Ionicons name="time-outline" size={18} color="#3978F6" />

        <View style={styles.infoContent}>
          <Text style={styles.infoLabel}>
            {t('treatmentDuration')}
          </Text>

          <Text style={styles.infoValue}>
            {t(item.durationKey)}
          </Text>
        </View>
      </View>

      <View style={styles.infoRow}>
        <Ionicons
          name="document-text-outline"
          size={18}
          color="#3978F6"
        />

        <View style={styles.infoContent}>
          <Text style={styles.infoLabel}>
            {t('instructions')}
          </Text>

          <Text style={styles.instructions}>
            {t(item.instructionsKey)}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        activeOpacity={0.8}
        disabled={item.refillRequested}
        style={[
          styles.refillButton,
          item.refillRequested && styles.refillButtonDone,
        ]}
        onPress={() => handleRequestRefill(item.id)}
      >
        <Ionicons
          name={
            item.refillRequested
              ? 'checkmark-circle'
              : 'refresh-outline'
          }
          size={18}
          color={item.refillRequested ? '#16865B' : '#FFFFFF'}
        />

        <Text
          style={[
            styles.refillButtonText,
            item.refillRequested && styles.refillButtonTextDone,
          ]}
        >
          {item.refillRequested
            ? t('refillRequested')
            : t('requestRefill')}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation?.goBack?.()}
          accessibilityRole="button"
        >
          <Ionicons name="arrow-back" size={23} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.headerText}>
          <Text style={styles.title}>
            {t('prescriptionsTitle')}
          </Text>

          <Text style={styles.subtitle}>
            {t('prescriptionsSubtitle')}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.searchBox}>
          <Ionicons
            name="search-outline"
            size={20}
            color="#8A98AD"
          />

          <TextInput
            style={styles.searchInput}
            placeholder={t('searchMedicine')}
            placeholderTextColor="#9AA6B8"
            value={search}
            onChangeText={setSearch}
            accessibilityLabel={t('searchMedicine')}
          />

          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons
                name="close-circle"
                size={19}
                color="#8A98AD"
              />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.filterRow}>
          <TouchableOpacity
            style={[
              styles.filterButton,
              !showAll && styles.filterActive,
            ]}
            onPress={() => setShowAll(false)}
          >
            <Text
              style={[
                styles.filterText,
                !showAll && styles.filterTextActive,
              ]}
            >
              {t('active')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterButton,
              showAll && styles.filterActive,
            ]}
            onPress={() => setShowAll(true)}
          >
            <Text
              style={[
                styles.filterText,
                showAll && styles.filterTextActive,
              ]}
            >
              {t('allPrescriptions')}
            </Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={filteredItems}
          keyExtractor={(item) => item.id}
          renderItem={renderPrescription}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Ionicons
                name="file-tray-outline"
                size={42}
                color="#9AAAC0"
              />

              <Text style={styles.emptyText}>
                {search
                  ? t('noSearchResults')
                  : t('noPrescriptions')}
              </Text>
            </View>
          }
          ListFooterComponent={
            <View style={styles.notice}>
              <Ionicons
                name="information-circle-outline"
                size={22}
                color="#3978F6"
              />

              <Text style={styles.noticeText}>
                {t('prescriptionSampleNotice')}
              </Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FC',
  },
  header: {
    backgroundColor: '#2463D9',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 23,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#FFFFFF25',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
    marginLeft: 13,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '800',
  },
  subtitle: {
    color: '#DCE8FF',
    fontSize: 12,
    marginTop: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 17,
    paddingTop: 17,
  },
  searchBox: {
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 9,
    borderWidth: 1,
    borderColor: '#E8EDF5',
  },
  searchInput: {
    flex: 1,
    color: '#26364D',
    fontSize: 13,
  },
  filterRow: {
    flexDirection: 'row',
    marginTop: 15,
    marginBottom: 14,
    gap: 9,
  },
  filterButton: {
    paddingHorizontal: 17,
    paddingVertical: 9,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  filterActive: {
    backgroundColor: '#2463D9',
  },
  filterText: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '700',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  list: {
    paddingBottom: 28,
    gap: 13,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E9EEF6',
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  medicineIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#EAF1FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  medicineInfo: {
    flex: 1,
    marginLeft: 12,
  },
  medicineName: {
    color: '#24334D',
    fontSize: 14,
    fontWeight: '800',
  },
  doctor: {
    color: '#3978F6',
    fontSize: 11,
    marginTop: 5,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#EDF1F7',
    marginVertical: 15,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 13,
    gap: 10,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    color: '#8290A5',
    fontSize: 11,
    fontWeight: '600',
  },
  infoValue: {
    color: '#34445D',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 3,
  },
  instructions: {
    color: '#475569',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 4,
  },
  refillButton: {
    backgroundColor: '#2463D9',
    borderRadius: 12,
    minHeight: 43,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 5,
  },
  refillButtonDone: {
    backgroundColor: '#E5F6EE',
  },
  refillButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  refillButtonTextDone: {
    color: '#16865B',
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 45,
    gap: 12,
  },
  emptyText: {
    color: '#8290A5',
    fontSize: 13,
    fontWeight: '600',
  },
  notice: {
    backgroundColor: '#EAF1FF',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 5,
  },
  noticeText: {
    flex: 1,
    color: '#536A91',
    fontSize: 11,
    lineHeight: 17,
  },
});
