import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useLanguage } from '../../context/LanguageContext';

const translations = {
  en: {
    screenTitle: 'Care Tips & Water',
    waterTitle: 'Daily Water Intake',
    glasses: 'glasses',
    removeGlass: '-1 Glass',
    addGlass: '+1 Glass',
    tipsHeading: 'Dermatology Tips',
    tips: [
      {
        id: '1',
        title: 'Daily Sun Protection',
        detail:
          'Apply broad-spectrum SPF 50 every morning, even on cloudy days.',
      },
      {
        id: '2',
        title: 'Lukewarm Water Cleansing',
        detail:
          'Avoid hot water on your face to prevent skin dryness and irritation.',
      },
      {
        id: '3',
        title: 'Introduce Actives Slowly',
        detail:
          'Patch-test new skincare products and add one active ingredient at a time.',
      },
    ],
  },
  ru: {
    screenTitle: 'Уход и вода',
    waterTitle: 'Ежедневное потребление воды',
    glasses: 'стаканов',
    removeGlass: '-1 стакан',
    addGlass: '+1 стакан',
    tipsHeading: 'Советы дерматолога',
    tips: [
      {
        id: '1',
        title: 'Ежедневная защита от солнца',
        detail:
          'Наносите солнцезащитное средство SPF 50 каждое утро, даже в пасмурную погоду.',
      },
      {
        id: '2',
        title: 'Умывание тёплой водой',
        detail:
          'Избегайте горячей воды для умывания, чтобы предотвратить сухость и раздражение кожи.',
      },
      {
        id: '3',
        title: 'Постепенное введение активных компонентов',
        detail:
          'Проверяйте новые средства на небольшом участке кожи и вводите по одному активному компоненту.',
      },
    ],
  },
  kk: {
    screenTitle: 'Күтім және су',
    waterTitle: 'Күнделікті су ішу',
    glasses: 'стақан',
    removeGlass: '-1 стақан',
    addGlass: '+1 стақан',
    tipsHeading: 'Дерматолог кеңестері',
    tips: [
      {
        id: '1',
        title: 'Күннен күнделікті қорғану',
        detail:
          'Бұлтты күндері де күн сайын таңертең SPF 50 күннен қорғайтын құралды жағыңыз.',
      },
      {
        id: '2',
        title: 'Жылы сумен жуыну',
        detail:
          'Терінің құрғауы мен тітіркенуін болдырмау үшін бетіңізді ыстық сумен жумаңыз.',
      },
      {
        id: '3',
        title: 'Белсенді компоненттерді біртіндеп енгізу',
        detail:
          'Жаңа күтім құралын алдымен терінің кішкентай бөлігіне сынап, белсенді компоненттерді бір-бірден қосыңыз.',
      },
    ],
  },
};

export default function WellnessTipsScreen({ navigation }: any) {
  const { language } = useLanguage();
  const t = translations[language as keyof typeof translations] ?? translations.en;

  const [glasses, setGlasses] = useState<number>(5);
  const goalGlasses = 8;
  const progress = Math.min(glasses / goalGlasses, 1);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation?.goBack?.()}
            style={styles.backButton}
          >
            <Text style={styles.backBtn}>{'<'}</Text>
          </TouchableOpacity>

          <Text style={styles.title}>{t.screenTitle}</Text>
          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.waterCard}>
          <Text style={styles.waterTitle}>{t.waterTitle}</Text>

          <Text style={styles.waterCount}>
            {glasses} / {goalGlasses} {t.glasses}
          </Text>

          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progressFill,
                { width: `${progress * 100}%` },
              ]}
            />
          </View>

          <View style={styles.waterActions}>
            <TouchableOpacity
              style={styles.waterBtnSecondary}
              onPress={() => setGlasses((g) => Math.max(0, g - 1))}
              disabled={glasses === 0}
            >
              <Text style={styles.waterBtnSecondaryText}>
                {t.removeGlass}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.waterBtnPrimary}
              onPress={() => setGlasses((g) => Math.min(12, g + 1))}
              disabled={glasses === 12}
            >
              <Text style={styles.waterBtnPrimaryText}>
                {t.addGlass}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionHeading}>{t.tipsHeading}</Text>

        {t.tips.map((tip) => (
          <View key={tip.id} style={styles.tipCard}>
            <Text style={styles.tipTitle}>{tip.title}</Text>
            <Text style={styles.tipDetail}>{tip.detail}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 16,
    paddingBottom: 28,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  backButton: {
    minWidth: 28,
    paddingVertical: 4,
  },
  backBtn: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2260FF',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2260FF',
  },
  headerSpacer: {
    width: 28,
  },
  waterCard: {
    backgroundColor: '#EEF2FF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 18,
  },
  waterTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2260FF',
  },
  waterCount: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1F2937',
    marginVertical: 10,
  },
  progressBackground: {
    height: 8,
    backgroundColor: '#D7DFFF',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2260FF',
    borderRadius: 10,
  },
  waterActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  waterBtnSecondary: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 11,
    borderRadius: 16,
    alignItems: 'center',
  },
  waterBtnSecondaryText: {
    color: '#2260FF',
    fontWeight: '700',
    fontSize: 12.5,
  },
  waterBtnPrimary: {
    flex: 1,
    backgroundColor: '#2260FF',
    paddingVertical: 11,
    borderRadius: 16,
    alignItems: 'center',
  },
  waterBtnPrimaryText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12.5,
  },
  sectionHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 10,
  },
  tipCard: {
    backgroundColor: '#F6F8FF',
    borderRadius: 16,
    padding: 13,
    marginBottom: 10,
  },
  tipTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#2260FF',
    marginBottom: 4,
  },
  tipDetail: {
    fontSize: 12.5,
    color: '#374151',
    lineHeight: 18,
  },
});
