import React, { useState } from 'react';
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
import { usePersistentState } from '../../hooks/usePersistentState';
import { useLanguage } from '../../context/LanguageContext';

type WeightEntry = {
  id: number;
  weight: number;
  date: string;
};

const translations = {
  en: {
    title: 'Weight Tracker',
    subtitle: 'Weight monitoring',
    description: 'Track changes in your body weight',
    current: 'Current weight',
    noWeight: 'No measurements yet',
    lastMeasurement: 'Last measurement',
    today: 'Today',
    history: 'Weight history',
    addTitle: 'Add new measurement',
    placeholder: 'Enter weight (kg)',
    add: 'Save measurement',
    empty: 'Your weight history is empty',
    tipTitle: 'Information',
    tip: 'Enter your weight regularly to track changes over time. Weight records are stored on your device.',
    errorTitle: 'Invalid value',
    errorMessage: 'Enter a valid weight greater than zero.',
    successTitle: 'Saved',
    successMessage: 'Your weight measurement has been saved.',
    difference: 'Change from previous measurement',
    kg: 'kg',
    deleteTitle: 'Delete measurement',
    deleteMessage: 'Do you want to delete this measurement?',
    cancel: 'Cancel',
    delete: 'Delete',
  },
  ru: {
    title: 'Контроль веса',
    subtitle: 'Отслеживание веса',
    description: 'Следите за изменениями массы тела',
    current: 'Текущий вес',
    noWeight: 'Измерений пока нет',
    lastMeasurement: 'Последнее измерение',
    today: 'Сегодня',
    history: 'История веса',
    addTitle: 'Добавить новое измерение',
    placeholder: 'Введите вес (кг)',
    add: 'Сохранить измерение',
    empty: 'История измерений пока пуста',
    tipTitle: 'Информация',
    tip: 'Регулярно записывайте вес, чтобы отслеживать изменения. Записи хранятся на вашем устройстве.',
    errorTitle: 'Некорректное значение',
    errorMessage: 'Введите корректный вес больше нуля.',
    successTitle: 'Сохранено',
    successMessage: 'Измерение веса сохранено.',
    difference: 'Изменение относительно прошлого измерения',
    kg: 'кг',
    deleteTitle: 'Удалить измерение',
    deleteMessage: 'Вы хотите удалить это измерение?',
    cancel: 'Отмена',
    delete: 'Удалить',
  },
  kk: {
    title: 'Салмақ бақылауы',
    subtitle: 'Салмақты қадағалау',
    description: 'Дене салмағыңыздың өзгерісін бақылаңыз',
    current: 'Қазіргі салмақ',
    noWeight: 'Әзірге өлшем жоқ',
    lastMeasurement: 'Соңғы өлшем',
    today: 'Бүгін',
    history: 'Салмақ тарихы',
    addTitle: 'Жаңа өлшем қосу',
    placeholder: 'Салмақты енгізіңіз (кг)',
    add: 'Өлшемді сақтау',
    empty: 'Салмақ тарихы әзірге бос',
    tipTitle: 'Ақпарат',
    tip: 'Өзгерістерді бақылау үшін салмағыңызды тұрақты түрде жазып отырыңыз. Жазбалар құрылғыңызда сақталады.',
    errorTitle: 'Қате мән',
    errorMessage: 'Нөлден үлкен дұрыс салмақ мәнін енгізіңіз.',
    successTitle: 'Сақталды',
    successMessage: 'Салмақ өлшемі сақталды.',
    difference: 'Алдыңғы өлшеммен салыстырғандағы өзгеріс',
    kg: 'кг',
    deleteTitle: 'Өлшемді өшіру',
    deleteMessage: 'Бұл өлшемді өшіргіңіз келе ме?',
    cancel: 'Болдырмау',
    delete: 'Өшіру',
  },
};

const getToday = () => new Date().toISOString().slice(0, 10);

const formatDate = (date: string, language: string) => {
  const locale =
    language === 'kk' ? 'kk-KZ' : language === 'ru' ? 'ru-RU' : 'en-US';

  return new Date(`${date}T12:00:00`).toLocaleDateString(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

export default function WeightTrackerScreen() {
  const { language } = useLanguage();
  const t = translations[language as keyof typeof translations] || translations.en;

  const [history, setHistory] = usePersistentState<WeightEntry[]>(
    'weightTrackerHistory',
    []
  );

  const [weightInput, setWeightInput] = useState('');

  const sortedHistory = [...history].sort(
    (a, b) => b.date.localeCompare(a.date) || b.id - a.id
  );

  const currentWeight = sortedHistory[0];
  const previousWeight = sortedHistory[1];

  const difference = currentWeight && previousWeight
    ? currentWeight.weight - previousWeight.weight
    : null;

  const addWeight = () => {
    const normalizedValue = weightInput.trim().replace(',', '.');
    const parsedWeight = Number(normalizedValue);

    if (
      !normalizedValue ||
      !Number.isFinite(parsedWeight) ||
      parsedWeight <= 0 ||
      parsedWeight > 500
    ) {
      Alert.alert(t.errorTitle, t.errorMessage);
      return;
    }

    const newEntry: WeightEntry = {
      id: Date.now(),
      weight: parsedWeight,
      date: getToday(),
    };

    setHistory(previous => [...previous, newEntry]);
    setWeightInput('');
    Alert.alert(t.successTitle, t.successMessage);
  };

  const deleteWeight = (id: number) => {
    Alert.alert(t.deleteTitle, t.deleteMessage, [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.delete,
        style: 'destructive',
        onPress: () => setHistory(previous => previous.filter(item => item.id !== id)),
      },
    ]);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.title}>{t.title}</Text>
        <Text style={styles.subtitle}>{t.subtitle}</Text>
        <Text style={styles.description}>{t.description}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.mainCard}>
          <View style={styles.iconCircle}>
            <Ionicons name="scale-outline" size={38} color="#269B78" />
          </View>

          {currentWeight ? (
            <Text style={styles.weight}>
              {currentWeight.weight.toFixed(1)} {t.kg}
            </Text>
          ) : (
            <Text style={styles.emptyWeight}>— {t.kg}</Text>
          )}

          <Text style={styles.label}>{t.current}</Text>

          <View style={styles.status}>
            <Text style={styles.statusText}>
              {currentWeight
                ? `${t.lastMeasurement}: ${formatDate(currentWeight.date, language)}`
                : t.noWeight}
            </Text>
          </View>

          {difference !== null && (
            <View style={styles.differenceBox}>
              <Ionicons
                name={difference > 0 ? 'trending-up' : difference < 0 ? 'trending-down' : 'remove-outline'}
                size={19}
                color="#269B78"
              />
              <Text style={styles.differenceText}>
                {t.difference}: {difference > 0 ? '+' : ''}
                {difference.toFixed(1)} {t.kg}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.form}>
          <Text style={styles.formTitle}>{t.addTitle}</Text>

          <TextInput
            style={styles.input}
            placeholder={t.placeholder}
            placeholderTextColor="#999"
            value={weightInput}
            onChangeText={setWeightInput}
            keyboardType="decimal-pad"
            maxLength={7}
          />

          <TouchableOpacity
            style={styles.addButton}
            onPress={addWeight}
            activeOpacity={0.8}
          >
            <Ionicons name="add-circle-outline" size={21} color="#FFFFFF" />
            <Text style={styles.addButtonText}>{t.add}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>{t.history}</Text>

        {sortedHistory.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="calendar-outline" size={35} color="#A3BDB1" />
            <Text style={styles.emptyText}>{t.empty}</Text>
          </View>
        ) : (
          sortedHistory.map(item => (
            <View style={styles.card} key={item.id}>
              <View style={styles.calendarIcon}>
                <Ionicons name="calendar-outline" size={23} color="#269B78" />
              </View>

              <View style={styles.info}>
                <Text style={styles.cardTitle}>
                  {formatDate(item.date, language)}
                </Text>
                <Text style={styles.cardText}>
                  {item.date === getToday() ? t.today : t.lastMeasurement}
                </Text>
              </View>

              <Text style={styles.value}>
                {item.weight.toFixed(1)} {t.kg}
              </Text>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteWeight(item.id)}
                accessibilityLabel={t.delete}
              >
                <Ionicons name="trash-outline" size={18} color="#C76A6A" />
              </TouchableOpacity>
            </View>
          ))
        )}

        <View style={styles.tipCard}>
          <Ionicons
            name="information-circle-outline"
            size={24}
            color="#269B78"
          />
          <View style={styles.tipInfo}>
            <Text style={styles.tipTitle}>{t.tipTitle}</Text>
            <Text style={styles.tip}>{t.tip}</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F9F7',
  },
  scrollContent: {
    paddingBottom: 25,
  },
  header: {
    backgroundColor: '#269B78',
    padding: 25,
    paddingTop: 55,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#D5F5E8',
    fontSize: 17,
    marginTop: 8,
  },
  description: {
    color: '#E5F8EF',
    fontSize: 14,
    marginTop: 8,
  },
  content: {
    padding: 20,
  },
  mainCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 25,
    alignItems: 'center',
    marginBottom: 20,
  },
  iconCircle: {
    width: 68,
    height: 68,
    borderRadius: 22,
    backgroundColor: '#E5F5EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  weight: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#263B35',
    marginTop: 12,
  },
  emptyWeight: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#A3BDB1',
    marginTop: 12,
  },
  label: {
    color: '#789087',
    fontSize: 14,
    marginTop: 5,
  },
  status: {
    backgroundColor: '#E5F5EF',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    marginTop: 18,
  },
  statusText: {
    color: '#269B78',
    fontWeight: 'bold',
    fontSize: 12,
    textAlign: 'center',
  },
  differenceBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 15,
  },
  differenceText: {
    color: '#47665B',
    fontSize: 12,
    fontWeight: '600',
  },
  form: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 25,
  },
  formTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#263B35',
    marginBottom: 13,
  },
  input: {
    backgroundColor: '#F4F9F7',
    borderWidth: 1,
    borderColor: '#DCEBE4',
    borderRadius: 11,
    padding: 14,
    color: '#263B35',
    fontSize: 15,
    marginBottom: 12,
  },
  addButton: {
    backgroundColor: '#269B78',
    padding: 14,
    borderRadius: 11,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#263B35',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  calendarIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#E5F5EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#263B35',
  },
  cardText: {
    fontSize: 12,
    color: '#789087',
    marginTop: 4,
  },
  value: {
    color: '#269B78',
    fontWeight: 'bold',
    fontSize: 14,
  },
  deleteButton: {
    padding: 8,
    marginLeft: 3,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 28,
    alignItems: 'center',
    marginBottom: 15,
  },
  emptyText: {
    color: '#789087',
    fontSize: 13,
    marginTop: 10,
    textAlign: 'center',
  },
  tipCard: {
    backgroundColor: '#E5F5EF',
    borderRadius: 15,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  tipInfo: {
    flex: 1,
    marginLeft: 12,
  },
  tipTitle: {
    color: '#263B35',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  tip: {
    color: '#47665B',
    fontSize: 13,
    lineHeight: 19,
  },
});
