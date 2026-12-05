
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

type Allergy = {
  id: number;
  name: string;
  type: string;
  reaction: string;
  severity: 'Орташа' | 'Жоғары' | 'Төмен';
  icon: 'cloud-outline' | 'paw-outline' | 'nutrition-outline' | 'leaf-outline';
};

export default function AllergyScreen() {
  const [allergies, setAllergies] = usePersistentState<Allergy[]>('allergies', [
    { id: 1, name: 'Шаң', type: 'Қоршаған орта', reaction: 'Түшкіру, мұрын бітелуі', severity: 'Орташа', icon: 'cloud-outline' },
    { id: 2, name: 'Мысық жүні', type: 'Жануарлар', reaction: 'Көздің қышуы, қызаруы', severity: 'Жоғары', icon: 'paw-outline' },
    { id: 3, name: 'Жаңғақ', type: 'Тағам', reaction: 'Тері бөртпесі', severity: 'Жоғары', icon: 'nutrition-outline' },
  ]);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Барлығы');

  const filtered = allergies.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'Барлығы' || item.type === filter;
    return matchesSearch && matchesFilter;
  });

  const addAllergy = () => {
    Alert.prompt(
      'Аллергия қосу',
      'Аллергия атауын енгізіңіз:',
      name => {
        if (name?.trim()) {
          Alert.prompt(
            'Белгілері',
            'Аллергия белгілерін енгізіңіз:',
            reaction => {
              setAllergies(previous => [
                ...previous,
                {
                  id: Date.now(),
                  name: name.trim(),
                  type: 'Басқа',
                  reaction: reaction?.trim() || 'Көрсетілмеген',
                  severity: 'Орташа',
                  icon: 'leaf-outline',
                },
              ]);
            }
          );
        }
      }
    );
  };

  const deleteAllergy = (id: number) => {
    Alert.alert('Аллергияны өшіру', 'Бұл жазбаны өшіргіңіз келе ме?', [
      { text: 'Болдырмау', style: 'cancel' },
      {
        text: 'Өшіру',
        style: 'destructive',
        onPress: () => setAllergies(previous => previous.filter(item => item.id !== id)),
      },
    ]);
  };

  const editAllergy = (item: Allergy) => {
    Alert.alert(item.name, 'Қандай әрекет орындағыңыз келеді?', [
      { text: 'Жабу', style: 'cancel' },
      {
        text: 'Өшіру',
        style: 'destructive',
        onPress: () => deleteAllergy(item.id),
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Менің аллергияларым</Text>
        <Text style={styles.subtitle}>Аллергия туралы жеке ақпарат</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.infoCard}>
          <Ionicons name="shield-checkmark-outline" size={30} color="#269B78" />
          <View style={styles.infoText}>
            <Text style={styles.infoTitle}>Денсаулығыңызды қорғаңыз</Text>
            <Text style={styles.infoDescription}>
              Аллергияларыңызды бақылап, дәрігерге хабарлауды ұмытпаңыз.
            </Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{allergies.length}</Text>
            <Text style={styles.statLabel}>Барлық аллергия</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statNumber, { color: '#C64D4D' }]}>
              {allergies.filter(item => item.severity === 'Жоғары').length}
            </Text>
            <Text style={styles.statLabel}>Жоғары деңгей</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Тіркелген аллергиялар</Text>

        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color="#82958D" />
          <TextInput
            style={styles.searchInput}
            placeholder="Аллергияны іздеу..."
            placeholderTextColor="#9AA9A3"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters}>
          {['Барлығы', 'Тағам', 'Жануарлар', 'Қоршаған орта'].map(item => (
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
        </ScrollView>

        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={38} color="#A5B8AF" />
            <Text style={styles.emptyTitle}>Аллергия табылмады</Text>
            <Text style={styles.emptyText}>Іздеу сөзін немесе сүзгіні өзгертіңіз</Text>
          </View>
        ) : (
          filtered.map(item => (
            <TouchableOpacity
              style={styles.card}
              key={item.id}
              onPress={() => editAllergy(item)}
            >
              <View style={styles.cardTop}>
                <View style={styles.iconBox}>
                  <Ionicons name={item.icon} size={25} color="#269B78" />
                </View>

                <View style={styles.nameBox}>
                  <Text style={styles.allergyName}>{item.name}</Text>
                  <Text style={styles.type}>{item.type}</Text>
                </View>

                <TouchableOpacity onPress={() => deleteAllergy(item.id)} style={styles.deleteButton}>
                  <Ionicons name="trash-outline" size={19} color="#C76C6C" />
                </TouchableOpacity>
              </View>

              <View style={styles.divider} />

              <Text style={styles.label}>Белгілері</Text>
              <Text style={styles.reaction}>{item.reaction}</Text>

              <View style={styles.severityRow}>
                <Text style={styles.label}>Қауіптілік деңгейі</Text>
                <Text style={[
                  styles.severity,
                  item.severity === 'Жоғары' ? styles.high :
                  item.severity === 'Төмен' ? styles.low : styles.medium,
                ]}>
                  {item.severity}
                </Text>
              </View>
            </TouchableOpacity>
          ))
        )}

        <TouchableOpacity style={styles.addButton} onPress={addAllergy}>
          <Ionicons name="add-circle-outline" size={22} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Аллергия қосу</Text>
        </TouchableOpacity>

        <View style={styles.noteCard}>
          <Ionicons name="information-circle-outline" size={22} color="#269B78" />
          <Text style={styles.note}>
            Бұл — үлгі ақпарат. Нақты аллергияларыңызды дәрігермен анықтаңыз.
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
  headerTitle: { color: '#FFFFFF', fontSize: 27, fontWeight: 'bold' },
  subtitle: { color: '#D5F5E8', fontSize: 14, marginTop: 8 },
  content: { padding: 20 },
  infoCard: {
    backgroundColor: '#E5F5EF',
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  infoText: { flex: 1, marginLeft: 12 },
  infoTitle: { color: '#263B35', fontSize: 16, fontWeight: 'bold' },
  infoDescription: { color: '#47665B', fontSize: 13, marginTop: 5, lineHeight: 19 },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 25 },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 2,
  },
  statNumber: { fontSize: 24, fontWeight: 'bold', color: '#269B78' },
  statLabel: { fontSize: 12, color: '#71847B', marginTop: 5 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#263B35', marginBottom: 15 },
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
  filters: { marginBottom: 17, flexGrow: 0 },
  filterButton: {
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: '#E6EFEB',
    marginRight: 8,
  },
  activeFilter: { backgroundColor: '#269B78' },
  filterText: { color: '#557066', fontSize: 12, fontWeight: '600' },
  activeFilterText: { color: '#FFFFFF' },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 16,
    marginBottom: 15,
    elevation: 2,
  },
  cardTop: { flexDirection: 'row', alignItems: 'center' },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#E5F5EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameBox: { flex: 1, marginLeft: 12 },
  allergyName: { fontSize: 17, fontWeight: 'bold', color: '#263B35' },
  type: { fontSize: 13, color: '#8A9D95', marginTop: 4 },
  deleteButton: { padding: 8 },
  divider: { height: 1, backgroundColor: '#EEF2F0', marginVertical: 15 },
  label: { color: '#8A9D95', fontSize: 13 },
  reaction: { color: '#263B35', fontSize: 14, marginTop: 5 },
  severityRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 15 },
  severity: {
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    overflow: 'hidden',
  },
  high: { color: '#C64D4D', backgroundColor: '#FCE8E8' },
  medium: { color: '#B78327', backgroundColor: '#FFF3D9' },
  low: { color: '#269B78', backgroundColor: '#E5F5EF' },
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
  noteCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 14,
    marginTop: 18,
    marginBottom: 25,
  },
  note: { flex: 1, color: '#47665B', fontSize: 13, marginLeft: 10, lineHeight: 19 },
});
