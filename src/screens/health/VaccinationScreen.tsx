import React, { useState } from 'react';
import { usePersistentState } from '../../hooks/usePersistentState';
import { useLanguage } from '../../context/LanguageContext';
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

type Vaccine = {
  id: number;
  name: string;
  date: string;
  status: string;
};

const translations = {
  en: {
    subtitle: 'HEALTH CARE',
    title: 'Vaccinations',
    description: 'Keep track of your vaccination history',
    summaryTitle: 'Vaccination Records',
    records: 'records',
    completed: 'completed',
    search: 'Search vaccines...',
    all: 'All',
    completedFilter: 'Completed',
    upcoming: 'Upcoming',
    myVaccines: 'My Vaccines',
    empty: 'No vaccination records found',
    closeForm: 'Close Form',
    addVaccination: 'Add Vaccination',
    formTitle: 'New Vaccination Record',
    vaccineName: 'Vaccine name',
    datePlaceholder: 'Date (DD.MM.YYYY)',
    save: 'Save Record',
    note: 'These are demonstration records. Check your official vaccination documents for accurate information.',
    missingTitle: 'Missing information',
    missingMessage: 'Enter the vaccine name and date.',
    successTitle: 'Success',
    successMessage: 'Vaccination record added.',
    deleteTitle: 'Delete record',
    deleteMessage: 'Do you want to delete this record?',
    cancel: 'Cancel',
    delete: 'Delete',
  },
  ru: {
    subtitle: 'ЗАБОТА О ЗДОРОВЬЕ',
    title: 'Вакцинация',
    description: 'Следите за историей своих прививок',
    summaryTitle: 'Записи о вакцинации',
    records: 'записей',
    completed: 'завершено',
    search: 'Поиск вакцин...',
    all: 'Все',
    completedFilter: 'Завершено',
    upcoming: 'Предстоящие',
    myVaccines: 'Мои прививки',
    empty: 'Записи о вакцинации не найдены',
    closeForm: 'Закрыть форму',
    addVaccination: 'Добавить прививку',
    formTitle: 'Новая запись о вакцинации',
    vaccineName: 'Название вакцины',
    datePlaceholder: 'Дата (ДД.ММ.ГГГГ)',
    save: 'Сохранить запись',
    note: 'Это демонстрационные записи. Для получения точной информации проверьте официальные документы о вакцинации.',
    missingTitle: 'Не все данные заполнены',
    missingMessage: 'Введите название вакцины и дату.',
    successTitle: 'Успешно',
    successMessage: 'Запись о вакцинации добавлена.',
    deleteTitle: 'Удалить запись',
    deleteMessage: 'Вы действительно хотите удалить эту запись?',
    cancel: 'Отмена',
    delete: 'Удалить',
  },
  kk: {
    subtitle: 'ДЕНСАУЛЫҚҚА ҚАМҚОРЛЫҚ',
    title: 'Вакцинация',
    description: 'Вакцина алу тарихыңызды бақылаңыз',
    summaryTitle: 'Вакцинация жазбалары',
    records: 'жазба',
    completed: 'аяқталған',
    search: 'Вакциналарды іздеу...',
    all: 'Барлығы',
    completedFilter: 'Аяқталған',
    upcoming: 'Алдағы',
    myVaccines: 'Менің вакциналарым',
    empty: 'Вакцинация жазбалары табылмады',
    closeForm: 'Форманы жабу',
    addVaccination: 'Вакцина қосу',
    formTitle: 'Жаңа вакцинация жазбасы',
    vaccineName: 'Вакцина атауы',
    datePlaceholder: 'Күні (КК.АА.ЖЖЖЖ)',
    save: 'Жазбаны сақтау',
    note: 'Бұл — демонстрациялық жазбалар. Нақты ақпарат алу үшін ресми вакцинация құжаттарыңызды тексеріңіз.',
    missingTitle: 'Ақпарат жеткіліксіз',
    missingMessage: 'Вакцинаның атауы мен күнін енгізіңіз.',
    successTitle: 'Сәтті',
    successMessage: 'Вакцинация жазбасы қосылды.',
    deleteTitle: 'Жазбаны өшіру',
    deleteMessage: 'Бұл жазбаны өшіргіңіз келе ме?',
    cancel: 'Болдырмау',
    delete: 'Өшіру',
  },
};

export default function VaccinationScreen() {
  const { language } = useLanguage();
  const t = translations[language as keyof typeof translations] || translations.en;

  const [vaccines, setVaccines] = usePersistentState<Vaccine[]>('vaccines', [
    { id: 1, name: 'COVID-19 Vaccine', date: 'October 15, 2026', status: 'Completed' },
    { id: 2, name: 'Influenza Vaccine', date: 'November 10, 2026', status: 'Completed' },
    { id: 3, name: 'Tetanus Vaccine', date: 'December 05, 2026', status: 'Upcoming' },
  ]);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDate, setNewDate] = useState('');

  const filteredVaccines = vaccines.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || item.status === filter;
    return matchesSearch && matchesFilter;
  });

  const completedCount = vaccines.filter(
    item => item.status === 'Completed'
  ).length;

  const addVaccine = () => {
    if (!newName.trim() || !newDate.trim()) {
      Alert.alert(t.missingTitle, t.missingMessage);
      return;
    }

    setVaccines(prev => [
      ...prev,
      {
        id: Date.now(),
        name: newName.trim(),
        date: newDate.trim(),
        status: 'Upcoming',
      },
    ]);

    setNewName('');
    setNewDate('');
    setShowForm(false);
    Alert.alert(t.successTitle, t.successMessage);
  };

  const deleteVaccine = (id: number) => {
    Alert.alert(t.deleteTitle, t.deleteMessage, [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.delete,
        style: 'destructive',
        onPress: () => setVaccines(prev => prev.filter(item => item.id !== id)),
      },
    ]);
  };

  const filters = [
    { value: 'All', label: t.all },
    { value: 'Completed', label: t.completedFilter },
    { value: 'Upcoming', label: t.upcoming },
  ];

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.header}>
        <Text style={styles.subtitle}>{t.subtitle}</Text>
        <Text style={styles.title}>{t.title}</Text>
        <Text style={styles.description}>{t.description}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.summaryCard}>
          <Ionicons name="shield-checkmark-outline" size={32} color="#269B78" />
          <View style={styles.summaryInfo}>
            <Text style={styles.summaryTitle}>{t.summaryTitle}</Text>
            <Text style={styles.summaryText}>
              {vaccines.length} {t.records} · {completedCount} {t.completed}
            </Text>
          </View>
        </View>

        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={21} color="#888" />
          <TextInput
            style={styles.searchInput}
            placeholder={t.search}
            placeholderTextColor="#999"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <View style={styles.filters}>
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
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.headingRow}>
          <Text style={styles.heading}>{t.myVaccines}</Text>
          <Text style={styles.count}>
            {filteredVaccines.length} {t.records}
          </Text>
        </View>

        {filteredVaccines.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={35} color="#A3BDB1" />
            <Text style={styles.emptyText}>{t.empty}</Text>
          </View>
        ) : (
          filteredVaccines.map(item => (
            <View style={styles.card} key={item.id}>
              <View style={styles.iconBox}>
                <Ionicons name="medical-outline" size={27} color="#269B78" />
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
                    ? t.completedFilter
                    : t.upcoming}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteVaccine(item.id)}
                accessibilityLabel={t.delete}
              >
                <Ionicons name="trash-outline" size={19} color="#C76A6A" />
              </TouchableOpacity>
            </View>
          ))
        )}

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowForm(!showForm)}
        >
          <Ionicons name="add-circle-outline" size={22} color="#FFFFFF" />
          <Text style={styles.addButtonText}>
            {showForm ? t.closeForm : t.addVaccination}
          </Text>
        </TouchableOpacity>

        {showForm && (
          <View style={styles.form}>
            <Text style={styles.formTitle}>{t.formTitle}</Text>

            <TextInput
              style={styles.input}
              placeholder={t.vaccineName}
              placeholderTextColor="#999"
              value={newName}
              onChangeText={setNewName}
            />

            <TextInput
              style={styles.input}
              placeholder={t.datePlaceholder}
              placeholderTextColor="#999"
              value={newDate}
              onChangeText={setNewDate}
            />

            <TouchableOpacity style={styles.saveButton} onPress={addVaccine}>
              <Text style={styles.saveButtonText}>{t.save}</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.note}>
          <Ionicons name="information-circle-outline" size={22} color="#269B78" />
          <Text style={styles.noteText}>{t.note}</Text>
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
    padding: 18,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 14,
  },
  summaryInfo: { flex: 1 },
  summaryTitle: { fontSize: 16, fontWeight: 'bold', color: '#263B35' },
  summaryText: { fontSize: 12, color: '#47665B', marginTop: 5 },
  searchBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  searchInput: { flex: 1, padding: 14, color: '#263B35', fontSize: 14 },
  filters: { flexDirection: 'row', gap: 9, marginBottom: 22 },
  filterButton: {
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#E5F5EF',
  },
  activeFilter: { backgroundColor: '#269B78' },
  filterText: { color: '#47665B', fontSize: 12, fontWeight: '600' },
  activeFilterText: { color: '#FFFFFF' },
  headingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  heading: { fontSize: 19, fontWeight: 'bold', color: '#263B35' },
  count: { fontSize: 12, color: '#888' },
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
  date: { fontSize: 12, color: '#777', marginTop: 5 },
  status: { fontSize: 11, color: '#269B78', fontWeight: 'bold', marginTop: 7 },
  upcoming: { color: '#D18A32' },
  deleteButton: { padding: 8 },
  empty: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 30,
    borderRadius: 15,
    marginBottom: 15,
  },
  emptyText: { color: '#888', fontSize: 13, marginTop: 10 },
  addButton: {
    backgroundColor: '#269B78',
    padding: 15,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 5,
  },
  addButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
  form: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 15,
    marginTop: 15,
  },
  formTitle: { fontSize: 16, fontWeight: 'bold', color: '#263B35', marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#DCEBE4',
    borderRadius: 10,
    padding: 13,
    marginBottom: 11,
    color: '#263B35',
    fontSize: 13,
  },
  saveButton: {
    backgroundColor: '#269B78',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveButtonText: { color: '#FFFFFF', fontWeight: 'bold' },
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
