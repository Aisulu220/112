import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePersistentState } from '../../hooks/usePersistentState';
import { useLanguage } from '../../context/LanguageContext';

const translations = {
  en: {
    subtitle: 'HEALTH CARE',
    title: 'Treatment Details',
    description: 'Information about your treatment plan',
    medication: 'Medication Treatment',
    status: 'Sample Treatment',
    cardDescription: "Follow your healthcare professional's instructions for your treatment.",
    information: 'Treatment Information',
    type: 'Treatment Type',
    medicationType: 'Medication',
    startDate: 'Start Date',
    date: 'November 20, 2026',
    doctor: 'Doctor',
    doctorName: 'Dr. Sarah Wilson',
    progress: 'Treatment Progress',
    steps: 'steps completed',
    checklist: 'Daily Treatment Checklist',
    tasks: [
      'Follow the prescribed treatment schedule',
      'Record your treatment progress',
      'Monitor how you feel',
      'Attend your scheduled checkup',
    ],
    reminders: 'Important Reminders',
    reminderItems: [
      'Follow the schedule prescribed by your doctor.',
      'Keep track of your treatment progress.',
      'Contact your doctor if you experience unexpected side effects.',
    ],
    enable: 'Enable Reminder',
    disable: 'Turn Off Reminder',
    reminder: 'Reminder',
    enabled: 'Reminder preference turned on. Notifications are not scheduled yet.',
    disabled: 'Reminder preference turned off.',
    note: "This is sample information, not a real medical prescription. Follow your doctor's instructions.",
  },
  ru: {
    subtitle: 'ЗАБОТА О ЗДОРОВЬЕ',
    title: 'Детали лечения',
    description: 'Информация о вашем плане лечения',
    medication: 'Медикаментозное лечение',
    status: 'Пример лечения',
    cardDescription: 'Следуйте рекомендациям медицинского специалиста во время лечения.',
    information: 'Информация о лечении',
    type: 'Тип лечения',
    medicationType: 'Медикаментозное',
    startDate: 'Дата начала',
    date: '20 ноября 2026',
    doctor: 'Врач',
    doctorName: 'Доктор Сара Уилсон',
    progress: 'Прогресс лечения',
    steps: 'этапов выполнено',
    checklist: 'Ежедневный список задач',
    tasks: [
      'Соблюдайте назначенный график лечения',
      'Записывайте прогресс лечения',
      'Следите за своим самочувствием',
      'Посещайте запланированные осмотры',
    ],
    reminders: 'Важные напоминания',
    reminderItems: [
      'Следуйте графику, назначенному врачом.',
      'Отслеживайте прогресс лечения.',
      'Свяжитесь с врачом при появлении неожиданных побочных эффектов.',
    ],
    enable: 'Включить напоминание',
    disable: 'Выключить напоминание',
    reminder: 'Напоминание',
    enabled: 'Настройка напоминания включена. Уведомления пока не запланированы.',
    disabled: 'Настройка напоминания выключена.',
    note: 'Это пример информации, а не реальное медицинское назначение. Следуйте рекомендациям врача.',
  },
  kk: {
    subtitle: 'ДЕНСАУЛЫҚҚА ҚАМҚОРЛЫҚ',
    title: 'Емдеу туралы мәлімет',
    description: 'Емдеу жоспарыңыз туралы ақпарат',
    medication: 'Дәрі-дәрмекпен емдеу',
    status: 'Үлгілік емдеу',
    cardDescription: 'Емдеу кезінде медицина маманының нұсқауларын орындаңыз.',
    information: 'Емдеу ақпараты',
    type: 'Емдеу түрі',
    medicationType: 'Дәрі-дәрмекпен емдеу',
    startDate: 'Басталу күні',
    date: '20 қараша, 2026',
    doctor: 'Дәрігер',
    doctorName: 'Доктор Сара Уилсон',
    progress: 'Емдеу барысы',
    steps: 'кезең орындалды',
    checklist: 'Күнделікті емдеу тапсырмалары',
    tasks: [
      'Дәрігер белгілеген емдеу кестесін сақтаңыз',
      'Емдеу барысын жазып отырыңыз',
      'Өзіңізді қалай сезінетініңізді бақылаңыз',
      'Жоспарланған тексерулерге барыңыз',
    ],
    reminders: 'Маңызды ескертулер',
    reminderItems: [
      'Дәрігер белгілеген кестені сақтаңыз.',
      'Емдеу барысын бақылап отырыңыз.',
      'Күтпеген жанама әсерлер байқалса, дәрігерге хабарласыңыз.',
    ],
    enable: 'Еске салуды қосу',
    disable: 'Еске салуды өшіру',
    reminder: 'Еске салу',
    enabled: 'Еске салу параметрі қосылды. Хабарландырулар әзірге жоспарланған жоқ.',
    disabled: 'Еске салу параметрі өшірілді.',
    note: 'Бұл тек үлгі ақпарат, нақты медициналық тағайындау емес. Дәрігер нұсқауларын орындаңыз.',
  },
};

const reminderIcons = [
  'time-outline',
  'document-text-outline',
  'alert-circle-outline',
] as const;

export default function TreatmentDetailsScreen() {
  const { language } = useLanguage();
  const t = translations[language] ?? translations.en;

  const [checked, setChecked] = usePersistentState<number[]>(
    'completedTreatmentTasks',
    [],
  );

  const [reminderEnabled, setReminderEnabled] =
    usePersistentState<boolean>('treatmentReminderEnabled', false);

  const progress = Math.round((checked.length / t.tasks.length) * 100);

  const toggleTask = (index: number) => {
    setChecked(prev =>
      prev.includes(index)
        ? prev.filter(item => item !== index)
        : [...prev, index],
    );
  };

  const toggleReminder = () => {
    const nextValue = !reminderEnabled;
    setReminderEnabled(nextValue);

    Alert.alert(
      t.reminder,
      nextValue ? t.enabled : t.disabled,
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.subtitle}>{t.subtitle}</Text>
        <Text style={styles.title}>{t.title}</Text>
        <Text style={styles.description}>{t.description}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.mainCard}>
          <View style={styles.iconBox}>
            <Ionicons name="medkit-outline" size={35} color="#269B78" />
          </View>

          <Text style={styles.cardTitle}>{t.medication}</Text>
          <Text style={styles.status}>{t.status}</Text>
          <Text style={styles.cardDescription}>
            {t.cardDescription}
          </Text>
        </View>

        <Text style={styles.heading}>{t.information}</Text>

        <View style={styles.infoCard}>
          <Text style={styles.label}>{t.type}</Text>
          <Text style={styles.value}>{t.medicationType}</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>{t.startDate}</Text>
          <Text style={styles.value}>{t.date}</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>{t.doctor}</Text>
          <Text style={styles.value}>{t.doctorName}</Text>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>{t.progress}</Text>
            <Text style={styles.progressPercent}>{progress}%</Text>
          </View>

          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progressFill,
                { width: `${progress}%` },
              ]}
            />
          </View>

          <Text style={styles.progressCaption}>
            {checked.length} / {t.tasks.length} {t.steps}
          </Text>
        </View>

        <Text style={styles.heading}>{t.checklist}</Text>

        {t.tasks.map((task, index) => {
          const done = checked.includes(index);

          return (
            <TouchableOpacity
              key={index}
              style={styles.task}
              onPress={() => toggleTask(index)}
              activeOpacity={0.7}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: done }}
            >
              <Ionicons
                name={done ? 'checkmark-circle' : 'ellipse-outline'}
                size={23}
                color="#269B78"
              />

              <Text
                style={[
                  styles.taskText,
                  done && styles.taskDone,
                ]}
              >
                {task}
              </Text>
            </TouchableOpacity>
          );
        })}

        <Text style={styles.heading}>{t.reminders}</Text>

        {t.reminderItems.map((item, index) => (
          <View style={styles.reminder} key={index}>
            <Ionicons
              name={reminderIcons[index]}
              size={23}
              color="#269B78"
            />
            <Text style={styles.reminderText}>{item}</Text>
          </View>
        ))}

        <TouchableOpacity
          style={styles.reminderButton}
          onPress={toggleReminder}
          activeOpacity={0.7}
          accessibilityRole="switch"
          accessibilityState={{ checked: reminderEnabled }}
        >
          <Ionicons
            name="notifications-outline"
            size={22}
            color="#269B78"
          />

          <Text style={styles.reminderButtonText}>
            {reminderEnabled ? t.disable : t.enable}
          </Text>

          <Ionicons
            name={reminderEnabled ? 'toggle' : 'toggle-outline'}
            size={30}
            color="#269B78"
          />
        </TouchableOpacity>

        <View style={styles.note}>
          <Ionicons
            name="information-circle-outline"
            size={21}
            color="#269B78"
          />
          <Text style={styles.noteText}>{t.note}</Text>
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
  subtitle: {
    color: '#D5F5E8',
    fontSize: 12,
    fontWeight: 'bold',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 12,
  },
  description: {
    color: '#E5F8EF',
    marginTop: 8,
    fontSize: 14,
  },
  content: {
    padding: 20,
  },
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
  status: {
    color: '#269B78',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 7,
  },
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
  label: {
    fontSize: 12,
    color: '#888',
  },
  value: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#263B35',
    marginTop: 6,
  },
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
  progressTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#263B35',
  },
  progressPercent: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#269B78',
  },
  progressBackground: {
    height: 9,
    backgroundColor: '#E5F5EF',
    borderRadius: 10,
    marginTop: 15,
    overflow: 'hidden',
  },
  progressFill: {
    height: 9,
    backgroundColor: '#269B78',
    borderRadius: 10,
  },
  progressCaption: {
    fontSize: 11,
    color: '#888',
    marginTop: 9,
  },
  task: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  taskText: {
    flex: 1,
    fontSize: 13,
    color: '#47665B',
  },
  taskDone: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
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
  reminderText: {
    flex: 1,
    fontSize: 13,
    color: '#47665B',
    lineHeight: 19,
  },
  reminderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E5F5EF',
    padding: 15,
    borderRadius: 14,
    marginTop: 8,
    gap: 10,
  },
  reminderButtonText: {
    flex: 1,
    color: '#269B78',
    fontWeight: 'bold',
    fontSize: 14,
  },
  note: {
    flexDirection: 'row',
    backgroundColor: '#E5F5EF',
    padding: 15,
    borderRadius: 14,
    marginTop: 18,
    gap: 10,
  },
  noteText: {
    flex: 1,
    color: '#47665B',
    fontSize: 12,
    lineHeight: 19,
  },
});
