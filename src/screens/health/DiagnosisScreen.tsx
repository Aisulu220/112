
import React, { useState } from 'react';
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

export default function DiagnosisScreen() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<any>(null);
  const [filter, setFilter] = useState('All');

  const diagnoses = [
    {
      title: 'Common Cold',
      description: 'A mild viral infection',
      date: 'November 20, 2026',
      icon: 'thermometer-outline' as const,
      category: 'Respiratory',
      details: 'A common viral infection that affects the nose and throat. Common symptoms include a runny nose, sneezing and sore throat.',
    },
    {
      title: 'Migraine',
      description: 'Recurring headache condition',
      date: 'November 18, 2026',
      icon: 'fitness-outline' as const,
      category: 'Neurological',
      details: 'A condition that can cause recurring headaches, sometimes with nausea and sensitivity to light.',
    },
    {
      title: 'Allergic Rhinitis',
      description: 'Allergic reaction affecting the nose',
      date: 'November 15, 2026',
      icon: 'leaf-outline' as const,
      category: 'Allergy',
      details: 'An allergic reaction that can cause sneezing, nasal congestion and an itchy nose.',
    },
  ];

  const filtered = diagnoses.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || item.category === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.subtitle}>HEALTH CARE</Text>
        <Text style={styles.title}>My Diagnosis</Text>
        <Text style={styles.description}>
          View and manage your diagnosis records
        </Text>

        <View style={styles.headerStats}>
          <Ionicons name="document-text-outline" size={27} color="#FFFFFF" />
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.statNumber}>{diagnoses.length}</Text>
            <Text style={styles.statLabel}>Total diagnosis records</Text>
          </View>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={21} color="#269B78" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search diagnosis..."
            placeholderTextColor="#999"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={20} color="#999" />
            </TouchableOpacity>
          )}
        </View>

        <Text style={styles.heading}>Diagnosis History</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters}>
          {['All', 'Respiratory', 'Neurological', 'Allergy'].map(item => (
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

        {filtered.length > 0 ? filtered.map((item, index) => (
          <TouchableOpacity
            style={styles.card}
            key={index}
            activeOpacity={0.75}
            onPress={() => setSelected(item)}
          >
            <View style={styles.iconBox}>
              <Ionicons name={item.icon} size={27} color="#269B78" />
            </View>

            <View style={styles.info}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription}>{item.description}</Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>

            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        )) : (
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={35} color="#269B78" />
            <Text style={styles.emptyText}>No diagnosis found</Text>
          </View>
        )}

        <View style={styles.note}>
          <Ionicons name="information-circle-outline" size={22} color="#269B78" />
          <Text style={styles.noteText}>
            These are sample diagnosis records for demonstration only. They are not medical diagnoses.
          </Text>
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
            >
              <Ionicons name="close" size={25} color="#263B35" />
            </TouchableOpacity>

            {selected && (
              <>
                <View style={styles.modalIcon}>
                  <Ionicons name={selected.icon} size={35} color="#269B78" />
                </View>
                <Text style={styles.modalTitle}>{selected.title}</Text>
                <Text style={styles.modalCategory}>{selected.category}</Text>
                <Text style={styles.modalDescription}>{selected.details}</Text>
                <Text style={styles.modalDate}>Date: {selected.date}</Text>
                <TouchableOpacity
                  style={styles.modalButton}
                  onPress={() => setSelected(null)}
                >
                  <Text style={styles.modalButtonText}>Close</Text>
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
  heading: { fontSize: 19, fontWeight: 'bold', color: '#263B35', marginBottom: 15 },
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
  modalTitle: { fontSize: 22, fontWeight: 'bold', color: '#263B35', marginTop: 16 },
  modalCategory: { color: '#269B78', marginTop: 6 },
  modalDescription: { color: '#666', fontSize: 14, lineHeight: 22, marginTop: 18, textAlign: 'center' },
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
