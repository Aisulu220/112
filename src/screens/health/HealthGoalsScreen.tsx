import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';

const GOALS = [
  {
    id: 'water',
    titleKey: 'healthGoalsWater',
    value: '1.2 / 2.0',
    unitKey: 'healthGoalsLiters',
    progress: '60%',
    icon: 'water-outline' as const,
  },
  {
    id: 'steps',
    titleKey: 'healthGoalsSteps',
    value: '6 000 / 10 000',
    unitKey: 'healthGoalsStepsUnit',
    progress: '60%',
    icon: 'walk-outline' as const,
  },
  {
    id: 'sleep',
    titleKey: 'healthGoalsSleep',
    value: '6 / 8',
    unitKey: 'healthGoalsHours',
    progress: '75%',
    icon: 'moon-outline' as const,
  },
  {
    id: 'activity',
    titleKey: 'healthGoalsActivity',
    value: '20 / 30',
    unitKey: 'healthGoalsMinutes',
    progress: '67%',
    icon: 'fitness-outline' as const,
  },
] as const;

export default function HealthGoalsScreen() {
  const { t } = useLanguage();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('healthGoalsTitle')}</Text>
        <Text style={styles.subtitle}>{t('healthGoalsSubtitle')}</Text>
        <Text style={styles.description}>
          {t('healthGoalsDescription')}
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.mainCard}>
          <Ionicons name="trophy-outline" size={42} color="#269B78" />
          <Text style={styles.mainTitle}>
            {t('healthGoalsMyGoals')}
          </Text>
          <Text style={styles.mainText}>
            {t('healthGoalsMainText')}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          {t('healthGoalsDaily')}
        </Text>

        {GOALS.map((goal) => (
          <View style={styles.card} key={goal.id}>
            <Ionicons name={goal.icon} size={28} color="#269B78" />
            <View style={styles.info}>
              <Text style={styles.cardTitle}>
                {t(goal.titleKey)}
              </Text>
              <Text style={styles.cardText}>
                {goal.value} {t(goal.unitKey)}
              </Text>
              <View style={styles.progressBackground}>
                <View
                  style={[
                    styles.progress,
                    { width: goal.progress },
                  ]}
                />
              </View>
            </View>
          </View>
        ))}

        <View style={styles.tipCard}>
          <Ionicons name="star-outline" size={24} color="#269B78" />
          <Text style={styles.tip}>
            {t('healthGoalsTip')}
          </Text>
        </View>

        <View style={styles.noticeCard}>
          <Ionicons
            name="information-circle-outline"
            size={21}
            color="#269B78"
          />
          <Text style={styles.noticeText}>
            {t('healthGoalsSampleNotice')}
          </Text>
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
  mainTitle: {
    color: '#263B35',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 12,
  },
  mainText: {
    color: '#789087',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 21,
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
    alignItems: 'center',
    marginBottom: 12,
  },
  info: {
    flex: 1,
    marginLeft: 14,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#263B35',
  },
  cardText: {
    fontSize: 13,
    color: '#789087',
    marginTop: 5,
  },
  progressBackground: {
    height: 7,
    backgroundColor: '#E5F5EF',
    borderRadius: 10,
    marginTop: 10,
    overflow: 'hidden',
  },
  progress: {
    height: 7,
    backgroundColor: '#269B78',
    borderRadius: 10,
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
    fontSize: 14,
    marginLeft: 12,
  },
  noticeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 20,
  },
  noticeText: {
    flex: 1,
    color: '#47665B',
    fontSize: 12,
    lineHeight: 18,
    marginLeft: 10,
  },
});
