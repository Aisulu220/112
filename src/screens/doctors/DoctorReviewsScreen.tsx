import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';

const reviews = [
  {
    name: 'Айдана С.',
    rating: 5,
    text: {
      kk: 'Дәрігер өте жақсы қабылдады. Барлығын түсінікті түсіндірді.',
      ru: 'Врач отлично провёл приём. Всё понятно объяснил.',
      en: 'The doctor was very attentive and explained everything clearly.',
    },
  },
  {
    name: 'Мадина К.',
    rating: 5,
    text: {
      kk: 'Қызмет көрсету сапасы ұнады. Рақмет!',
      ru: 'Мне понравилось качество обслуживания. Спасибо!',
      en: 'I liked the quality of service. Thank you!',
    },
  },
  {
    name: 'Нұрлан А.',
    rating: 4,
    text: {
      kk: 'Қабылдау жақсы өтті. Дәрігер мұқият қарады.',
      ru: 'Приём прошёл хорошо. Врач был внимателен.',
      en: 'The appointment went well. The doctor was attentive.',
    },
  },
];

export default function DoctorReviewsScreen() {
  const { language } = useLanguage();

  const lang = language === 'kk' || language === 'ru' ? language : 'en';

  const translations = {
    kk: {
      title: 'Дәрігерлер пікірлері',
      subtitle: 'Пациенттердің бағалары мен пікірлері',
      description: 'Дәрігерлер туралы пікірлер',
      average: 'Орташа баға',
      section: 'Пациенттердің пікірлері',
      sample: 'Пікірлер мен бағалар әзірге үлгі ретінде берілген.',
    },
    ru: {
      title: 'Отзывы о врачах',
      subtitle: 'Оценки и отзывы пациентов',
      description: 'Мнения о работе врачей',
      average: 'Средняя оценка',
      section: 'Отзывы пациентов',
      sample: 'Отзывы и оценки пока представлены в демонстрационных целях.',
    },
    en: {
      title: 'Doctor Reviews',
      subtitle: 'Patient ratings and feedback',
      description: 'What patients say about doctors',
      average: 'Average rating',
      section: 'Patient Reviews',
      sample: 'Reviews and ratings are currently provided as sample content.',
    },
  };

  const text = translations[lang];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{text.title}</Text>
        <Text style={styles.subtitle}>{text.subtitle}</Text>
        <Text style={styles.description}>{text.description}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.mainCard}>
          <Ionicons name="star" size={42} color="#F2B544" />
          <Text style={styles.rating}>4.9 / 5.0</Text>
          <Text style={styles.mainText}>{text.average}</Text>
        </View>

        <Text style={styles.sectionTitle}>{text.section}</Text>

        {reviews.map((review) => (
          <View key={review.name} style={styles.card}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={25} color="#269B78" />
            </View>

            <View style={styles.info}>
              <Text style={styles.cardTitle}>{review.name}</Text>

              <View style={styles.stars}>
                {Array.from({ length: 5 }).map((_, index) => (
                  <Ionicons
                    key={index}
                    name={index < review.rating ? 'star' : 'star-outline'}
                    size={14}
                    color="#F2B544"
                  />
                ))}
              </View>

              <Text style={styles.review}>{review.text[lang]}</Text>
            </View>
          </View>
        ))}

        <View style={styles.tipCard}>
          <Ionicons
            name="information-circle-outline"
            size={24}
            color="#269B78"
          />
          <Text style={styles.tip}>{text.sample}</Text>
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
    marginBottom: 25,
  },
  rating: {
    fontSize: 35,
    fontWeight: 'bold',
    color: '#263B35',
    marginTop: 10,
  },
  mainText: {
    color: '#789087',
    fontSize: 14,
    marginTop: 5,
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
    padding: 16,
    flexDirection: 'row',
    marginBottom: 12,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#E5F5EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#263B35',
  },
  stars: {
    flexDirection: 'row',
    marginTop: 5,
  },
  review: {
    color: '#789087',
    fontSize: 13,
    marginTop: 8,
    lineHeight: 19,
  },
  tipCard: {
    backgroundColor: '#E5F5EF',
    borderRadius: 15,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  tip: {
    flex: 1,
    color: '#47665B',
    fontSize: 13,
    marginLeft: 12,
  },
});
