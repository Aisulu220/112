import React, { useState } from 'react';
import {
  SafeAreaView,
  FlatList,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useLanguage } from '../../context/LanguageContext';

interface ClinicBranch {
  id: string;
  name: string;
  address: string;
  hoursKey: 'clinicMonSat' | 'clinicMonSun' | 'clinicMonFri';
}

const CLINICS: ClinicBranch[] = [
  {
    id: '1',
    name: 'DermaCare Medical Center — Central',
    address: 'Dostyk Ave 120, Almaty',
    hoursKey: 'clinicMonSat',
  },
  {
    id: '2',
    name: 'DermaCare Skin & Laser Clinic',
    address: 'Abay Ave 52, Almaty',
    hoursKey: 'clinicMonSun',
  },
  {
    id: '3',
    name: 'DermaCare Outpatient Branch',
    address: 'Zharokov St 190, Almaty',
    hoursKey: 'clinicMonFri',
  },
];

export default function ClinicLocationsScreen({ navigation }: any) {
  const { t } = useLanguage();
  const [selectedClinicId, setSelectedClinicId] = useState('1');

  const selectedClinic = CLINICS.find(
    (clinic) => clinic.id === selectedClinicId,
  );

  const handleBooking = () => {
    if (!selectedClinic) return;

    navigation?.navigate?.('Schedule', {
      clinicName: selectedClinic.name,
      clinicAddress: selectedClinic.address,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation?.goBack?.()}
          accessibilityRole="button"
        >
          <Text style={styles.backBtn}>{'<'}</Text>
        </TouchableOpacity>

        <Text style={styles.title}>{t('clinicLocationsTitle')}</Text>
        <View style={styles.headerSpace} />
      </View>

      <View style={styles.notice}>
        <Text style={styles.noticeText}>{t('clinicSampleNotice')}</Text>
      </View>

      <FlatList
        data={CLINICS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const isSelected = item.id === selectedClinicId;

          return (
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setSelectedClinicId(item.id)}
              style={[styles.card, isSelected && styles.cardSelected]}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
            >
              <View style={styles.topRow}>
                <Text style={styles.clinicName}>{item.name}</Text>

                {isSelected ? (
                  <View style={styles.selectedBadge}>
                    <Text style={styles.selectedText}>
                      {t('clinicSelected')}
                    </Text>
                  </View>
                ) : (
                  <View style={styles.sampleBadge}>
                    <Text style={styles.sampleText}>
                      {t('clinicSampleLabel')}
                    </Text>
                  </View>
                )}
              </View>

              <Text style={styles.label}>{t('clinicAddressLabel')}</Text>
              <Text style={styles.addressText}>{item.address}</Text>

              <Text style={styles.label}>{t('clinicHoursLabel')}</Text>
              <Text style={styles.hoursText}>{t(item.hoursKey)}</Text>
            </TouchableOpacity>
          );
        }}
      />

      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.bookBtn,
            !selectedClinic && styles.bookBtnDisabled,
          ]}
          onPress={handleBooking}
          disabled={!selectedClinic}
          activeOpacity={0.85}
          accessibilityRole="button"
        >
          <Text style={styles.bookBtnText}>{t('clinicBook')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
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
  headerSpace: {
    width: 20,
  },
  notice: {
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#FFF7E6',
  },
  noticeText: {
    fontSize: 12,
    lineHeight: 18,
    color: '#805B16',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 12,
  },
  card: {
    backgroundColor: '#EEF2FF',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  cardSelected: {
    borderColor: '#2260FF',
    backgroundColor: '#E4ECFF',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  clinicName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
  },
  selectedBadge: {
    backgroundColor: '#CAD6FF',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 10,
  },
  selectedText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#2260FF',
  },
  sampleBadge: {
    backgroundColor: '#E5E7EB',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 10,
  },
  sampleText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#4B5563',
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6B7280',
    marginTop: 10,
  },
  addressText: {
    fontSize: 12.5,
    color: '#374151',
    marginTop: 3,
  },
  hoursText: {
    fontSize: 12,
    color: '#374151',
    marginTop: 3,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  bookBtn: {
    backgroundColor: '#2260FF',
    paddingVertical: 13,
    borderRadius: 16,
    alignItems: 'center',
  },
  bookBtnDisabled: {
    opacity: 0.5,
  },
  bookBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
