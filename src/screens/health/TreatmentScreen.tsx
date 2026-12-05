
import React, { useState } from 'react';
import { usePersistentState } from '../../hooks/usePersistentState';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const initialTreatments = [
  {
    id: 1,
    title: 'Medication',
    description: 'Prescribed medicines',
    details: 'Take medicines only according to your doctor’s prescription. Record each dose as instructed.',
    icon: 'medkit-outline' as const,
    status: 'Active',
  },
  {
    id: 2,
    title: 'Physical Therapy',
    description: 'Exercises and rehabilitation',
    details: 'Follow the exercise program recommended by your healthcare professional.',
    icon: 'fitness-outline' as const,
    status: 'Active',
  },
  {
    id: 3,
    title: 'Regular Checkup',
    description: 'Routine medical examination',
    details: 'Attend your scheduled appointment and discuss your recovery with your doctor.',
    icon: 'clipboard-outline' as const,
    status: 'Upcoming',
  },
  {
    id: 4,
    title: 'Rest and Recovery',
    description: 'Sleep and daily recovery',
    details: 'Maintain a regular sleep schedule and allow enough time for recovery.',
    icon: 'bed-outline' as const,
    status: 'Active',
  },
];

export default function TreatmentScreen() {
  const [treatments, setTreatments] = usePersistentState('treatments', initialTreatments);
  const [completed, setCompleted] = usePersistentState<number[]>('completedTreatments', []);
  const [selected, setSelected] = useState<number | null>(null);

  const progress = Math.round(
    (completed.length / treatments.length) * 100
  );

  const toggleCompleted = (id: number) => {
    setCompleted(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const selectedTreatment = treatments.find(item => item.id === selected);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.subtitle}>HEALTH CARE</Text>
        <Text style={styles.title}>My Treatments</Text>
        <Text style={styles.description}>
          Manage your treatment plans
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.progressCard}>
          <View style={styles.progressTop}>
            <View>
              <Text style={styles.progressTitle}>Treatment Progress</Text>
              <Text style={styles.progressSubtitle}>
                {completed.length} of {treatments.length} completed
              </Text>
            </View>
            <Text style={styles.progressNumber}>{progress}%</Text>
          </View>

          <View style={styles.progressBackground}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
        </View>

        <Text style={styles.heading}>Treatment Plans</Text>

        {treatments.map(item => {
          const isCompleted = completed.includes(item.id);

          return (
            <TouchableOpacity
              style={styles.card}
              key={item.id}
              onPress={() => setSelected(
                selected === item.id ? null : item.id
              )}
              activeOpacity={0.8}
            >
              <View style={styles.iconBox}>
                <Ionicons name={item.icon} size={27} color="#269B78" />
              </View>

              <View style={styles.info}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDescription}>
                  {item.description}
                </Text>
                <Text style={[
                  styles.status,
                  item.status === 'Upcoming' && styles.upcoming,
                  isCompleted && styles.completedText,
                ]}>
                  {isCompleted ? 'Completed' : item.status}
                </Text>
              </View>

              <Ionicons
                name={selected === item.id ? 'chevron-up' : 'chevron-down'}
                size={20}
                color="#999"
              />
            </TouchableOpacity>
          );
        })}

        {selectedTreatment && (
          <View style={styles.detailsCard}>
            <Text style={styles.detailsTitle}>
              {selectedTreatment.title}
            </Text>
            <Text style={styles.detailsText}>
              {selectedTreatment.details}
            </Text>

            <TouchableOpacity
              style={[
                styles.completeButton,
                completed.includes(selectedTreatment.id) && styles.undoButton,
              ]}
              onPress={() => toggleCompleted(selectedTreatment.id)}
            >
              <Ionicons
                name={
                  completed.includes(selectedTreatment.id)
                    ? 'refresh-outline'
                    : 'checkmark-circle-outline'
                }
                size={20}
                color="#FFFFFF"
              />
              <Text style={styles.completeButtonText}>
                {completed.includes(selectedTreatment.id)
                  ? 'Undo Completion'
                  : 'Mark as Completed'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity
          style={styles.addButton}
          onPress={() =>
            Alert.alert(
              'Treatment Plan',
              'New treatment plans should be added using instructions from your doctor.'
            )
          }
        >
          <Ionicons name="add-circle-outline" size={22} color="#269B78" />
          <Text style={styles.addButtonText}>Add Treatment Plan</Text>
        </TouchableOpacity>

        <View style={styles.note}>
          <Ionicons name="information-circle-outline" size={22} color="#269B78" />
          <Text style={styles.noteText}>
            These are demonstration treatment plans. Always follow your doctor's instructions.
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
  progressCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 17,
    marginBottom: 25,
    elevation: 2,
  },
  progressTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressTitle: { fontSize: 16, fontWeight: 'bold', color: '#263B35' },
  progressSubtitle: { fontSize: 12, color: '#888', marginTop: 6 },
  progressNumber: { fontSize: 23, fontWeight: 'bold', color: '#269B78' },
  progressBackground: {
    height: 9,
    backgroundColor: '#E5F5EF',
    borderRadius: 10,
    marginTop: 17,
    overflow: 'hidden',
  },
  progressFill: {
    height: 9,
    backgroundColor: '#269B78',
    borderRadius: 10,
  },
  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#263B35',
    marginBottom: 18,
  },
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
  cardDescription: { fontSize: 12, color: '#777', marginTop: 5 },
  status: { fontSize: 11, color: '#269B78', fontWeight: 'bold', marginTop: 7 },
  upcoming: { color: '#D18A32' },
  completedText: { color: '#269B78' },
  detailsCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 16,
    marginBottom: 15,
    elevation: 2,
  },
  detailsTitle: { fontSize: 17, fontWeight: 'bold', color: '#263B35' },
  detailsText: { fontSize: 13, color: '#64776F', lineHeight: 21, marginTop: 10 },
  completeButton: {
    backgroundColor: '#269B78',
    padding: 13,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
  },
  undoButton: { backgroundColor: '#64776F' },
  completeButtonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 13 },
  addButton: {
    borderWidth: 1,
    borderColor: '#269B78',
    borderStyle: 'dashed',
    padding: 15,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 9,
    marginTop: 5,
  },
  addButtonText: { color: '#269B78', fontWeight: 'bold', fontSize: 14 },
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
});
