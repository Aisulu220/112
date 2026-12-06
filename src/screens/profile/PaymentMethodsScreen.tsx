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

interface PaymentOption {
  id: string;
  label: string;
  subtitle: string;
  badge: string;
}

const PAYMENT_OPTIONS: PaymentOption[] = [
  {
    id: 'card',
    label: 'Credit / Debit Card',
    subtitle: '•••• 4829 · Visa / Mastercard',
    badge: 'CARD',
  },
  {
    id: 'wallet',
    label: 'Digital Wallet',
    subtitle: 'Instant mobile payment',
    badge: 'PAY',
  },
  {
    id: 'insurance',
    label: 'Medical Insurance',
    subtitle: 'Covered by active policy',
    badge: 'INS',
  },
  {
    id: 'clinic',
    label: 'Pay at Clinic',
    subtitle: 'Settle at reception desk',
    badge: 'CASH',
  },
];

const translations = {
  en: {
    title: 'Payment Method',
    fee: 'Consultation Fee',
    doctor: 'Dr. Olivia Turner, M.D. · Dermato-Endocrinology',
    select: 'Select Payment Option',
    card: 'Credit / Debit Card',
    cardSub: '•••• 4829 · Visa / Mastercard',
    wallet: 'Digital Wallet',
    walletSub: 'Instant mobile payment',
    insurance: 'Medical Insurance',
    insuranceSub: 'Covered by active policy',
    clinic: 'Pay at Clinic',
    clinicSub: 'Settle at reception desk',
    confirmed: 'Payment method selected.',
    demo: 'No actual payment has been processed in this demo.',
    confirm: 'Confirm Selection',
    confirmedButton: 'Selection Confirmed',
  },
  ru: {
    title: 'Способ оплаты',
    fee: 'Стоимость консультации',
    doctor: 'Доктор Оливия Тернер · Дермато-эндокринология',
    select: 'Выберите способ оплаты',
    card: 'Кредитная / дебетовая карта',
    cardSub: '•••• 4829 · Visa / Mastercard',
    wallet: 'Цифровой кошелёк',
    walletSub: 'Мгновенная мобильная оплата',
    insurance: 'Медицинская страховка',
    insuranceSub: 'Покрывается действующим полисом',
    clinic: 'Оплата в клинике',
    clinicSub: 'Оплата на стойке регистрации',
    confirmed: 'Способ оплаты выбран.',
    demo: 'В этой демонстрационной версии реальная оплата не производится.',
    confirm: 'Подтвердить выбор',
    confirmedButton: 'Выбор подтверждён',
  },
  kk: {
    title: 'Төлем әдісі',
    fee: 'Кеңес беру құны',
    doctor: 'Доктор Оливия Тернер · Дермато-эндокринология',
    select: 'Төлем әдісін таңдаңыз',
    card: 'Кредиттік / дебеттік карта',
    cardSub: '•••• 4829 · Visa / Mastercard',
    wallet: 'Цифрлық әмиян',
    walletSub: 'Жедел мобильді төлем',
    insurance: 'Медициналық сақтандыру',
    insuranceSub: 'Қолданыстағы сақтандырумен қамтылған',
    clinic: 'Клиникада төлеу',
    clinicSub: 'Тіркеу бөлімінде төлеу',
    confirmed: 'Төлем әдісі таңдалды.',
    demo: 'Бұл демонстрациялық нұсқада нақты төлем жасалмайды.',
    confirm: 'Таңдауды растау',
    confirmedButton: 'Таңдау расталды',
  },
};

export default function PaymentMethodsScreen({ navigation }: any) {
  const { language } = useLanguage();
  const t = translations[language];

  const [selectedId, setSelectedId] = useState<string>('card');
  const [confirmed, setConfirmed] = useState<boolean>(false);

  const translatedOptions = PAYMENT_OPTIONS.map((option) => {
    const labels = {
      card: [t.card, t.cardSub],
      wallet: [t.wallet, t.walletSub],
      insurance: [t.insurance, t.insuranceSub],
      clinic: [t.clinic, t.clinicSub],
    } as const;

    const label = labels[option.id as keyof typeof labels];

    return {
      ...option,
      label: label[0],
      subtitle: label[1],
    };
  });

  const handleConfirm = () => {
    setConfirmed(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation?.goBack?.()}>
            <Text style={styles.backBtn}>{'<'}</Text>
          </TouchableOpacity>

          <Text style={styles.title}>{t.title}</Text>

          <View style={{ width: 20 }} />
        </View>

        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>{t.fee}</Text>
          <Text style={styles.totalAmount}>15,000 KZT</Text>
          <Text style={styles.totalSub}>{t.doctor}</Text>
        </View>

        <Text style={styles.sectionHeading}>{t.select}</Text>

        {translatedOptions.map((opt) => {
          const active = opt.id === selectedId;

          return (
            <TouchableOpacity
              key={opt.id}
              activeOpacity={0.85}
              style={[
                styles.optionCard,
                active && styles.optionCardActive,
              ]}
              onPress={() => {
                setSelectedId(opt.id);
                setConfirmed(false);
              }}
            >
              <View style={styles.leftBadge}>
                <Text style={styles.leftBadgeText}>{opt.badge}</Text>
              </View>

              <View style={styles.optionInfo}>
                <Text style={styles.optionTitle}>{opt.label}</Text>
                <Text style={styles.optionSub}>{opt.subtitle}</Text>
              </View>

              <View
                style={[
                  styles.radioOuter,
                  active && styles.radioOuterActive,
                ]}
              >
                {active && <View style={styles.radioInner} />}
              </View>
            </TouchableOpacity>
          );
        })}

        {confirmed && (
          <View style={styles.statusBanner}>
            <Text style={styles.statusBannerText}>
              {t.confirmed}
            </Text>
            <Text style={styles.demoText}>
              {t.demo}
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={handleConfirm}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryBtnText}>
            {confirmed ? t.confirmedButton : t.confirm}
          </Text>
        </TouchableOpacity>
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
  totalCard: {
    backgroundColor: '#2260FF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 18,
  },
  totalLabel: {
    color: '#DCE6FF',
    fontSize: 12,
    fontWeight: '600',
  },
  totalAmount: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginVertical: 4,
  },
  totalSub: {
    color: '#E8EEFF',
    fontSize: 12,
  },
  sectionHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 10,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 10,
    gap: 12,
  },
  optionCardActive: {
    backgroundColor: '#E1EAFF',
    borderWidth: 1,
    borderColor: '#2260FF',
  },
  leftBadge: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#CAD6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftBadgeText: {
    color: '#2260FF',
    fontSize: 11,
    fontWeight: '800',
  },
  optionInfo: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1F2937',
  },
  optionSub: {
    fontSize: 11.5,
    color: '#4B5563',
    marginTop: 2,
  },
  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#2260FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: {
    borderColor: '#2260FF',
  },
  radioInner: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: '#2260FF',
  },
  statusBanner: {
    backgroundColor: '#CAD6FF',
    borderRadius: 14,
    padding: 12,
    marginTop: 6,
  },
  statusBannerText: {
    color: '#2260FF',
    fontSize: 12.5,
    fontWeight: '700',
    textAlign: 'center',
  },
  demoText: {
    color: '#365080',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 6,
  },
  primaryBtn: {
    marginTop: 18,
    backgroundColor: '#2260FF',
    paddingVertical: 13,
    borderRadius: 24,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
