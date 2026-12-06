import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useLanguage } from '../../context/LanguageContext';

export default function HospitalScreen() {
  const { t } = useLanguage();
  const navigation = useNavigation<any>();
  const [search, setSearch] = useState('');

  const hospitals = [
    {
      id: 'central',
      name: t('hospitalCentral'),
      address: t('hospitalCity'),
      type: t('hospitalMultidisciplinary'),
      services: t('hospitalGeneralServices'),
      icon: 'business-outline' as const,
    },
    {
      id: 'emergency',
      name: t('hospitalEmergency'),
      address: t('hospitalCity'),
      type: t('hospitalEmergencyType'),
      services: t('hospitalEmergencyServices'),
      icon: 'medkit-outline' as const,
    },
    {
      id: 'children',
      name: t('hospitalChildren'),
      address: t('hospitalCity'),
      type: t('hospitalChildrenType'),
      services: t('hospitalChildrenServices'),
      icon: 'heart-outline' as const,
    },
  ];

  const query = search.trim().toLowerCase();
  const filteredHospitals = hospitals.filter(item =>
    `${item.name} ${item.type} ${item.address}`
      .toLowerCase()
      .includes(query)
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('hospitals')}</Text>
        <Text style={styles.subtitle}>{t('nearbyHospitals')}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.searchCard}>
          <Ionicons name="search-outline" size={22} color="#2878C8" />
          <TextInput
            style={styles.searchInput}
            placeholder={t('hospitalSearch')}
            placeholderTextColor="#8A9DAD"
            value={search}
            onChangeText={setSearch}
            autoCapitalize="none"
            returnKeyType="search"
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={21} color="#8A9DAD" />
            </Pressable>
          )}
        </View>

        <Text style={styles.sectionTitle}>{t('nearbyHospitals')}</Text>

        {filteredHospitals.length > 0 ? (
          filteredHospitals.map(item => (
            <Pressable
              key={item.id}
              style={({ pressed }) => [
                styles.card,
                pressed && styles.cardPressed,
              ]}
              onPress={() =>
                navigation.navigate('HospitalDetails', {
                  hospital: item,
                })
              }
            >
              <View style={styles.cardTop}>
                <View style={styles.iconBox}>
                  <Ionicons name={item.icon} size={27} color="#2878C8" />
                </View>

                <View style={styles.info}>
                  <Text style={styles.hospitalName}>{item.name}</Text>
                  <Text style={styles.type}>{item.type}</Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={21}
                  color="#8A9DAD"
                />
              </View>

              <View style={styles.divider} />

              <View style={styles.addressRow}>
                <Ionicons
                  name="location-outline"
                  size={17}
                  color="#7B91A5"
                />
                <Text style={styles.address}>{item.address}</Text>
              </View>
            </Pressable>
          ))
        ) : (
          <View style={styles.emptyCard}>
            <Ionicons name="search-outline" size={32} color="#8A9DAD" />
            <Text style={styles.emptyText}>{t('hospitalNotFound')}</Text>
          </View>
        )}

        <View style={styles.noteCard}>
          <Ionicons
            name="information-circle-outline"
            size={22}
            color="#2878C8"
          />
          <Text style={styles.note}>{t('hospitalDemo')}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F7FC',
  },
  contentContainer: {
    paddingBottom: 25,
  },
  header: {
    backgroundColor: '#2878C8',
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
    color: '#DCEBFA',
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
    minHeight: 54,
  },
  searchInput: {
    flex: 1,
    color: '#263B50',
    fontSize: 14,
    marginLeft: 10,
    paddingVertical: 12,
  },
  sectionTitle: {
    color: '#263B50',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 16,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.04,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  cardPressed: {
    opacity: 0.75,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#E8F2FC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  hospitalName: {
    color: '#263B50',
    fontSize: 15,
    fontWeight: 'bold',
  },
  type: {
    color: '#8295A8',
    fontSize: 12,
    marginTop: 5,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEF2F6',
    marginVertical: 15,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  address: {
    color: '#536D84',
    fontSize: 12,
    marginLeft: 5,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 25,
    alignItems: 'center',
    gap: 10,
  },
  emptyText: {
    color: '#8295A8',
    fontSize: 14,
  },
  noteCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F2FC',
    padding: 15,
    borderRadius: 14,
    marginTop: 5,
    marginBottom: 25,
  },
  note: {
    flex: 1,
    color: '#536D84',
    fontSize: 12,
    marginLeft: 10,
    lineHeight: 18,
  },
});
