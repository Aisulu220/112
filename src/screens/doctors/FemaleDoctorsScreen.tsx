import React from 'react';
import { usePersistentState } from '../../hooks/usePersistentState';
import { useLanguage } from '../../context/LanguageContext';
import { View, Text, ScrollView } from 'react-native';

import DoctorHeader from '../../components/doctors/DoctorHeader';
import DoctorCard from '../../components/doctors/DoctorCard';
import BottomNavigation from '../../components/navigation/BottomNavigation';
import { doctors } from '../../data/doctors';
import { doctorStyles as styles } from '../../styles/doctorStyles';

const translations = {
  kk: {
    female: 'Әйел дәрігерлер',
    sectionTitle: 'Әйел дәрігерлер',
  },
  ru: {
    female: 'Женщины-врачи',
    sectionTitle: 'Женщины-врачи',
  },
  en: {
    female: 'Female',
    sectionTitle: 'Female Doctors',
  },
};

export default function FemaleDoctorsScreen({ navigation }: any) {
  const { language } = useLanguage();
  const lang =
    translations[language as keyof typeof translations] || translations.en;

  const [favorites, setFavorites] = usePersistentState<number[]>(
    'favoriteDoctors',
    []
  );

  const femaleDoctors = doctors.filter((doctor) => [1, 3].includes(doctor.id));

  const toggle = (id: number) => {
    setFavorites((old) =>
      old.includes(id) ? old.filter((x) => x !== id) : [...old, id]
    );
  };

  return (
    <View style={styles.container}>
      <DoctorHeader
        title={lang.female}
        onBack={() => navigation?.goBack?.()}
      />

      <Text style={styles.sectionTitle}>{lang.sectionTitle}</Text>

      <ScrollView contentContainerStyle={styles.content}>
        {femaleDoctors.map((doctor) => (
          <DoctorCard
            key={doctor.id}
            doctor={doctor}
            isFavorite={favorites.includes(doctor.id)}
            onFavorite={() => toggle(doctor.id)}
            onInfo={() =>
              navigation?.navigate?.('DoctorInfo', { doctor })
            }
          />
        ))}
      </ScrollView>

      <BottomNavigation
        activeTab="Home"
        onChange={(tab) => navigation?.navigate?.(tab)}
      />
    </View>
  );
}
