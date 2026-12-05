
import React, { useState } from 'react';
import { usePersistentState } from '../../hooks/usePersistentState';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Insurance = {
  id: number;
  name: string;
  shortName: string;
  status: string;
  date: string;
  icon: 'shield-checkmark-outline' | 'heart-outline';
};

export default function InsuranceScreen() {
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
  const [filter, setFilter] = useState('Барлығы');

  const filtered = insurance.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'Барлығы' || item.status === filter;
    return matchesSearch && matchesFilter;
  });

  const addInsurance = () => {
    Alert.prompt(
      'Сақтандыру қосу',
      'Сақтандыру атауын енгізіңіз:',
      name => {
        if (name?.trim()) {
          setInsurance(previous => [
            ...previous,
            {
              id: Date.now(),
              name: name.trim(),
              shortName: 'Жаңа',
              status: 'Белсенді',
              date: 'Көрсетілмеген',
              icon: 'shield-checkmark-outline',
            },
          ]);
        }
      }
    );
  };

  const deleteInsurance = (id: number) => {
    Alert.alert('Сақтандыруды өшіру', 'Бұл жазбаны өшіргіңіз келе ме?', [
      { text: 'Болдырмау', style: 'cancel' },
      {
        text: 'Өшіру',
        style: 'destructive',
        onPress: () => setInsurance(previous => previous.filter(item => item.id !== id)),
      },
    ]);
  };

  const activeCount = insurance.filter(item => item.status === 'Белсенді').length;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Медициналық сақтандыру</Text>
        <Text style={styles.subtitle}>Сақтандыруларыңыз туралы ақпарат</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.mainCard}>
          <View style={styles.mainIcon}>
            <Ionicons name="shield-checkmark" size={32} color="#FFFFFF" />
          </View>
          <Text style={styles.mainTitle}>Сақтандыру мәртебесі</Text>
          <Text style={styles.mainStatus}>
            {activeCount > 0 ? 'Белсенді' : 'Белсенді сақтандыру жоқ'}
          </Text>
          <Text style={styles.mainDescription}>
            Сізде {activeCount} белсенді сақтандыру жазбасы бар.
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Ionicons name="shield-checkmark-outline" size={23} color="#269B78" />
            <Text style={styles.statNumber}>{insurance.length}</Text>
            <Text style={styles.statLabel}>Барлығы</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="checkmark-circle-outline" size={23} color="#269B78" />
            <Text style={styles.statNumber}>{activeCount}</Text>
            <Text style={styles.statLabel}>Белсенді</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Менің сақтандыруларым</Text>

        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color="#82958D" />
          <TextInput
            style={styles.searchInput}
            placeholder="Сақтандыруды іздеу..."
            placeholderTextColor="#9AA9A3"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <View style={styles.filterRow}>
          {['Барлығы', 'Белсенді', 'Мерзімі аяқталған'].map(item => (
            <TouchableOpacity
              key={item}
              style={[styles.filterButton, filter === item && styles.activeFilter]}
              onPress={() => setFilter(item)}
            >
              <Text style={[styles.filterText, filter === item && styles.activeFilterText]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="document-text-outline" size={38} color="#A5B8AF" />
            <Text style={styles.emptyTitle}>Сақтандыру табылмады</Text>
            <Text style={styles.emptyText}>Іздеу сөзін немесе сүзгіні өзгертіңіз</Text>
          </View>
        ) : (
          filtered.map(item => (
            <TouchableOpacity
              style={styles.card}
              key={item.id}
              onPress={() => Alert.alert(
                item.name,
                `Түрі: ${item.shortName}\nМәртебесі: ${item.status}\nЖарамдылық мерзімі: ${item.date}`
              )}
            >
              <View style={styles.cardTop}>
                <View style={styles.iconBox}>
                  <Ionicons name={item.icon} size={25} color="#269B78" />
                </View>
                <View style={styles.info}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.shortName}>{item.shortName}</Text>
                </View>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => deleteInsurance(item.id)}
                >
                  <Ionicons name="trash-outline" size={19} color="#C76C6C" />
                </TouchableOpacity>
              </View>

              <View style={styles.divider} />

              <View style={styles.bottomRow}>
                <View>
                  <Text style={styles.label}>Мәртебесі</Text>
                  <Text style={styles.active}>{item.status}</Text>
                </View>
                <View>
                  <Text style={styles.label}>Жарамдылық мерзімі</Text>
                  <Text style={styles.date}>{item.date}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}

        <TouchableOpacity style={styles.addButton} onPress={addInsurance}>
          <Ionicons name="add-circle-outline" size={22} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Сақтандыру қосу</Text>
        </TouchableOpacity>

        <View style={styles.noteCard}>
          <Ionicons name="information-circle-outline" size={23} color="#269B78" />
          <Text style={styles.note}>
            Көрсетілген мәліметтер — үлгі деректер. Нақты сақтандыру мәртебесін ресми жүйеден тексеріңіз.
          </Text>
        </View>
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
  card: { backgroundColor: '#FFFFFF', padding: 17, borderRadius: 16, marginBottom: 15, elevation: 2 },
  cardTop: { flexDirection: 'row', alignItems: 'center' },
  iconBox: { width: 48, height: 48, borderRadius: 14, backgroundColor: '#E5F5EF', alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1, marginLeft: 12 },
  name: { color: '#263B35', fontSize: 14, fontWeight: 'bold' },
  shortName: { color: '#8A9D95', fontSize: 12, marginTop: 4 },
  deleteButton: { padding: 8 },
  divider: { height: 1, backgroundColor: '#EEF2F0', marginVertical: 15 },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { color: '#8A9D95', fontSize: 12 },
  active: { color: '#269B78', fontSize: 14, fontWeight: 'bold', marginTop: 5 },
  date: { color: '#263B35', fontSize: 14, fontWeight: 'bold', marginTop: 5 },
  empty: { alignItems: 'center', backgroundColor: '#FFFFFF', padding: 30, borderRadius: 16 },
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
  noteCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', padding: 15, borderRadius: 14, marginTop: 18, marginBottom: 25 },
  note: { flex: 1, color: '#47665B', fontSize: 12, marginLeft: 10, lineHeight: 18 },
});
