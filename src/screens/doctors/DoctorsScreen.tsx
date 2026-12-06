import React, { useState } from 'react';
import { usePersistentState } from '../../hooks/usePersistentState';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';
import DoctorHeader from '../../components/doctors/DoctorHeader';
import DoctorFilter from '../../components/doctors/DoctorFilter';
import DoctorCard from '../../components/doctors/DoctorCard';
import BottomNavigation from '../../components/navigation/BottomNavigation';

import { doctors } from '../../data/doctors';
import { doctorStyles as styles } from '../../styles/doctorStyles';

export default function DoctorsScreen({ navigation }: any) {
  const { t, language } = useLanguage();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState('A–Z');
  const [favorites, setFavorites] = usePersistentState<number[]>('favoriteDoctors', []);

  const title =
    language === 'kk' ? 'Дәрігерлер' :
    language === 'ru' ? 'Врачи' :
    'Doctors';

  const filtered = doctors
    .filter((doctor) =>
      (doctor.name + ' ' + doctor.specialty)
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .filter((doctor) => {
      if (selected === '♥') return favorites.includes(doctor.id);
      if (selected === '♀') return [1, 3].includes(doctor.id);
      if (selected === '♂') return [2, 4].includes(doctor.id);
      return true;
    })
    .sort((a, b) => {
      if (selected === 'A–Z') return a.name.localeCompare(b.name);
      if (selected === '⭐') return Number(b.rating) - Number(a.rating);
      return 0;
    });

  const toggleFavorite = (id: number) => {
    setFavorites((old) =>
      old.includes(id) ? old.filter((item) => item !== id) : [...old, id]
    );
  };

  return (
    <View style={styles.container}>
      <DoctorHeader
        title={title}
        onBack={() => navigation?.goBack?.()}
      />

      <View style={{ paddingHorizontal: 17 }}>
        <View style={{
          backgroundColor: '#DCE3FF',
          borderRadius: 20,
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 12,
        }}>
          <Ionicons name="search-outline" size={19} color="#365FF5" />
          <TextInput
            placeholder={t('searchDoctors')}
            value={search}
            onChangeText={setSearch}
            style={{ flex: 1, height: 42, marginLeft: 8 }}
          />
        </View>
      </View>

      <DoctorFilter selected={selected} onSelect={setSelected} />

      <ScrollView contentContainerStyle={styles.content}>
        {filtered.map((doctor) => (
          <TouchableOpacity
            key={doctor.id}
            activeOpacity={0.9}
            onPress={() => navigation?.navigate?.('DoctorInfo', { doctor })}
          >
            <DoctorCard
              doctor={doctor}
              isFavorite={favorites.includes(doctor.id)}
              onFavorite={() => toggleFavorite(doctor.id)}
              onInfo={() => navigation?.navigate?.('DoctorInfo', { doctor })}
            />
          </TouchableOpacity>
        ))}

        {filtered.length === 0 && (
          <Text style={styles.empty}>{t('noDoctorsFound')}</Text>
        )}
      </ScrollView>

      <BottomNavigation
        activeTab="Home"
        onChange={(tab) => navigation?.navigate?.(tab)}
      />
    </View>
  );
}
