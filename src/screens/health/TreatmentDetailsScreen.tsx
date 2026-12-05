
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

export default function TreatmentDetailsScreen() {
  const [checked, setChecked] = usePersistentState<number[]>('completedTreatmentTasks', []);
  const [reminderEnabled, setReminderEnabled] = usePersistentState<boolean>('treatmentReminderEnabled', false);

  const tasks = [
    'Follow the prescribed treatment schedule',
    'Record your treatment progress',
    'Monitor how you feel',
    'Attend your scheduled checkup',
  ];

  const reminders = [
    {
      icon: 'time-outline' as const,
      text: 'Follow the schedule prescribed by your doctor.',
    },
    {
      icon: 'document-text-outline' as const,
      text: 'Keep track of your treatment progress.',
    },
    {
      icon: 'alert-circle-outline' as const,
      text: 'Contact your doctor if you experience unexpected side effects.',
    },
  ];

  const progress = Math.round((checked.length / tasks.length) * 100);

  const toggleTask = (index: number) => {
    setChecked(prev =>
      prev.includes(index)
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.subtitle}>HEALTH CARE</Text>
        <Text style={styles.title}>Treatment Details</Text>
        <Text style={styles.description}>
          Information about your treatment plan
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.mainCard}>
          <View style={styles.iconBox}>
            <Ionicons name="medkit-outline" size={35} color="#269B78" />
          </View>
          <Text style={styles.cardTitle}>Medication Treatment</Text>
          <Text style={styles.status}>Sample Treatment</Text>
          <Text style={styles.cardDescription}>
            Follow your healthcare professional's instructions for your treatment.
          </Text>
        </View>

        <Text style={styles.heading}>Treatment Information</Text>

        <View style={styles.infoCard}>
          <Text style={styles.label}>Treatment Type</Text>
          <Text style={styles.value}>Medication</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>Start Date</Text>
          <Text style={styles.value}>November 20, 2026</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>Doctor</Text>
          <Text style={styles.value}>Dr. Sarah Wilson</Text>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Treatment Progress</Text>
            <Text style={styles.progressPercent}>{progress}%</Text>
          </View>
          <View style={styles.progressBackground}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressCaption}>
            {checked.length} of {tasks.length} steps completed
          </Text>
        </View>

        <Text style={styles.heading}>Daily Treatment Checklist</Text>

        {tasks.map((task, index) => {
          const done = checked.includes(index);

          return (
            <TouchableOpacity
              key={index}
              style={styles.task}
              onPress={() => toggleTask(index)}
            >
              <Ionicons
                name={done ? 'checkmark-circle' : 'ellipse-outline'}
                size={23}
                color="#269B78"
              />
              <Text style={[styles.taskText, done && styles.taskDone]}>
                {task}
              </Text>
            </TouchableOpacity>
          );
        })}

        <Text style={styles.heading}>Important Reminders</Text>

        {reminders.map((item, index) => (
          <View style={styles.reminder} key={index}>
            <Ionicons name={item.icon} size={23} color="#269B78" />
            <Text style={styles.reminderText}>{item.text}</Text>
          </View>
        ))}

        <TouchableOpacity
          style={styles.reminderButton}
          onPress={() => {
            setReminderEnabled(!reminderEnabled);
            Alert.alert(
              'Reminder',
              reminderEnabled
                ? 'Reminder preference turned off.'
                : 'Reminder preference turned on. Notifications are not scheduled yet.'
            );
          }}
        >
          <Ionicons name="notifications-outline" size={22} color="#269B78" />
          <Text style={styles.reminderButtonText}>
            {reminderEnabled ? 'Turn Off Reminder' : 'Enable Reminder'}
          </Text>
          <Ionicons
            name={reminderEnabled ? 'toggle' : 'toggle-outline'}
            size={30}
            color="#269B78"
          />
        </TouchableOpacity>

        <View style={styles.note}>
          <Ionicons name="information-circle-outline" size={21} color="#269B78" />
          <Text style={styles.noteText}>
            This is sample information, not a real medical prescription. Follow your doctor's instructions.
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
  mainCard: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 25,
    elevation: 2,
  },
  iconBox: {
    width: 70,
    height: 70,
    borderRadius: 20,
    backgroundColor: '#E5F5EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#263B35',
    marginTop: 14,
    textAlign: 'center',
  },
  status: { color: '#269B78', fontSize: 12, fontWeight: 'bold', marginTop: 7 },
  cardDescription: {
    fontSize: 13,
    color: '#777',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 20,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#263B35',
    marginBottom: 15,
    marginTop: 10,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 1,
  },
  label: { fontSize: 12, color: '#888' },
  value: { fontSize: 15, fontWeight: 'bold', color: '#263B35', marginTop: 6 },
  progressCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 16,
    marginTop: 12,
    marginBottom: 18,
    elevation: 2,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressTitle: { fontSize: 15, fontWeight: 'bold', color: '#263B35' },
  progressPercent: { fontSize: 18, fontWeight: 'bold', color: '#269B78' },
  progressBackground: {
    height: 9,
    backgroundColor: '#E5F5EF',
    borderRadius: 10,
    marginTop: 15,
    overflow: 'hidden',
  },
  progressFill: { height: 9, backgroundColor: '#269B78', borderRadius: 10 },
  progressCaption: { fontSize: 11, color: '#888', marginTop: 9 },
  task: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  taskText: { flex: 1, fontSize: 13, color: '#47665B' },
  taskDone: { textDecorationLine: 'line-through', color: '#999' },
  reminder: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    gap: 12,
    elevation: 1,
  },
  reminderText: { flex: 1, fontSize: 13, color: '#47665B', lineHeight: 19 },
  reminderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E5F5EF',
    padding: 15,
    borderRadius: 14,
    marginTop: 8,
    gap: 10,
  },
  reminderButtonText: { flex: 1, color: '#269B78', fontWeight: 'bold', fontSize: 14 },
  note: {
    flexDirection: 'row',
    backgroundColor: '#E5F5EF',
    padding: 15,
    borderRadius: 14,
    marginTop: 18,
    gap: 10,
  },
  noteText: { flex: 1, color: '#47665B', fontSize: 12, lineHeight: 19 },
});
