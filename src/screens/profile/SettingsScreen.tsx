import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import ProfileHeader from '../../components/profile/ProfileHeader';
import ProfileMenuItem from '../../components/profile/ProfileMenuItem';
import { profileStyles as styles } from '../../styles/profileStyles';
import { useLanguage } from '../../context/LanguageContext';

export default function SettingsScreen({ navigation }: any) {
  const { language, setLanguage, t } = useLanguage();

  const languages = [
    { code: 'kk' as const, label: 'Қазақша' },
    { code: 'ru' as const, label: 'Русский' },
    { code: 'en' as const, label: 'English' },
  ];

  const items = [
    { title: t('notifications'), icon: 'notifications-outline', screen: 'NotificationSettings' },
    { title: t('password'), icon: 'key-outline', screen: 'PasswordManager' },
    { title: t('deleteAccount'), icon: 'person-remove-outline', screen: 'DeleteAccount' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ProfileHeader title={t('settings')} onBack={() => navigation.goBack()} />
      <ScrollView>
        <View style={{ marginTop: 20 }}>
          <Text style={{ marginHorizontal: 20, marginBottom: 12, fontWeight: '600' }}>
            {t('language')}
          </Text>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: 20, marginBottom: 20 }}>
            {languages.map((item) => (
              <TouchableOpacity
                key={item.code}
                onPress={() => setLanguage(item.code)}
                style={{
                  padding: 12,
                  borderRadius: 10,
                  marginRight: 10,
                  marginBottom: 8,
                  backgroundColor: language === item.code ? '#2878E5' : '#E8EEF7',
                }}
              >
                <Text style={{ color: language === item.code ? '#FFFFFF' : '#222222' }}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {items.map((item) => (
            <ProfileMenuItem
              key={item.title}
              title={item.title}
              icon={item.icon}
              onPress={() => navigation.navigate(item.screen)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
