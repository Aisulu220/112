import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';
import { usePersistentState } from '../../hooks/usePersistentState';

type HistoryRecord = {
  id: string;
  title: string;
  details: string;
  date: string;
};

const translations = {
  en: {
    title: 'Medical History',
    subtitle: 'Your personal health records',
    description: 'Keep important information about your health in one place.',
    add: 'Add record',
    empty: 'No medical records yet',
    emptyText: 'Add your first health record to keep track of your medical history.',
    records: 'My records',
    titlePlaceholder: 'Record title',
    detailsPlaceholder: 'Description and details',
    save: 'Save record',
    cancel: 'Cancel',
    delete: 'Delete',
    deleteTitle: 'Delete record?',
    deleteText: 'This record will be permanently removed.',
    required: 'Please enter a title and description.',
    saved: 'Record saved successfully.',
    information: 'Keep your medical history up to date and share it with your doctor when needed.',
  },
  ru: {
    title: 'История болезни',
    subtitle: 'Ваша личная медицинская история',
    description: 'Храните важную информацию о здоровье в одном месте.',
    add: 'Добавить запись',
    empty: 'Медицинских записей пока нет',
    emptyText: 'Добавьте первую запись, чтобы вести историю своего здоровья.',
    records: 'Мои записи',
    titlePlaceholder: 'Название записи',
    detailsPlaceholder: 'Описание и подробности',
    save: 'Сохранить запись',
    cancel: 'Отмена',
    delete: 'Удалить',
    deleteTitle: 'Удалить запись?',
    deleteText: 'Эта запись будет удалена без возможности восстановления.',
    required: 'Введите название и описание.',
    saved: 'Запись успешно сохранена.',
    information: 'Обновляйте свою медицинскую историю и при необходимости показывайте её врачу.',
  },
  kk: {
    title: 'Медициналық тарих',
    subtitle: 'Жеке денсаулық тарихыңыз',
    description: 'Денсаулығыңыз туралы маңызды ақпаратты бір жерде сақтаңыз.',
    add: 'Жазба қосу',
    empty: 'Әзірге медициналық жазбалар жоқ',
    emptyText: 'Денсаулық тарихыңызды жүргізу үшін алғашқы жазбаңызды қосыңыз.',
    records: 'Менің жазбаларым',
    titlePlaceholder: 'Жазба атауы',
    detailsPlaceholder: 'Сипаттамасы мен мәліметтері',
    save: 'Жазбаны сақтау',
    cancel: 'Бас тарту',
    delete: 'Жою',
    deleteTitle: 'Жазбаны жоясыз ба?',
    deleteText: 'Бұл жазба біржола жойылады.',
    required: 'Жазба атауы мен сипаттамасын енгізіңіз.',
    saved: 'Жазба сәтті сақталды.',
    information: 'Медициналық тарихыңызды жаңартып отырыңыз және қажет болғанда дәрігерге көрсетіңіз.',
  },
};

export default function MedicalHistoryScreen() {
  const { language } = useLanguage();
  const t =
    translations[language as keyof typeof translations] ?? translations.en;

  const [records, setRecords] = usePersistentState<HistoryRecord[]>(
    'medicalHistoryRecords',
    [],
  );

  const [modalVisible, setModalVisible] = useState(false);
  const [recordTitle, setRecordTitle] = useState('');
  const [recordDetails, setRecordDetails] = useState('');

  const resetForm = () => {
    setRecordTitle('');
    setRecordDetails('');
    setModalVisible(false);
  };

  const saveRecord = () => {
    const cleanTitle = recordTitle.trim();
    const cleanDetails = recordDetails.trim();

    if (!cleanTitle || !cleanDetails) {
      Alert.alert(t.required);
      return;
    }

    const newRecord: HistoryRecord = {
      id: `${Date.now()}-${Math.random()}`,
      title: cleanTitle,
      details: cleanDetails,
      date: new Date().toLocaleDateString(),
    };

    setRecords(previous => [newRecord, ...previous]);
    resetForm();
    Alert.alert(t.saved);
  };

  const deleteRecord = (id: string) => {
    Alert.alert(t.deleteTitle, t.deleteText, [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.delete,
        style: 'destructive',
        onPress: () => {
          setRecords(previous => previous.filter(item => item.id !== id));
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <View style={styles.headerIcon}>
            <Ionicons name="document-text-outline" size={30} color="#FFFFFF" />
          </View>
          <Text style={styles.eyebrow}>HEALTH CARE</Text>
          <Text style={styles.headerTitle}>{t.title}</Text>
          <Text style={styles.subtitle}>{t.subtitle}</Text>
        </View>

        <View style={styles.mainContent}>
          <View style={styles.introCard}>
            <View style={styles.mainIcon}>
              <Ionicons name="folder-open-outline" size={32} color="#269B78" />
            </View>
            <Text style={styles.description}>{t.description}</Text>

            <TouchableOpacity
              style={styles.addButton}
              onPress={() => setModalVisible(true)}
              activeOpacity={0.8}
            >
              <Ionicons name="add-circle-outline" size={21} color="#FFFFFF" />
              <Text style={styles.addButtonText}>{t.add}</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>{t.records}</Text>

          {records.length === 0 ? (
            <View style={styles.emptyCard}>
              <Ionicons
                name="clipboard-outline"
                size={42}
                color="#269B78"
              />
              <Text style={styles.emptyTitle}>{t.empty}</Text>
              <Text style={styles.emptyText}>{t.emptyText}</Text>
            </View>
          ) : (
            records.map(record => (
              <View key={record.id} style={styles.recordCard}>
                <View style={styles.recordIcon}>
                  <Ionicons
                    name="document-text-outline"
                    size={24}
                    color="#269B78"
                  />
                </View>

                <View style={styles.recordContent}>
                  <Text style={styles.recordTitle}>{record.title}</Text>
                  <Text style={styles.recordDate}>{record.date}</Text>
                  <Text style={styles.recordDetails}>{record.details}</Text>
                </View>

                <TouchableOpacity
                  onPress={() => deleteRecord(record.id)}
                  style={styles.deleteButton}
                  accessibilityLabel={t.delete}
                >
                  <Ionicons name="trash-outline" size={19} color="#E05252" />
                </TouchableOpacity>
              </View>
            ))
          )}

          <View style={styles.tipCard}>
            <Ionicons
              name="information-circle-outline"
              size={23}
              color="#269B78"
            />
            <Text style={styles.tipText}>{t.information}</Text>
          </View>
        </View>
      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={resetForm}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{t.add}</Text>

            <TextInput
              style={styles.input}
              placeholder={t.titlePlaceholder}
              placeholderTextColor="#91A49C"
              value={recordTitle}
              onChangeText={setRecordTitle}
              maxLength={80}
            />

            <TextInput
              style={[styles.input, styles.detailsInput]}
              placeholder={t.detailsPlaceholder}
              placeholderTextColor="#91A49C"
              value={recordDetails}
              onChangeText={setRecordDetails}
              multiline
              textAlignVertical="top"
              maxLength={1000}
            />

            <TouchableOpacity
              style={styles.saveButton}
              onPress={saveRecord}
              activeOpacity={0.8}
            >
              <Text style={styles.saveButtonText}>{t.save}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={resetForm}
              activeOpacity={0.8}
            >
              <Text style={styles.cancelButtonText}>{t.cancel}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F9F7',
  },
  content: {
    paddingBottom: 30,
  },
  header: {
    backgroundColor: '#269B78',
    paddingHorizontal: 24,
    paddingTop: 55,
    paddingBottom: 30,
    borderBottomLeftRadius: 27,
    borderBottomRightRadius: 27,
  },
  headerIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.18)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  eyebrow: {
    color: '#D9F5E9',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 9,
  },
  subtitle: {
    color: '#E5F8EF',
    fontSize: 14,
    marginTop: 8,
  },
  mainContent: {
    padding: 20,
  },
  introCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginBottom: 25,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  mainIcon: {
    width: 62,
    height: 62,
    borderRadius: 19,
    backgroundColor: '#E5F5EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  description: {
    color: '#789087',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 13,
  },
  addButton: {
    width: '100%',
    backgroundColor: '#269B78',
    borderRadius: 13,
    paddingVertical: 14,
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  sectionTitle: {
    color: '#263B35',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 13,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 25,
    alignItems: 'center',
    marginBottom: 15,
  },
  emptyTitle: {
    color: '#263B35',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 12,
  },
  emptyText: {
    color: '#789087',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 7,
  },
  recordCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 11,
  },
  recordIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: '#E5F5EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  recordContent: {
    flex: 1,
    marginLeft: 12,
  },
  recordTitle: {
    color: '#263B35',
    fontSize: 15,
    fontWeight: 'bold',
  },
  recordDate: {
    color: '#269B78',
    fontSize: 11,
    marginTop: 5,
  },
  recordDetails: {
    color: '#60776E',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 7,
  },
  deleteButton: {
    padding: 5,
  },
  tipCard: {
    backgroundColor: '#E5F5EF',
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  tipText: {
    flex: 1,
    color: '#47665B',
    fontSize: 12,
    lineHeight: 19,
    marginLeft: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 22,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 22,
  },
  modalTitle: {
    color: '#263B35',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 18,
  },
  input: {
    backgroundColor: '#F4F9F7',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    color: '#263B35',
    fontSize: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E0ECE6',
  },
  detailsInput: {
    minHeight: 110,
  },
  saveButton: {
    backgroundColor: '#269B78',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 5,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  cancelButton: {
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 5,
  },
  cancelButtonText: {
    color: '#60776E',
    fontSize: 14,
    fontWeight: '600',
  },
});
