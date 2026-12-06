import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePersistentState } from '../../hooks/usePersistentState';
import { useLanguage } from '../../context/LanguageContext';

const translations = {
  en: {
    subtitle: 'HEALTH CARE',
    title: 'Vaccine Details',
    description: 'Your vaccination information',
    vaccine: 'COVID-19 Vaccine',
    status: 'Sample Record · Completed',
    cardDescription: 'Vaccination record and administration information.',
    information: 'Vaccination Information',
    vaccineName: 'Vaccine Name',
    dateAdministered: 'Date Administered',
    date: 'October 15, 2026',
    dose: 'Dose',
    doseValue: 'Second Dose',
    provider: 'Healthcare Provider',
    providerValue: 'City Medical Center',
    next: 'Next Vaccination',
    appointment: 'Next appointment date',
    placeholder: 'Enter date (DD.MM.YYYY)',
    helper: 'Enter the date provided by your healthcare professional.',
    invalidDate: 'Please enter a valid date in DD.MM.YYYY format.',
    certificate: 'Vaccination Certificate',
    saved: 'Saved',
    notAdded: 'Not added',
    certificateTitle: 'Certificate',
    savedMessage: 'Certificate marked as saved in your records.',
    removedMessage: 'Certificate marked as not saved.',
    important: 'Important Information',
    reminders: [
      'Keep your official vaccination certificate in a safe place.',
      'Contact your healthcare provider if you have questions.',
    ],
    note: "This is sample information for demonstration purposes only. Follow your healthcare provider's vaccination schedule.",
  },
  ru: {
    subtitle: 'ЗАБОТА О ЗДОРОВЬЕ',
    title: 'Детали вакцинации',
    description: 'Информация о вашей вакцинации',
    vaccine: 'Вакцина от COVID-19',
    status: 'Пример записи · Завершено',
    cardDescription: 'Запись о вакцинации и информация о её проведении.',
    information: 'Информация о вакцинации',
    vaccineName: 'Название вакцины',
    dateAdministered: 'Дата вакцинации',
    date: '15 октября 2026',
    dose: 'Доза',
    doseValue: 'Вторая доза',
    provider: 'Медицинское учреждение',
    providerValue: 'Городской медицинский центр',
    next: 'Следующая вакцинация',
    appointment: 'Дата следующего приёма',
    placeholder: 'Введите дату (ДД.ММ.ГГГГ)',
    helper: 'Введите дату, назначенную медицинским специалистом.',
    invalidDate: 'Введите корректную дату в формате ДД.ММ.ГГГГ.',
    certificate: 'Сертификат о вакцинации',
    saved: 'Сохранено',
    notAdded: 'Не добавлено',
    certificateTitle: 'Сертификат',
    savedMessage: 'Сертификат отмечен как сохранённый.',
    removedMessage: 'Сертификат отмечен как несохранённый.',
    important: 'Важная информация',
    reminders: [
      'Храните официальный сертификат о вакцинации в надёжном месте.',
      'Обратитесь к медицинскому специалисту, если у вас есть вопросы.',
    ],
    note: 'Это демонстрационная информация, а не официальная медицинская запись. Следуйте графику вакцинации, назначенному медицинским специалистом.',
  },
  kk: {
    subtitle: 'ДЕНСАУЛЫҚҚА ҚАМҚОРЛЫҚ',
    title: 'Вакцинация туралы мәлімет',
    description: 'Вакцинацияңыз туралы ақпарат',
    vaccine: 'COVID-19 вакцинасы',
    status: 'Үлгі жазба · Аяқталған',
    cardDescription: 'Вакцинация жазбасы және оны жүргізу туралы ақпарат.',
    information: 'Вакцинация ақпараты',
    vaccineName: 'Вакцина атауы',
    dateAdministered: 'Егілген күні',
    date: '15 қазан, 2026',
    dose: 'Доза',
    doseValue: 'Екінші доза',
    provider: 'Медициналық мекеме',
    providerValue: 'Қалалық медициналық орталық',
    next: 'Келесі вакцинация',
    appointment: 'Келесі қабылдау күні',
    placeholder: 'Күнді енгізіңіз (КК.АА.ЖЖЖЖ)',
    helper: 'Медицина маманы белгілеген күнді енгізіңіз.',
    invalidDate: 'Күнді дұрыс форматта енгізіңіз: КК.АА.ЖЖЖЖ.',
    certificate: 'Вакцинация сертификаты',
    saved: 'Сақталған',
    notAdded: 'Қосылмаған',
    certificateTitle: 'Сертификат',
    savedMessage: 'Сертификат сақталған деп белгіленді.',
    removedMessage: 'Сертификат сақталмаған деп белгіленді.',
    important: 'Маңызды ақпарат',
    reminders: [
      'Вакцинация туралы ресми сертификатты қауіпсіз жерде сақтаңыз.',
      'Сұрақтарыңыз болса, медицина маманына хабарласыңыз.',
    ],
    note: 'Бұл тек демонстрацияға арналған үлгі ақпарат, ресми медициналық жазба емес. Медицина маманы белгілеген вакцинация кестесін сақтаңыз.',
  },
};

export default function VaccinationDetailsScreen() {
  const { language } = useLanguage();
  const t = translations[language] ?? translations.en;

  const [nextDate, setNextDate] = usePersistentState<string>(
    'vaccinationNextDate',
    '',
  );

  const [certificateSaved, setCertificateSaved] =
    usePersistentState<boolean>('vaccinationCertificateSaved', false);

  const validateDate = (value: string) => {
    const match = value.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);

    if (!match) return false;

    const day = Number(match[1]);
    const month = Number(match[2]);
    const year = Number(match[3]);

    const date = new Date(year, month - 1, day);

    return (
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day &&
      year >= 1900
    );
  };

  const toggleCertificate = () => {
    const nextValue = !certificateSaved;
    setCertificateSaved(nextValue);

    Alert.alert(
      t.certificateTitle,
      nextValue ? t.savedMessage : t.removedMessage,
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
            <Ionicons
              name="shield-checkmark-outline"
              size={36}
              color="#269B78"
            />
          </View>

          <Text style={styles.cardTitle}>{t.vaccine}</Text>
          <Text style={styles.status}>{t.status}</Text>
          <Text style={styles.cardDescription}>
            {t.cardDescription}
          </Text>
        </View>

        <Text style={styles.heading}>{t.information}</Text>

        <View style={styles.infoCard}>
          <Text style={styles.label}>{t.vaccineName}</Text>
          <Text style={styles.value}>{t.vaccine}</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>{t.dateAdministered}</Text>
          <Text style={styles.value}>{t.date}</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>{t.dose}</Text>
          <Text style={styles.value}>{t.doseValue}</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>{t.provider}</Text>
          <Text style={styles.value}>{t.providerValue}</Text>
        </View>

        <Text style={styles.heading}>{t.next}</Text>

        <View style={styles.dateCard}>
          <Text style={styles.label}>{t.appointment}</Text>

          <TextInput
            style={styles.dateInput}
            value={nextDate}
            onChangeText={setNextDate}
            placeholder={t.placeholder}
            placeholderTextColor="#999"
            keyboardType="numbers-and-punctuation"
            maxLength={10}
          />

          <Text style={styles.helper}>{t.helper}</Text>

          {nextDate.length > 0 && (
            <View style={styles.dateStatus}>
              <Ionicons
                name={
                  validateDate(nextDate)
                    ? 'checkmark-circle'
                    : 'alert-circle-outline'
                }
                size={17}
                color={validateDate(nextDate) ? '#269B78' : '#D97706'}
              />
              <Text
                style={[
                  styles.dateStatusText,
                  !validateDate(nextDate) && styles.invalidText,
                ]}
              >
                {validateDate(nextDate) ? nextDate : t.invalidDate}
              </Text>
            </View>
          )}
        </View>

        <Text style={styles.heading}>{t.certificate}</Text>

        <TouchableOpacity
          style={styles.certificateCard}
          onPress={toggleCertificate}
          activeOpacity={0.7}
          accessibilityRole="button"
        >
          <Ionicons
            name="document-text-outline"
            size={28}
            color="#269B78"
          />

          <View style={styles.certificateInfo}>
            <Text style={styles.certificateTitle}>
              {t.certificate}
            </Text>
            <Text style={styles.certificateStatus}>
              {certificateSaved ? t.saved : t.notAdded}
            </Text>
          </View>

          <Ionicons
            name={
              certificateSaved
                ? 'checkmark-circle'
                : 'add-circle-outline'
            }
            size={24}
            color="#269B78"
          />
        </TouchableOpacity>

        <Text style={styles.heading}>{t.important}</Text>

        {t.reminders.map((item, index) => (
          <View style={styles.reminder} key={index}>
            <Ionicons
              name={
                index === 0
                  ? 'document-text-outline'
                  : 'person-outline'
              }
              size={23}
              color="#269B78"
            />
            <Text style={styles.reminderText}>{item}</Text>
          </View>
        ))}

        <View style={styles.note}>
          <Ionicons
            name="information-circle-outline"
            size={20}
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
  dateCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 15,
  },
  dateInput: {
    borderWidth: 1,
    borderColor: '#DCEBE4',
    borderRadius: 10,
    padding: 13,
    marginTop: 10,
    fontSize: 14,
    color: '#263B35',
  },
  helper: {
    fontSize: 11,
    color: '#888',
    marginTop: 8,
  },
  dateStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
  },
  dateStatusText: {
    fontSize: 12,
    color: '#269B78',
    flex: 1,
  },
  invalidText: {
    color: '#D97706',
  },
  certificateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    gap: 12,
    marginBottom: 15,
  },
  certificateInfo: {
    flex: 1,
  },
  certificateTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#263B35',
  },
  certificateStatus: {
    fontSize: 12,
    color: '#269B78',
    marginTop: 5,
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
  note: {
    flexDirection: 'row',
    backgroundColor: '#E5F5EF',
    padding: 15,
    borderRadius: 14,
    marginTop: 10,
    gap: 10,
  },
  noteText: {
    flex: 1,
    color: '#47665B',
    fontSize: 12,
    lineHeight: 19,
  },
});
