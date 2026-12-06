import React, { useState } from 'react';
import { usePersistentState } from '../../hooks/usePersistentState';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';

const initialTreatments = [
  {
    id: 1,
    title: 'Medication',
    description: 'Prescribed medicines',
    details: "Take medicines only according to your doctor's prescription. Record each dose as instructed.",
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

const defaultTranslationKeys: Record<number, {
  title: string;
  description: string;
  details: string;
}> = {
  1: {
    title: 'treatmentMedication',
    description: 'treatmentMedicationDescription',
    details: 'treatmentMedicationDetails',
  },
  2: {
    title: 'treatmentPhysical',
    description: 'treatmentPhysicalDescription',
    details: 'treatmentPhysicalDetails',
  },
  3: {
    title: 'treatmentCheckup',
    description: 'treatmentCheckupDescription',
    details: 'treatmentCheckupDetails',
  },
  4: {
    title: 'treatmentRest',
    description: 'treatmentRestDescription',
    details: 'treatmentRestDetails',
  },
};

export default function TreatmentScreen() {
  const { t } = useLanguage();

  const [treatments, setTreatments] = usePersistentState(
    'treatments',
    initialTreatments
  );

  const [completed, setCompleted] = usePersistentState<number[]>(
    'completedTreatments',
    []
  );

  const [selected, setSelected] = useState<number | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newDetails, setNewDetails] = useState('');

  const progress = treatments.length
    ? Math.round(
        (treatments.filter(item => completed.includes(item.id)).length /
          treatments.length) * 100
      )
    : 0;

  const toggleCompleted = (id: number) => {
    setCompleted(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const selectedTreatment = treatments.find(item => item.id === selected);

  const getTreatmentText = (
    item: typeof treatments[number],
    field: 'title' | 'description' | 'details'
  ) => {
    const keys = defaultTranslationKeys[item.id];
    if (keys) {
      return t(keys[field] as any);
    }
    return item[field];
  };

  const getStatusText = (status: string) => {
    if (status === 'Upcoming') return t('treatmentUpcoming' as any);
    return t('treatmentActive' as any);
  };

  const saveTreatment = () => {
    const title = newTitle.trim();
    const description = newDescription.trim();
    const details = newDetails.trim();

    if (!title || !description) {
      Alert.alert(
        t('treatmentValidationTitle' as any),
        t('treatmentValidationMessage' as any)
      );
      return;
    }

    const newTreatment = {
      id: Date.now(),
      title,
      description,
      details: details || description,
      icon: 'medkit-outline' as const,
      status: 'Active' as const,
    };

    setTreatments(prev => [...prev, newTreatment]);
    setNewTitle('');
    setNewDescription('');
    setNewDetails('');
    setModalVisible(false);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.subtitle}>
          {t('treatmentEyebrow' as any)}
        </Text>
        <Text style={styles.title}>
          {t('treatmentTitle' as any)}
        </Text>
        <Text style={styles.description}>
          {t('treatmentSubtitle' as any)}
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.progressCard}>
          <View style={styles.progressTop}>
            <View>
              <Text style={styles.progressTitle}>
                {t('treatmentProgress' as any)}
              </Text>
              <Text style={styles.progressSubtitle}>
                {completed.filter(id => treatments.some(item => item.id === id)).length} / {treatments.length} {t('treatmentCompletedOf' as any)}
              </Text>
            </View>
            <Text style={styles.progressNumber}>{progress}%</Text>
          </View>

          <View style={styles.progressBackground}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
        </View>

        <Text style={styles.heading}>
          {t('treatmentPlans' as any)}
        </Text>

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
                <Text style={styles.cardTitle}>
                  {getTreatmentText(item, 'title')}
                </Text>
                <Text style={styles.cardDescription}>
                  {getTreatmentText(item, 'description')}
                </Text>
                <Text style={[
                  styles.status,
                  item.status === 'Upcoming' && styles.upcoming,
                  isCompleted && styles.completedText,
                ]}>
                  {isCompleted
                    ? t('treatmentCompleted' as any)
                    : getStatusText(item.status)}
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
              {getTreatmentText(selectedTreatment, 'title')}
            </Text>
            <Text style={styles.detailsText}>
              {getTreatmentText(selectedTreatment, 'details')}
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
                  ? t('treatmentUndo' as any)
                  : t('treatmentMarkCompleted' as any)}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="add-circle-outline" size={22} color="#269B78" />
          <Text style={styles.addButtonText}>
            {t('treatmentAdd' as any)}
          </Text>
        </TouchableOpacity>

        <View style={styles.note}>
          <Ionicons
            name="information-circle-outline"
            size={22}
            color="#269B78"
          />
          <Text style={styles.noteText}>
            {t('treatmentSampleNotice' as any)}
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
              {t('treatmentNewTitle' as any)}
            </Text>

            <Text style={styles.inputLabel}>
              {t('treatmentNameLabel' as any)}
            </Text>
            <TextInput
              style={styles.input}
              value={newTitle}
              onChangeText={setNewTitle}
              placeholder={t('treatmentNamePlaceholder' as any)}
              placeholderTextColor="#999"
              maxLength={60}
            />

            <Text style={styles.inputLabel}>
              {t('treatmentDescriptionLabel' as any)}
            </Text>
            <TextInput
              style={styles.input}
              value={newDescription}
              onChangeText={setNewDescription}
              placeholder={t('treatmentDescriptionPlaceholder' as any)}
              placeholderTextColor="#999"
              maxLength={100}
            />

            <Text style={styles.inputLabel}>
              {t('treatmentDetailsLabel' as any)}
            </Text>
            <TextInput
              style={[styles.input, styles.multilineInput]}
              value={newDetails}
              onChangeText={setNewDetails}
              placeholder={t('treatmentDetailsPlaceholder' as any)}
              placeholderTextColor="#999"
              multiline
              textAlignVertical="top"
              maxLength={300}
            />

            <TouchableOpacity
              style={styles.saveButton}
              onPress={saveTreatment}
            >
              <Text style={styles.saveButtonText}>
                {t('treatmentSave' as any)}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.cancelButtonText}>
                {t('treatmentCancel' as any)}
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
  scrollContent: { paddingBottom: 24 },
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#263B35',
    marginBottom: 18,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#263B35',
    marginBottom: 7,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D8E5DF',
    borderRadius: 11,
    paddingHorizontal: 12,
    paddingVertical: 11,
    color: '#263B35',
    fontSize: 14,
  },
  multilineInput: {
    minHeight: 75,
  },
  saveButton: {
    backgroundColor: '#269B78',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  cancelButton: {
    padding: 12,
    alignItems: 'center',
    marginTop: 5,
  },
  cancelButtonText: {
    color: '#64776F',
    fontWeight: '600',
  },
});
