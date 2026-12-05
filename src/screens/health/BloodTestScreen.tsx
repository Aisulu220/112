
import React, { useState } from 'react';
import { usePersistentState } from '../../hooks/usePersistentState';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Test = {
  id: number;
  name: string;
  date: string;
  status: 'Completed' | 'Upcoming';
  icon: 'water-outline' | 'fitness-outline' | 'pulse-outline' | 'flask-outline';
};

export default function BloodTestScreen() {
  const [tests, setTests] = usePersistentState<Test[]>('bloodTests', [
    { id: 1, name: 'Complete Blood Count', date: 'November 20, 2026', status: 'Completed', icon: 'water-outline' },
    { id: 2, name: 'Blood Glucose Test', date: 'November 18, 2026', status: 'Completed', icon: 'fitness-outline' },
    { id: 3, name: 'Cholesterol Test', date: 'December 05, 2026', status: 'Upcoming', icon: 'pulse-outline' },
    { id: 4, name: 'Hemoglobin Test', date: 'November 10, 2026', status: 'Completed', icon: 'flask-outline' },
  ]);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const completed = tests.filter(item => item.status === 'Completed').length;
  const upcoming = tests.filter(item => item.status === 'Upcoming').length;

  const filteredTests = tests.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || item.status === filter;
    return matchesSearch && matchesFilter;
  });

  const addTest = () => {
    Alert.prompt(
      'Add Blood Test',
      'Enter the test name:',
      (name) => {
        if (name && name.trim()) {
          setTests(previous => [
            ...previous,
            {
              id: Date.now(),
              name: name.trim(),
              date: new Date().toLocaleDateString('en-US', {
                month: 'long',
                day: '2-digit',
                year: 'numeric',
              }),
              status: 'Upcoming',
              icon: 'flask-outline',
            },
          ]);
        }
      }
    );
  };

  const deleteTest = (id: number) => {
    Alert.alert('Delete Test', 'Are you sure you want to delete this record?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => setTests(previous => previous.filter(item => item.id !== id)),
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.subtitle}>HEALTH CARE</Text>
        <Text style={styles.title}>Blood Tests</Text>
        <Text style={styles.description}>Manage your laboratory test records</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.summaryCard}>
          <View style={styles.summaryIcon}>
            <Ionicons name="flask-outline" size={30} color="#269B78" />
          </View>
          <View style={styles.summaryInfo}>
            <Text style={styles.summaryTitle}>Laboratory Tests</Text>
            <Text style={styles.summaryText}>{tests.length} test records</Text>
          </View>
          <View style={styles.summaryCount}>
            <Text style={styles.countNumber}>{completed}</Text>
            <Text style={styles.countLabel}>Done</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Ionicons name="checkmark-circle-outline" size={23} color="#269B78" />
            <Text style={styles.statNumber}>{completed}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="time-outline" size={23} color="#D18A32" />
            <Text style={styles.statNumber}>{upcoming}</Text>
            <Text style={styles.statLabel}>Upcoming</Text>
          </View>
        </View>

        <Text style={styles.heading}>My Blood Tests</Text>

        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={21} color="#82958D" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search blood tests..."
            placeholderTextColor="#9AA9A3"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={20} color="#82958D" />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.filterRow}>
          {['All', 'Completed', 'Upcoming'].map(item => (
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

        {filteredTests.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={38} color="#A5B8AF" />
            <Text style={styles.emptyTitle}>No tests found</Text>
            <Text style={styles.emptyText}>Try another search or filter</Text>
          </View>
        ) : (
          filteredTests.map(item => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() => Alert.alert(item.name, `Date: ${item.date}\nStatus: ${item.status}`)}
              onLongPress={() => deleteTest(item.id)}
            >
              <View style={styles.iconBox}>
                <Ionicons name={item.icon} size={26} color="#269B78" />
              </View>

              <View style={styles.info}>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.date}>{item.date}</Text>
                <Text style={[
                  styles.status,
                  item.status === 'Upcoming' && styles.upcoming,
                ]}>
                  {item.status}
                </Text>
              </View>

              <TouchableOpacity onPress={() => deleteTest(item.id)} style={styles.deleteButton}>
                <Ionicons name="trash-outline" size={19} color="#C76C6C" />
              </TouchableOpacity>
            </TouchableOpacity>
          ))
        )}

        <TouchableOpacity style={styles.addButton} onPress={addTest}>
          <Ionicons name="add-circle-outline" size={22} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Add Blood Test</Text>
        </TouchableOpacity>

        <View style={styles.note}>
          <Ionicons name="information-circle-outline" size={22} color="#269B78" />
          <Text style={styles.noteText}>
            These are sample laboratory records. Consult your doctor about your test results.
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
  noteText: { flex: 1, color: '#47665B', fontSize: 12 },
});
