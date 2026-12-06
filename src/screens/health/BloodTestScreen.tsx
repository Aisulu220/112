import React, { useMemo, useState } from 'react';
import { usePersistentState } from '../../hooks/usePersistentState';
import { useLanguage } from '../../context/LanguageContext';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Test = {
  id: number;
  name: string;
  date: string;
  status: 'Completed' | 'Upcoming';
  result?: string;
  icon: 'water-outline' | 'fitness-outline' | 'pulse-outline' | 'flask-outline';
};

const filters = [
  { value: 'All', key: 'bloodTestAll' },
  { value: 'Completed', key: 'bloodTestCompleted' },
  { value: 'Upcoming', key: 'bloodTestUpcoming' },
] as const;

export default function BloodTestScreen() {
  const { t } = useLanguage();

  const [tests, setTests] = usePersistentState<Test[]>('bloodTests', []);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'All' | 'Completed' | 'Upcoming'>('All');

  const [modalVisible, setModalVisible] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newResult, setNewResult] = useState('');
  const [newStatus, setNewStatus] = useState<'Completed' | 'Upcoming'>('Completed');

  const completed = tests.filter(item => item.status === 'Completed').length;
  const upcoming = tests.filter(item => item.status === 'Upcoming').length;

  const filteredTests = useMemo(() => {
    return tests.filter(item => {
      const matchesSearch = item.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === 'All' || item.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [tests, search, filter]);

  const addTest = () => {
    setNewName('');
    setNewDate(new Date().toISOString().slice(0, 10));
    setNewResult('');
    setNewStatus('Completed');
    setModalVisible(true);
  };

  const saveTest = () => {
    const name = newName.trim();
    const date = newDate.trim();

    if (!name) {
      Alert.alert(t('bloodTestAddTitle'), t('bloodTestNameRequired'));
      return;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      Alert.alert(t('bloodTestAddTitle'), t('bloodTestDateRequired'));
      return;
    }

    const parsedDate = new Date(`${date}T12:00:00`);

    if (
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== date
    ) {
      Alert.alert(t('bloodTestAddTitle'), t('bloodTestDateInvalid'));
      return;
    }

    const newTest: Test = {
      id: Date.now(),
      name,
      date,
      status: newStatus,
      result: newResult.trim(),
      icon: 'flask-outline',
    };

    setTests(previous => [newTest, ...previous]);
    setModalVisible(false);
    Alert.alert(t('bloodTestAddTitle'), t('bloodTestSaved'));
  };

  const deleteTest = (id: number) => {
    Alert.alert(
      t('bloodTestDeleteTitle'),
      t('bloodTestDeleteMessage'),
      [
        { text: t('bloodTestCancel'), style: 'cancel' },
        {
          text: t('bloodTestDelete'),
          style: 'destructive',
          onPress: () =>
            setTests(previous => previous.filter(item => item.id !== id)),
        },
      ]
    );
  };

  const showDetails = (item: Test) => {
    Alert.alert(
      item.name,
      `${t('bloodTestDate')}: ${item.date}\n${t('bloodTestSelectStatus')}: ${
        item.status === 'Completed'
          ? t('bloodTestCompleted')
          : t('bloodTestUpcoming')
      }\n${t('bloodTestResultLabel')}: ${
        item.result || t('bloodTestNoResult')
      }`,
      [
        { text: t('bloodTestCancel'), style: 'cancel' },
        {
          text: t('bloodTestDelete'),
          style: 'destructive',
          onPress: () => deleteTest(item.id),
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.subtitle}>{t('bloodTestSubtitle')}</Text>
        <Text style={styles.title}>{t('bloodTestTitle')}</Text>
        <Text style={styles.description}>
          {t('bloodTestDescription')}
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.summaryCard}>
          <View style={styles.summaryIcon}>
            <Ionicons name="flask-outline" size={30} color="#269B78" />
          </View>

          <View style={styles.summaryInfo}>
            <Text style={styles.summaryTitle}>
              {t('bloodTestSummary')}
            </Text>
            <Text style={styles.summaryText}>
              {tests.length} {t('bloodTestRecords')}
            </Text>
          </View>

          <View style={styles.summaryCount}>
            <Text style={styles.countNumber}>{completed}</Text>
            <Text style={styles.countLabel}>
              {t('bloodTestDone')}
            </Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Ionicons
              name="checkmark-circle-outline"
              size={23}
              color="#269B78"
            />
            <Text style={styles.statNumber}>{completed}</Text>
            <Text style={styles.statLabel}>
              {t('bloodTestCompleted')}
            </Text>
          </View>

          <View style={styles.statCard}>
            <Ionicons
              name="time-outline"
              size={23}
              color="#D18A32"
            />
            <Text style={styles.statNumber}>{upcoming}</Text>
            <Text style={styles.statLabel}>
              {t('bloodTestUpcoming')}
            </Text>
          </View>
        </View>

        <Text style={styles.heading}>
          {t('bloodTestHeading')}
        </Text>

        <View style={styles.searchBox}>
          <Ionicons
            name="search-outline"
            size={21}
            color="#82958D"
          />
          <TextInput
            style={styles.searchInput}
            placeholder={t('bloodTestSearch')}
            placeholderTextColor="#9AA9A3"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons
                name="close-circle"
                size={20}
                color="#82958D"
              />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.filterRow}>
          {filters.map(item => (
            <TouchableOpacity
              key={item.value}
              style={[
                styles.filterButton,
                filter === item.value && styles.activeFilter,
              ]}
              onPress={() => setFilter(item.value)}
            >
              <Text
                style={[
                  styles.filterText,
                  filter === item.value && styles.activeFilterText,
                ]}
              >
                {t(item.key)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {filteredTests.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons
              name="flask-outline"
              size={38}
              color="#A5B8AF"
            />
            <Text style={styles.emptyTitle}>
              {t('bloodTestNotFound')}
            </Text>
            <Text style={styles.emptyText}>
              {t('bloodTestTrySearch')}
            </Text>
          </View>
        ) : (
          filteredTests.map(item => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() => showDetails(item)}
              activeOpacity={0.8}
            >
              <View style={styles.iconBox}>
                <Ionicons
                  name={item.icon}
                  size={26}
                  color="#269B78"
                />
              </View>

              <View style={styles.info}>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.date}>{item.date}</Text>
                <Text
                  style={[
                    styles.status,
                    item.status === 'Upcoming' && styles.upcoming,
                  ]}
                >
                  {item.status === 'Completed'
                    ? t('bloodTestCompleted')
                    : t('bloodTestUpcoming')}
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => deleteTest(item.id)}
                style={styles.deleteButton}
              >
                <Ionicons
                  name="trash-outline"
                  size={19}
                  color="#C76C6C"
                />
              </TouchableOpacity>
            </TouchableOpacity>
          ))
        )}

        <TouchableOpacity
          style={styles.addButton}
          onPress={addTest}
        >
          <Ionicons
            name="add-circle-outline"
            size={22}
            color="#FFFFFF"
          />
          <Text style={styles.addButtonText}>
            {t('bloodTestAdd')}
          </Text>
        </TouchableOpacity>

        <View style={styles.note}>
          <Ionicons
            name="information-circle-outline"
            size={22}
            color="#269B78"
          />
          <Text style={styles.noteText}>
            {t('bloodTestInfo')}
          </Text>
        </View>
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              {t('bloodTestAddTitle')}
            </Text>

            <TextInput
              style={styles.modalInput}
              placeholder={t('bloodTestName')}
              placeholderTextColor="#9AA9A3"
              value={newName}
              onChangeText={setNewName}
            />

            <TextInput
              style={styles.modalInput}
              placeholder={t('bloodTestDate')}
              placeholderTextColor="#9AA9A3"
              value={newDate}
              onChangeText={setNewDate}
              autoCapitalize="none"
            />

            <TextInput
              style={[styles.modalInput, styles.resultInput]}
              placeholder={t('bloodTestResult')}
              placeholderTextColor="#9AA9A3"
              value={newResult}
              onChangeText={setNewResult}
              multiline
            />

            <Text style={styles.statusLabel}>
              {t('bloodTestSelectStatus')}
            </Text>

            <View style={styles.statusOptions}>
              <TouchableOpacity
                style={[
                  styles.statusOption,
                  newStatus === 'Completed' && styles.statusOptionActive,
                ]}
                onPress={() => setNewStatus('Completed')}
              >
                <Text
                  style={[
                    styles.statusOptionText,
                    newStatus === 'Completed' && styles.statusOptionTextActive,
                  ]}
                >
                  {t('bloodTestCompleted')}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.statusOption,
                  newStatus === 'Upcoming' && styles.statusOptionActive,
                ]}
                onPress={() => setNewStatus('Upcoming')}
              >
                <Text
                  style={[
                    styles.statusOptionText,
                    newStatus === 'Upcoming' && styles.statusOptionTextActive,
                  ]}
                >
                  {t('bloodTestUpcoming')}
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.modalSaveButton}
              onPress={saveTest}
            >
              <Text style={styles.modalSaveText}>
                {t('bloodTestSave')}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalCancelButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.modalCancelText}>
                {t('bloodTestCancel')}
              </Text>
            </TouchableOpacity>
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
  content: { padding: 20 },
  summaryCard: {
    backgroundColor: '#E5F5EF',
    padding: 17,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  summaryIcon: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryInfo: { flex: 1, marginLeft: 13 },
  summaryTitle: { fontSize: 16, fontWeight: 'bold', color: '#263B35' },
  summaryText: { fontSize: 12, color: '#47665B', marginTop: 5 },
  summaryCount: { alignItems: 'center' },
  countNumber: { fontSize: 23, fontWeight: 'bold', color: '#269B78' },
  countLabel: { fontSize: 11, color: '#47665B' },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 25 },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 2,
  },
  statNumber: { fontSize: 23, fontWeight: 'bold', color: '#263B35', marginTop: 6 },
  statLabel: { fontSize: 12, color: '#71847B', marginTop: 3 },
  heading: { fontSize: 19, fontWeight: 'bold', color: '#263B35', marginBottom: 15 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    borderRadius: 13,
    height: 49,
    marginBottom: 14,
  },
  searchInput: { flex: 1, marginLeft: 10, color: '#263B35', fontSize: 13 },
  filterRow: { flexDirection: 'row', gap: 8, marginBottom: 18 },
  filterButton: {
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 20,
    backgroundColor: '#E6EFEB',
  },
  activeFilter: { backgroundColor: '#269B78' },
  filterText: { color: '#557066', fontSize: 12, fontWeight: '600' },
  activeFilterText: { color: '#FFFFFF' },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#E5F5EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: { flex: 1, marginLeft: 13 },
  cardTitle: { fontSize: 13, fontWeight: 'bold', color: '#263B35' },
  date: { fontSize: 11, color: '#777777', marginTop: 5 },
  status: { fontSize: 11, color: '#269B78', fontWeight: 'bold', marginTop: 7 },
  upcoming: { color: '#D18A32' },
  deleteButton: { padding: 8 },
  empty: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 30,
    borderRadius: 16,
  },
  emptyTitle: { color: '#263B35', fontWeight: 'bold', marginTop: 10 },
  emptyText: { color: '#82958D', fontSize: 12, marginTop: 5 },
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
  note: {
    flexDirection: 'row',
    backgroundColor: '#E5F5EF',
    padding: 15,
    borderRadius: 14,
    marginTop: 18,
    alignItems: 'center',
    gap: 10,
  },
  noteText: { flex: 1, color: '#47665B', fontSize: 12, lineHeight: 18 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: 22,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
  },
  modalTitle: {
    color: '#263B35',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 18,
  },
  modalInput: {
    backgroundColor: '#F4F9F7',
    borderRadius: 12,
    padding: 14,
    color: '#263B35',
    marginBottom: 12,
    fontSize: 14,
  },
  resultInput: {
    minHeight: 75,
    textAlignVertical: 'top',
  },
  statusLabel: {
    color: '#47665B',
    fontWeight: '600',
    marginTop: 3,
    marginBottom: 10,
  },
  statusOptions: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 15,
  },
  statusOption: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#E6EFEB',
    alignItems: 'center',
  },
  statusOptionActive: {
    backgroundColor: '#269B78',
  },
  statusOptionText: {
    color: '#557066',
    fontSize: 12,
    fontWeight: '600',
  },
  statusOptionTextActive: {
    color: '#FFFFFF',
  },
  modalSaveButton: {
    backgroundColor: '#269B78',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
  },
  modalSaveText: { color: '#FFFFFF', fontWeight: 'bold' },
  modalCancelButton: {
    padding: 13,
    alignItems: 'center',
    marginTop: 5,
  },
  modalCancelText: { color: '#71847B', fontWeight: '600' },
});
