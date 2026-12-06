import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePersistentState } from '../../hooks/usePersistentState';
import { useLanguage } from '../../context/LanguageContext';

type WaterEntry = {
  id: number;
  amount: number;
  time: string;
};

type WaterData = {
  date: string;
  entries: WaterEntry[];
};

const translations = {
  en: {
    title: 'Water Tracker',
    subtitle: 'Daily hydration',
    description: 'Track your daily water intake',
    goal: 'Daily goal',
    completed: 'completed',
    remaining: 'Remaining',
    today: "Today's water intake",
    empty: 'No water intake recorded yet',
    add: 'Add water',
    tipTitle: 'Daily tip',
    tip: 'Drink water regularly throughout the day instead of drinking a lot at once.',
    ml: 'ml',
    reset: 'Start your daily tracking by adding water',
  },
  ru: {
    title: 'Трекер воды',
    subtitle: 'Ежедневное потребление воды',
    description: 'Следите за количеством выпитой воды',
    goal: 'Дневная цель',
    completed: 'выполнено',
    remaining: 'Осталось',
    today: 'Выпито сегодня',
    empty: 'Пока нет записей о выпитой воде',
    add: 'Добавить воду',
    tipTitle: 'Совет на день',
    tip: 'Пейте воду регулярно в течение дня небольшими порциями.',
    ml: 'мл',
    reset: 'Добавьте воду, чтобы начать ежедневный учёт',
  },
  kk: {
    title: 'Су ішу бақылауы',
    subtitle: 'Күнделікті су тұтыну',
    description: 'Күні бойы ішкен су мөлшерін бақылаңыз',
    goal: 'Күндік мақсат',
    completed: 'орындалды',
    remaining: 'Қалғаны',
    today: 'Бүгін ішілген су',
    empty: 'Әзірге су ішу жазбалары жоқ',
    add: 'Су қосу',
    tipTitle: 'Күнделікті кеңес',
    tip: 'Суды бірден көп ішпей, күні бойы аз-аздан ішіп отырыңыз.',
    ml: 'мл',
    reset: 'Күнделікті есепті бастау үшін су мөлшерін қосыңыз',
  },
};

const DAILY_GOAL = 2000;

const getToday = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getCurrentTime = () =>
  new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

export default function WaterTrackerScreen() {
  const { language } = useLanguage();
  const t = translations[language as keyof typeof translations] || translations.en;

  const today = getToday();

  const [waterData, setWaterData] = usePersistentState<WaterData>(
    'waterTrackerData',
    {
      date: today,
      entries: [],
    }
  );

  const entries = waterData.date === today ? waterData.entries : [];
  const totalWater = entries.reduce((sum, entry) => sum + entry.amount, 0);
  const progress = Math.min(totalWater / DAILY_GOAL, 1);
  const percentage = Math.round(progress * 100);
  const remaining = Math.max(DAILY_GOAL - totalWater, 0);

  const addWater = (amount: number) => {
    const newEntry: WaterEntry = {
      id: Date.now(),
      amount,
      time: getCurrentTime(),
    };

    setWaterData(previous => ({
      date: today,
      entries: [
        ...(previous.date === today ? previous.entries : []),
        newEntry,
      ],
    }));
  };

  const waterOptions = [150, 250, 500];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.header}>
        <Text style={styles.title}>{t.title}</Text>
        <Text style={styles.subtitle}>{t.subtitle}</Text>
        <Text style={styles.description}>{t.description}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.mainCard}>
          <View style={styles.waterIcon}>
            <Ionicons name="water" size={35} color="#269B78" />
          </View>

          <Text style={styles.amount}>
            {(totalWater / 1000).toFixed(2)} л
          </Text>

          <Text style={styles.goal}>
            {t.goal}: 2.0 л
          </Text>

          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progress,
                { width: `${percentage}%` },
              ]}
            />
          </View>

          <View style={styles.progressInfo}>
            <Text style={styles.percent}>
              {percentage}% {t.completed}
            </Text>
            <Text style={styles.remaining}>
              {t.remaining}: {remaining} {t.ml}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>{t.add}</Text>

        <View style={styles.addOptions}>
          {waterOptions.map(amount => (
            <TouchableOpacity
              key={amount}
              style={styles.addOption}
              onPress={() => addWater(amount)}
              activeOpacity={0.75}
            >
              <Ionicons name="add-circle-outline" size={23} color="#269B78" />
              <Text style={styles.optionAmount}>{amount} {t.ml}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.headingRow}>
          <Text style={styles.sectionTitle}>{t.today}</Text>
          <Text style={styles.totalLabel}>
            {totalWater} {t.ml}
          </Text>
        </View>

        {entries.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="water-outline" size={35} color="#A3BDB1" />
            <Text style={styles.emptyText}>{t.empty}</Text>
            <Text style={styles.emptyHint}>{t.reset}</Text>
          </View>
        ) : (
          [...entries].reverse().map(entry => (
            <View style={styles.card} key={entry.id}>
              <View style={styles.entryIcon}>
                <Ionicons
                  name="water-outline"
                  size={24}
                  color="#269B78"
                />
              </View>

              <View style={styles.info}>
                <Text style={styles.cardTitle}>
                  {t.add}
                </Text>
                <Text style={styles.cardText}>{entry.time}</Text>
              </View>

              <Text style={styles.amountSmall}>
                +{entry.amount} {t.ml}
              </Text>
            </View>
          ))
        )}

        <View style={styles.tipCard}>
          <Ionicons name="bulb-outline" size={24} color="#269B78" />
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
    marginBottom: 25,
  },
  waterIcon: {
    width: 65,
    height: 65,
    borderRadius: 22,
    backgroundColor: '#E5F5EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  amount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#263B35',
    marginTop: 12,
  },
  goal: {
    color: '#789087',
    fontSize: 14,
    marginTop: 5,
  },
  progressBackground: {
    width: '100%',
    height: 10,
    backgroundColor: '#E5F5EF',
    borderRadius: 10,
    marginTop: 22,
    overflow: 'hidden',
  },
  progress: {
    height: 10,
    backgroundColor: '#269B78',
    borderRadius: 10,
  },
  progressInfo: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    flexWrap: 'wrap',
    gap: 5,
  },
  percent: {
    color: '#269B78',
    fontWeight: 'bold',
    fontSize: 12,
  },
  remaining: {
    color: '#789087',
    fontSize: 12,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#263B35',
    marginBottom: 15,
  },
  addOptions: {
    flexDirection: 'row',
    gap: 9,
    marginBottom: 25,
  },
  addOption: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#DCEBE4',
  },
  optionAmount: {
    color: '#269B78',
    fontWeight: 'bold',
    fontSize: 13,
  },
  headingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    color: '#269B78',
    fontWeight: 'bold',
    fontSize: 13,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  entryIcon: {
    width: 45,
    height: 45,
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
    fontSize: 15,
    fontWeight: 'bold',
    color: '#263B35',
  },
  cardText: {
    fontSize: 13,
    color: '#789087',
    marginTop: 4,
  },
  amountSmall: {
    color: '#269B78',
    fontWeight: 'bold',
    fontSize: 14,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
    marginBottom: 15,
  },
  emptyText: {
    color: '#47665B',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 10,
    textAlign: 'center',
  },
  emptyHint: {
    color: '#789087',
    fontSize: 12,
    marginTop: 6,
    textAlign: 'center',
  },
  tipCard: {
    backgroundColor: '#E5F5EF',
    borderRadius: 15,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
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
