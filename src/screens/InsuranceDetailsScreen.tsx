
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function InsuranceDetailsScreen() {
  const [details, setDetails] = useState([
    { label: 'Сақтандыру түрі', value: 'Міндетті медициналық сақтандыру' },
    { label: 'Сақтандыру нөмірі', value: 'MS-2026-001245' },
    { label: 'Мәртебесі', value: 'Белсенді' },
    { label: 'Басталу күні', value: '01.01.2026' },
    { label: 'Аяқталу күні', value: '31.12.2026' },
    { label: 'Сақтандыру ұйымы', value: 'Медициналық сақтандыру қоры' },
  ]);

  const [editing, setEditing] = useState(false);
  const [newValues, setNewValues] = useState(details.map(item => item.value));

  const updateValue = (index: number, value: string) => {
    setNewValues(previous => previous.map((item, i) => i === index ? value : item));
  };

  const saveChanges = () => {
    setDetails(previous =>
      previous.map((item, index) => ({
        ...item,
        value: newValues[index],
      }))
    );
    setEditing(false);
    Alert.alert('Сәтті сақталды', 'Мәліметтер экранда жаңартылды.');
  };

  const cancelEditing = () => {
    setNewValues(details.map(item => item.value));
    setEditing(false);
  };

  const copyNumber = () => {
    Alert.alert('Сақтандыру нөмірі', details[1].value);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Сақтандыру мәліметтері</Text>
        <Text style={styles.subtitle}>Сақтандыру туралы толық ақпарат</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.statusCard}>
          <View style={styles.statusIcon}>
            <Ionicons name="shield-checkmark" size={32} color="#FFFFFF" />
          </View>
          <Text style={styles.statusTitle}>
            {details[2].value === 'Белсенді' ? 'Сақтандыру белсенді' : 'Мәртебе: ' + details[2].value}
          </Text>
          <Text style={styles.statusDescription}>
            Сақтандыру мәртебесі үлгі ретінде көрсетілген
          </Text>
          <View style={styles.statusBadge}>
            <View style={styles.statusDot} />
            <Text style={styles.statusBadgeText}>{details[2].value}</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Негізгі мәліметтер</Text>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => editing ? cancelEditing() : setEditing(true)}
          >
            <Ionicons name={editing ? 'close-outline' : 'create-outline'} size={18} color="#269B78" />
            <Text style={styles.editText}>{editing ? 'Болдырмау' : 'Өзгерту'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.detailsCard}>
          {details.map((item, index) => (
            <View key={index}>
              <View style={styles.detailRow}>
                <Text style={styles.label}>{item.label}</Text>

                {editing ? (
                  <TextInput
                    style={styles.editInput}
                    value={newValues[index]}
                    onChangeText={value => updateValue(index, value)}
                    placeholder="Мәлімет енгізіңіз"
                    placeholderTextColor="#9AA9A3"
                  />
                ) : (
                  <View style={styles.valueRow}>
                    <Text style={[
                      styles.value,
                      item.label === 'Мәртебесі' && styles.activeValue,
                    ]}>
                      {item.value}
                    </Text>
                    {index === 1 && (
                      <TouchableOpacity onPress={copyNumber}>
                        <Ionicons name="copy-outline" size={18} color="#269B78" />
                      </TouchableOpacity>
                    )}
                  </View>
                )}
              </View>
              {index !== details.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        {editing && (
          <TouchableOpacity style={styles.saveButton} onPress={saveChanges}>
            <Ionicons name="save-outline" size={20} color="#FFFFFF" />
            <Text style={styles.saveText}>Өзгерістерді сақтау</Text>
          </TouchableOpacity>
        )}

        <View style={styles.dateCard}>
          <Ionicons name="calendar-outline" size={25} color="#269B78" />
          <View style={styles.dateInfo}>
            <Text style={styles.dateTitle}>Сақтандыру мерзімі</Text>
            <Text style={styles.dateText}>
              {details[3].value} — {details[4].value}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.helpButton}
          onPress={() => Alert.alert(
            'Қосымша ақпарат',
            'Сақтандыру мәртебесін және деректерін ресми медициналық сақтандыру ұйымынан тексеріңіз.'
          )}
        >
          <Ionicons name="help-circle-outline" size={21} color="#269B78" />
          <Text style={styles.helpText}>Сақтандыру бойынша көмек</Text>
          <Ionicons name="chevron-forward" size={18} color="#8A9D95" />
        </TouchableOpacity>

        <View style={styles.infoCard}>
          <Ionicons name="information-circle-outline" size={23} color="#269B78" />
          <Text style={styles.infoText}>
            Бұл экрандағы ақпарат — демонстрациялық деректер. Нақты сақтандыру мәліметтерін ресми ұйымнан тексеріңіз.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F9F7' },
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
  statusTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
  statusDescription: { color: '#D5F5E8', fontSize: 12, marginTop: 8, textAlign: 'center' },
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
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#269B78' },
  statusBadgeText: { color: '#269B78', fontWeight: 'bold', fontSize: 12 },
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
  value: { color: '#263B35', fontSize: 15, fontWeight: '600', marginTop: 6, flex: 1 },
  valueRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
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
  helpText: { flex: 1, color: '#263B35', fontSize: 13, fontWeight: '600' },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E5F5EF',
    padding: 15,
    borderRadius: 14,
    marginTop: 18,
    marginBottom: 25,
  },
  infoText: { flex: 1, color: '#47665B', fontSize: 12, marginLeft: 10, lineHeight: 18 },
});
