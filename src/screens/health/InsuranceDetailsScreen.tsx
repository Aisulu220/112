import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Share,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';

export default function InsuranceDetailsScreen() {
  const { t } = useLanguage();

  const items = [
    { label: 'insuranceType', value: 'Міндетті медициналық сақтандыру' },
    { label: 'insuranceNumber', value: 'MS-2026-001245' },
    { label: 'insuranceStatus', value: 'status' },
    { label: 'insuranceStartDate', value: '01.01.2026' },
    { label: 'insuranceEndDate', value: '31.12.2026' },
    { label: 'insuranceProvider', value: 'provider' },
  ] as const;

  const [editedValues, setEditedValues] = useState<Record<number, string>>({});
  const [editing, setEditing] = useState(false);
  const [newValues, setNewValues] = useState<string[]>([]);

  const getValue = (index: number) => {
    if (editedValues[index] !== undefined) return editedValues[index];

    if (index === 0) {
      return t('insuranceType') === 'Insurance type'
        ? 'Mandatory health insurance'
        : t('insuranceType') === 'Тип страховки'
          ? 'Обязательное медицинское страхование'
          : 'Міндетті медициналық сақтандыру';
    }

    if (index === 2) return t('insuranceActive');

    if (index === 5) {
      return t('insuranceProvider') === 'Insurance provider'
        ? 'Medical Insurance Fund'
        : t('insuranceProvider') === 'Страховая организация'
          ? 'Фонд медицинского страхования'
          : 'Медициналық сақтандыру қоры';
    }

    return items[index].value;
  };

  const currentValues = items.map((_, index) => getValue(index));
  const isActive = currentValues[2] === t('insuranceActive');

  const startEditing = () => {
    setNewValues(currentValues);
    setEditing(true);
  };

  const cancelEditing = () => {
    setNewValues(currentValues);
    setEditing(false);
  };

  const updateValue = (index: number, value: string) => {
    setNewValues(previous =>
      previous.map((item, i) => (i === index ? value : item))
    );
  };

  const saveChanges = () => {
    const updated: Record<number, string> = {};
    newValues.forEach((value, index) => {
      updated[index] = value.trim();
    });

    setEditedValues(updated);
    setEditing(false);

    Alert.alert(t('insuranceSavedTitle'), t('insuranceSavedMessage'));
  };

  const shareNumber = async () => {
    try {
      await Share.share({
        title: t('insuranceShareTitle'),
        message: `${t('insuranceNumber')}: ${currentValues[1]}`,
      });
    } catch {
      Alert.alert(t('insuranceShareTitle'), currentValues[1]);
    }
  };

  const showHelp = () => {
    Alert.alert(t('insuranceHelp'), t('insuranceHelpMessage'));
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('insuranceDetailsTitle')}</Text>
        <Text style={styles.subtitle}>{t('insuranceDetailsSubtitle')}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.statusCard}>
          <View style={styles.statusIcon}>
            <Ionicons name="shield-checkmark" size={32} color="#FFFFFF" />
          </View>

          <Text style={styles.statusTitle}>
            {isActive ? t('insuranceActiveTitle') : `${t('insuranceStatus')}: ${currentValues[2]}`}
          </Text>

          <Text style={styles.statusDescription}>
            {t('insuranceStatusDescription')}
          </Text>

          <View style={styles.statusBadge}>
            <View style={styles.statusDot} />
            <Text style={styles.statusBadgeText}>{currentValues[2]}</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('insuranceMainInfo')}</Text>

          <TouchableOpacity
            style={styles.editButton}
            onPress={editing ? cancelEditing : startEditing}
            activeOpacity={0.7}
          >
            <Ionicons
              name={editing ? 'close-outline' : 'create-outline'}
              size={18}
              color="#269B78"
            />
            <Text style={styles.editText}>
              {editing ? t('insuranceCancelEdit') : t('insuranceEdit')}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.detailsCard}>
          {items.map((item, index) => (
            <View key={item.label}>
              <View style={styles.detailRow}>
                <Text style={styles.label}>
                  {t(item.label as Parameters<typeof t>[0])}
                </Text>

                {editing ? (
                  <TextInput
                    style={styles.editInput}
                    value={newValues[index] ?? ''}
                    onChangeText={value => updateValue(index, value)}
                    placeholder={t('insuranceEnterDetails')}
                    placeholderTextColor="#9AA9A3"
                    autoCapitalize="sentences"
                  />
                ) : (
                  <View style={styles.valueRow}>
                    <Text
                      style={[
                        styles.value,
                        index === 2 && isActive && styles.activeValue,
                      ]}
                    >
                      {currentValues[index]}
                    </Text>

                    {index === 1 && (
                      <TouchableOpacity
                        onPress={shareNumber}
                        accessibilityLabel={t('insuranceShareNumber')}
                        activeOpacity={0.7}
                      >
                        <Ionicons
                          name="share-social-outline"
                          size={20}
                          color="#269B78"
                        />
                      </TouchableOpacity>
                    )}
                  </View>
                )}
              </View>

              {index !== items.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        {editing && (
          <TouchableOpacity
            style={styles.saveButton}
            onPress={saveChanges}
            activeOpacity={0.8}
          >
            <Ionicons name="save-outline" size={20} color="#FFFFFF" />
            <Text style={styles.saveText}>{t('insuranceSave')}</Text>
          </TouchableOpacity>
        )}

        <View style={styles.dateCard}>
          <Ionicons name="calendar-outline" size={25} color="#269B78" />
          <View style={styles.dateInfo}>
            <Text style={styles.dateTitle}>{t('insurancePeriod')}</Text>
            <Text style={styles.dateText}>
              {currentValues[3]} — {currentValues[4]}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.helpButton}
          onPress={showHelp}
          activeOpacity={0.7}
        >
          <Ionicons name="help-circle-outline" size={21} color="#269B78" />
          <Text style={styles.helpText}>{t('insuranceHelp')}</Text>
          <Ionicons name="chevron-forward" size={18} color="#8A9D95" />
        </TouchableOpacity>

        <View style={styles.infoCard}>
          <Ionicons name="information-circle-outline" size={23} color="#269B78" />
          <Text style={styles.infoText}>{t('insuranceDemoInfo')}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F9F7' },
  scrollContent: { flexGrow: 1 },
  header: {
    backgroundColor: '#269B78',
    padding: 25,
    paddingTop: 55,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTitle: { color: '#FFFFFF', fontSize: 25, fontWeight: 'bold' },
  subtitle: { color: '#D5F5E8', fontSize: 14, marginTop: 8 },
  content: { padding: 20 },
  statusCard: {
    backgroundColor: '#269B78',
    padding: 22,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 25,
  },
  statusIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#52B797',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  statusTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  statusDescription: {
    color: '#D5F5E8',
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 14,
    gap: 7,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#269B78',
  },
  statusBadgeText: {
    color: '#269B78',
    fontWeight: 'bold',
    fontSize: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  sectionTitle: { color: '#263B35', fontSize: 20, fontWeight: 'bold' },
  editButton: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  editText: { color: '#269B78', fontSize: 13, fontWeight: 'bold' },
  detailsCard: { backgroundColor: '#FFFFFF', padding: 17, borderRadius: 16 },
  detailRow: { paddingVertical: 12 },
  label: { color: '#8A9D95', fontSize: 13 },
  value: {
    color: '#263B35',
    fontSize: 15,
    fontWeight: '600',
    marginTop: 6,
    flex: 1,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  activeValue: { color: '#269B78' },
  editInput: {
    borderWidth: 1,
    borderColor: '#DCEBE4',
    borderRadius: 9,
    padding: 10,
    marginTop: 7,
    color: '#263B35',
    fontSize: 14,
  },
  divider: { height: 1, backgroundColor: '#EEF2F0' },
  saveButton: {
    backgroundColor: '#269B78',
    padding: 15,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 15,
  },
  saveText: { color: '#FFFFFF', fontWeight: 'bold' },
  dateCard: {
    backgroundColor: '#E5F5EF',
    padding: 17,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    gap: 13,
  },
  dateInfo: { flex: 1 },
  dateTitle: { color: '#263B35', fontWeight: 'bold', fontSize: 14 },
  dateText: { color: '#47665B', fontSize: 12, marginTop: 5 },
  helpButton: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    gap: 10,
  },
  helpText: {
    flex: 1,
    color: '#263B35',
    fontSize: 13,
    fontWeight: '600',
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E5F5EF',
    padding: 15,
    borderRadius: 14,
    marginTop: 18,
    marginBottom: 25,
  },
  infoText: {
    flex: 1,
    color: '#47665B',
    fontSize: 12,
    marginLeft: 10,
    lineHeight: 18,
  },
});
