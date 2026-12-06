import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { usePersistentState } from '../../hooks/usePersistentState';
import { useLanguage } from '../../context/LanguageContext';

import DoctorHeader from '../../components/doctors/DoctorHeader';
import BottomNavigation from '../../components/navigation/BottomNavigation';
import { services } from '../../data/services';
import { doctorStyles as styles } from '../../styles/doctorStyles';

const translations = {
  kk: {
    favorite: 'Таңдаулылар',
    doctors: 'Дәрігерлер',
    services: 'Қызметтер',
    items: [
      { name: 'Дермато-эндокринология', description: 'Тері мен гормондардың денсаулығы' },
      { name: 'Косметикалық биоинженерия', description: 'Теріге арналған косметикалық процедуралар' },
      { name: 'Дермато-генетика', description: 'Терінің генетикалық ерекшеліктерін зерттеу' },
      { name: 'Күн дерматологиясы', description: 'Күн сәулесінің әсерінен теріні күту' },
      { name: 'Нано-дерматология', description: 'Заманауи дерматологиялық зерттеулер' },
    ],
  },
  ru: {
    favorite: 'Избранное',
    doctors: 'Врачи',
    services: 'Услуги',
    items: [
      { name: 'Дерматоэндокринология', description: 'Здоровье кожи и гормональной системы' },
      { name: 'Косметическая биоинженерия', description: 'Косметические процедуры для кожи' },
      { name: 'Дерматогенетика', description: 'Изучение генетических особенностей кожи' },
      { name: 'Солнечная дерматология', description: 'Уход за кожей при воздействии солнца' },
      { name: 'Нанодерматология', description: 'Современные дерматологические исследования' },
    ],
  },
  en: {
    favorite: 'Favorites',
    doctors: 'Doctors',
    services: 'Services',
    items: [
      { name: 'Dermato-Endocrinology', description: 'Skin and hormone health' },
      { name: 'Cosmetic Bioengineering', description: 'Cosmetic skin treatments' },
      { name: 'Dermato-Genetics', description: 'Genetic skin research' },
      { name: 'Solar Dermatology', description: 'Sun-related skin care' },
      { name: 'Nano-Dermatology', description: 'Modern dermatology research' },
    ],
  },
};

export default function FavoriteServicesScreen({ navigation }: any) {
  const { language } = useLanguage();
  const lang = translations[language as keyof typeof translations] || translations.en;

  const [selected, setSelected] = usePersistentState<number[]>(
    'favoriteServices',
    []
  );

  const toggle = (id: number) => {
    setSelected((old) =>
      old.includes(id) ? old.filter((x) => x !== id) : [...old, id]
    );
  };

  return (
    <View style={styles.container}>
      <DoctorHeader
        title={lang.favorite}
        onBack={() => navigation?.goBack?.()}
      />

      <View style={{ flexDirection: 'row', margin: 17, gap: 8 }}>
        <TouchableOpacity
          onPress={() => navigation?.navigate?.('FavoriteDoctors')}
          style={{
            flex: 1,
            backgroundColor: '#D1DAFF',
            padding: 12,
            borderRadius: 18,
            alignItems: 'center',
          }}
          accessibilityRole="button"
          accessibilityLabel={lang.doctors}
        >
          <Text style={{ color: '#365FF5' }}>{lang.doctors}</Text>
        </TouchableOpacity>

        <View
          style={{
            flex: 1,
            backgroundColor: '#365FF5',
            padding: 12,
            borderRadius: 18,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#FFFFFF', fontWeight: '700' }}>
            {lang.services}
          </Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {services.map((service, index) => {
          const active = selected.includes(service.id);
          const localizedService = lang.items[index] || {
            name: service.name,
            description: service.description,
          };

          return (
            <TouchableOpacity
              key={service.id}
              onPress={() => toggle(service.id)}
              style={styles.serviceItem}
              accessibilityRole="button"
              accessibilityLabel={`${localizedService.name}. ${
                active ? 'Selected' : 'Not selected'
              }`}
              accessibilityState={{ selected: active }}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.serviceName}>
                  ♥ {localizedService.name}
                </Text>
                <Text style={styles.serviceDescription}>
                  {localizedService.description}
                </Text>
              </View>

              <Ionicons
                name={active ? 'checkmark-circle' : 'ellipse-outline'}
                size={22}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <BottomNavigation
        activeTab="Home"
        onChange={(tab) => navigation?.navigate?.(tab)}
      />
    </View>
  );
}
