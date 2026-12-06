import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePersistentState } from '../../hooks/usePersistentState';
import { useLanguage } from '../../context/LanguageContext';

type Insurance = {
  id: number;
  name: string;
  shortName: string;
  status: string;
  date: string;
  icon: 'shield-checkmark-outline' | 'heart-outline';
};

type FilterType = 'all' | 'active' | 'expired';

export default function InsuranceScreen() {
  const { t } = useLanguage();

  const [insurance, setInsurance] = usePersistentState<Insurance[]>('insurance', [
    {
      id: 1,
      name: 'Міндетті медициналық сақтандыру',
      shortName: 'МӘМС',
      status: 'Белсенді',
      date: '31.12.2026',
      icon: 'shield-checkmark-outline',
    },
    {
      id: 2,
      name: 'Ерікті медициналық сақтандыру',
      shortName: 'ЕМС',
      status: 'Белсенді',
      date: '15.06.2027',
      icon: 'heart-outline',
    },
  ]);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [modalVisible, setModalVisible] = useState(false);
  const [newName, setNewName] = useState('');

  const getInsuranceName = (item: Insurance) => {
    if (item.id === 1) return t('mandatoryInsurance');
    if (item.id === 2) return t('voluntaryInsurance');
    return item.name;
  };

  const isExpired = (date: string) => {
    const match = date.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
    if (!match) return false;

    const expiry = new Date(
      Number(match[3]),
      Number(match[2]) - 1,
      Number(match[1]),
      23, 59, 59
    );

    return expiry.getTime() < Date.now();
  };

  const getStatus = (item: Insurance) => {
    return isExpired(item.date) ? t('insuranceExpired') : t('insuranceActive');
  };

  const activeCount = insurance.filter(item => !isExpired(item.date)).length;

  const filtered = useMemo(() => {
    return insurance.filter(item => {
      const name = getInsuranceName(item).toLowerCase();
      const matchesSearch = name.includes(search.trim().toLowerCase());
      const expired = isExpired(item.date);

      const matchesFilter =
        filter === 'all' ||
        (filter === 'active' && !expired) ||
        (filter === 'expired' && expired);

      return matchesSearch && matchesFilter;
    });
  }, [insurance, search, filter, t]);

  const addInsurance = () => {
    if (!newName.trim()) {
      Alert.alert(t('insuranceAddTitle'), t('insuranceNameRequired'));
      return;
    }

    setInsurance(previous => [
      ...previous,
      {
        id: Date.now(),
        name: newName.trim(),
        shortName: t('insuranceNew'),
        status: 'Белсенді',
        date: '—',
        icon: 'shield-checkmark-outline',
      },
    ]);

    setNewName('');
    setModalVisible(false);
  };

  const deleteInsurance = (id: number) => {
    Alert.alert(t('insuranceDeleteTitle'), t('insuranceDeleteMessage'), [
      { text: t('insuranceCancel'), style: 'cancel' },
      {
        text: t('insuranceDelete'),
        style: 'destructive',
        onPress: () =>
          setInsurance(previous => previous.filter(item => item.id !== id)),
      },
    ]);
  };

  const showDetails = (item: Insurance) => {
    Alert.alert(
      getInsuranceName(item),
      `${t('insuranceTypeLabel')}: ${item.shortName}\n${t('insuranceStatusLabel')}: ${getStatus(item)}\n${t('insuranceExpiryLabel')}: ${item.date}`
    );
  };

  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: t('insuranceAll') },
    { key: 'active', label: t('insuranceActive') },
    { key: 'expired', label: t('insuranceExpired') },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{t('insuranceListTitle')}</Text>
          <Text style={styles.subtitle}>{t('insuranceListSubtitle')}</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.mainCard}>
            <View style={styles.mainIcon}>
              <Ionicons name="shield-checkmark" size={32} color="#FFFFFF" />
            </View>

            <Text style={styles.mainTitle}>{t('insuranceOverview')}</Text>
            <Text style={styles.mainStatus}>
              {activeCount > 0 ? t('insuranceActive') : t('insuranceNoActive')}
            </Text>
            <Text style={styles.mainDescription}>
              {t('insuranceActiveCount').replace('{count}', String(activeCount))}
            </Text>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Ionicons name="shield-checkmark-outline" size={23} color="#269B78" />
              <Text style={styles.statNumber}>{insurance.length}</Text>
              <Text style={styles.statLabel}>{t('insuranceTotal')}</Text>
            </View>

            <View style={styles.statCard}>
              <Ionicons name="checkmark-circle-outline" size={23} color="#269B78" />
              <Text style={styles.statNumber}>{activeCount}</Text>
              <Text style={styles.statLabel}>{t('insuranceActive')}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>{t('insuranceMyPolicies')}</Text>

          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={20} color="#82958D" />
            <TextInput
              style={styles.searchInput}
              placeholder={t('insuranceSearch')}
              placeholderTextColor="#9AA9A3"
              value={search}
              onChangeText={setSearch}
            />
            {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch('')}>
                <Ionicons name="close-circle" size={19} color="#82958D" />
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.filterRow}>
            {filters.map(item => (
              <TouchableOpacity
                key={item.key}
                style={[
                  styles.filterButton,
                  filter === item.key && styles.activeFilter,
                ]}
                onPress={() => setFilter(item.key)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.filterText,
                    filter === item.key && styles.activeFilterText,
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {filtered.length === 0 ? (
            <View style={styles.empty}>
              <Ionicons name="document-text-outline" size={38} color="#A5B8AF" />
              <Text style={styles.emptyTitle}>{t('insuranceNotFound')}</Text>
              <Text style={styles.emptyText}>{t('insuranceChangeSearch')}</Text>
            </View>
          ) : (
            filtered.map(item => {
              const expired = isExpired(item.date);

              return (
                <View style={styles.card} key={item.id}>
                  <TouchableOpacity
                    style={styles.cardMain}
                    onPress={() => showDetails(item)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.cardTop}>
                      <View style={styles.iconBox}>
                        <Ionicons name={item.icon} size={25} color="#269B78" />
                      </View>

                      <View style={styles.info}>
                        <Text style={styles.name}>{getInsuranceName(item)}</Text>
                        <Text style={styles.shortName}>{item.shortName}</Text>
                      </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.bottomRow}>
                      <View style={styles.bottomItem}>
                        <Text style={styles.label}>{t('insuranceStatusLabel')}</Text>
                        <Text style={[styles.active, expired && styles.expired]}>
                          {getStatus(item)}
                        </Text>
                      </View>

                      <View style={styles.bottomItem}>
                        <Text style={styles.label}>{t('insuranceExpiryLabel')}</Text>
                        <Text style={styles.date}>{item.date}</Text>
                      </View>
                    </View>

                    <Text style={styles.detailsHint}>{t('insuranceDetails')}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => deleteInsurance(item.id)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="trash-outline" size={19} color="#C76C6C" />
                  </TouchableOpacity>
                </View>
              );
            })
          )}

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => setModalVisible(true)}
            activeOpacity={0.8}
          >
            <Ionicons name="add-circle-outline" size={22} color="#FFFFFF" />
            <Text style={styles.addButtonText}>{t('insuranceAdd')}</Text>
          </TouchableOpacity>

          <View style={styles.noteCard}>
            <Ionicons name="information-circle-outline" size={23} color="#269B78" />
            <Text style={styles.note}>{t('insuranceNote')}</Text>
          </View>
        </View>
      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{t('insuranceAddTitle')}</Text>

            <TextInput
              style={styles.modalInput}
              value={newName}
              onChangeText={setNewName}
              placeholder={t('insuranceNamePlaceholder')}
              placeholderTextColor="#9AA9A3"
              autoFocus
              returnKeyType="done"
              onSubmitEditing={addInsurance}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalCancel}
                onPress={() => {
                  setModalVisible(false);
                  setNewName('');
                }}
              >
                <Text style={styles.modalCancelText}>{t('insuranceCancel')}</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.modalSave} onPress={addInsurance}>
                <Text style={styles.modalSaveText}>{t('insuranceAdd')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F9F7' },
  scrollContent: { paddingBottom: 15 },
  header: {
    backgroundColor: '#269B78',
    padding: 25,
    paddingTop: 55,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTitle: { color: '#FFFFFF', fontSize: 25, fontWeight: 'bold' },
  subtitle: { color: '#D5F5E8', fontSize: 14, marginTop: 8 },
  content: { padding: 20 },
  mainCard: {
    backgroundColor: '#269B78',
    padding: 22,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 18,
  },
  mainIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#52B797',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  mainTitle: { color: '#E5F8EF', fontSize: 14 },
  mainStatus: { color: '#FFFFFF', fontSize: 23, fontWeight: 'bold', marginTop: 7 },
  mainDescription: { color: '#D5F5E8', fontSize: 12, textAlign: 'center', marginTop: 10 },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 25 },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 2,
  },
  statNumber: { fontSize: 23, fontWeight: 'bold', color: '#263B35', marginTop: 5 },
  statLabel: { fontSize: 12, color: '#71847B', marginTop: 3 },
  sectionTitle: { color: '#263B35', fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    borderRadius: 13,
    height: 48,
    marginBottom: 14,
  },
  searchInput: { flex: 1, marginLeft: 10, color: '#263B35', fontSize: 13 },
  filterRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 18 },
  filterButton: { paddingVertical: 9, paddingHorizontal: 12, borderRadius: 20, backgroundColor: '#E6EFEB' },
  activeFilter: { backgroundColor: '#269B78' },
  filterText: { color: '#557066', fontSize: 11, fontWeight: '600' },
  activeFilterText: { color: '#FFFFFF' },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 16,
    marginBottom: 15,
    elevation: 2,
  },
  cardMain: { paddingRight: 30 },
  cardTop: { flexDirection: 'row', alignItems: 'center' },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#E5F5EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: { flex: 1, marginLeft: 12 },
  name: { color: '#263B35', fontSize: 14, fontWeight: 'bold' },
  shortName: { color: '#8A9D95', fontSize: 12, marginTop: 4 },
  deleteButton: { position: 'absolute', top: 10, right: 10, padding: 8 },
  divider: { height: 1, backgroundColor: '#EEF2F0', marginVertical: 15 },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  bottomItem: { flex: 1 },
  label: { color: '#8A9D95', fontSize: 12 },
  active: { color: '#269B78', fontSize: 14, fontWeight: 'bold', marginTop: 5 },
  expired: { color: '#C76C6C' },
  date: { color: '#263B35', fontSize: 14, fontWeight: 'bold', marginTop: 5 },
  detailsHint: { color: '#82958D', fontSize: 11, marginTop: 12 },
  empty: { alignItems: 'center', backgroundColor: '#FFFFFF', padding: 30, borderRadius: 16 },
  emptyTitle: { color: '#263B35', fontWeight: 'bold', marginTop: 10 },
  emptyText: { color: '#82958D', fontSize: 12, marginTop: 5, textAlign: 'center' },
  addButton: {
    backgroundColor: '#269B78',
    padding: 15,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 9,
    marginTop: 10,
  },
  addButtonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
  noteCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 14,
    marginTop: 18,
    marginBottom: 25,
  },
  note: { flex: 1, color: '#47665B', fontSize: 12, marginLeft: 10, lineHeight: 18 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: 22,
  },
  modalCard: { backgroundColor: '#FFFFFF', padding: 22, borderRadius: 18 },
  modalTitle: { color: '#263B35', fontSize: 19, fontWeight: 'bold', marginBottom: 18 },
  modalInput: {
    borderWidth: 1,
    borderColor: '#DCEBE4',
    borderRadius: 10,
    padding: 13,
    color: '#263B35',
    fontSize: 14,
  },
  modalButtons: { flexDirection: 'row', gap: 10, marginTop: 20 },
  modalCancel: {
    flex: 1,
    padding: 13,
    borderRadius: 10,
    backgroundColor: '#E6EFEB',
    alignItems: 'center',
  },
  modalCancelText: { color: '#557066', fontWeight: 'bold' },
  modalSave: {
    flex: 1,
    padding: 13,
    borderRadius: 10,
    backgroundColor: '#269B78',
    alignItems: 'center',
  },
  modalSaveText: { color: '#FFFFFF', fontWeight: 'bold' },
});
