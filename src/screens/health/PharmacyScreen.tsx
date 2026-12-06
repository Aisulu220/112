import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';

export default function PharmacyScreen() {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');

  const pharmacies = [
    {
      id: '1',
      name: 'pharmacyCentral',
      hours: '08:00 – 22:00',
    },
    {
      id: '2',
      name: 'pharmacyHealth',
      hours: '09:00 – 23:00',
    },
    {
      id: '3',
      name: 'pharmacyPlus',
      hours: '24h',
    },
  ];

  const filteredPharmacies = pharmacies.filter((item) =>
    t(item.name as any).toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <ScrollView
      style={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('pharmacyTitle')}</Text>
        <Text style={styles.subtitle}>{t('pharmacySubtitle')}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.searchCard}>
          <Ionicons name="search-outline" size={22} color="#269B78" />
          <TextInput
            style={styles.searchInput}
            placeholder={t('pharmacySearch')}
            placeholderTextColor="#8A9D95"
            value={search}
            onChangeText={setSearch}
            accessibilityLabel={t('pharmacySearch')}
          />
          {search.length > 0 && (
            <Ionicons
              name="close-circle"
              size={20}
              color="#8A9D95"
              onPress={() => setSearch('')}
            />
          )}
        </View>

        <Text style={styles.sectionTitle}>
          {t('pharmacyListTitle')}
        </Text>

        {filteredPharmacies.length > 0 ? (
          filteredPharmacies.map((item) => (
            <View style={styles.card} key={item.id}>
              <View style={styles.cardTop}>
                <View style={styles.iconBox}>
                  <Ionicons
                    name="medkit-outline"
                    size={27}
                    color="#269B78"
                  />
                </View>

                <View style={styles.info}>
                  <Text style={styles.pharmacyName}>
                    {t(item.name as any)}
                  </Text>
                  <Text style={styles.address}>
                    {t('pharmacyAddress')}
                  </Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.detail}>
                <Ionicons
                  name="time-outline"
                  size={16}
                  color="#269B78"
                />
                <Text style={styles.detailLabel}>
                  {t('pharmacyHours')}:
                </Text>
                <Text style={styles.detailText}>
                  {item.hours === '24h'
                    ? t('pharmacyAllDay')
                    : item.hours}
                </Text>
              </View>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>
            {t('pharmacyNoResults')}
          </Text>
        )}

        <View style={styles.noteCard}>
          <Ionicons
            name="information-circle-outline"
            size={22}
            color="#269B78"
          />
          <Text style={styles.note}>
            {t('pharmacySampleNotice')}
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
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#D5F5E8',
    fontSize: 14,
    marginTop: 8,
  },
  content: {
    padding: 20,
  },
  searchCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  searchInput: {
    flex: 1,
    color: '#263B35',
    fontSize: 14,
    marginLeft: 10,
    paddingVertical: 15,
  },
  sectionTitle: {
    color: '#263B35',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 16,
    marginBottom: 15,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#E5F5EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  pharmacyName: {
    color: '#263B35',
    fontSize: 16,
    fontWeight: 'bold',
  },
  address: {
    color: '#8A9D95',
    fontSize: 12,
    marginTop: 5,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEF2F0',
    marginVertical: 15,
  },
  detail: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  detailLabel: {
    color: '#47665B',
    fontSize: 12,
    marginLeft: 6,
  },
  detailText: {
    color: '#47665B',
    fontSize: 12,
    marginLeft: 5,
    fontWeight: '600',
  },
  emptyText: {
    color: '#8A9D95',
    textAlign: 'center',
    padding: 24,
  },
  noteCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E5F5EF',
    padding: 15,
    borderRadius: 14,
    marginTop: 5,
    marginBottom: 25,
  },
  note: {
    flex: 1,
    color: '#47665B',
    fontSize: 12,
    marginLeft: 10,
    lineHeight: 18,
  },
});
