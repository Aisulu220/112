
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function VaccinationDetailsScreen() {
  const [nextDate, setNextDate] = useState('Not scheduled');
  const [certificateSaved, setCertificateSaved] = useState(false);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.subtitle}>HEALTH CARE</Text>
        <Text style={styles.title}>Vaccine Details</Text>
        <Text style={styles.description}>
          Your vaccination information
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.mainCard}>
          <View style={styles.iconBox}>
            <Ionicons name="shield-checkmark-outline" size={36} color="#269B78" />
          </View>
          <Text style={styles.cardTitle}>COVID-19 Vaccine</Text>
          <Text style={styles.status}>Sample Record · Completed</Text>
          <Text style={styles.cardDescription}>
            Vaccination record and administration information.
          </Text>
        </View>

        <Text style={styles.heading}>Vaccination Information</Text>

        <View style={styles.infoCard}>
          <Text style={styles.label}>Vaccine Name</Text>
          <Text style={styles.value}>COVID-19 Vaccine</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>Date Administered</Text>
          <Text style={styles.value}>October 15, 2026</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>Dose</Text>
          <Text style={styles.value}>Second Dose</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>Healthcare Provider</Text>
          <Text style={styles.value}>City Medical Center</Text>
        </View>

        <Text style={styles.heading}>Next Vaccination</Text>

        <View style={styles.dateCard}>
          <Text style={styles.label}>Next appointment date</Text>
          <TextInput
            style={styles.dateInput}
            value={nextDate === 'Not scheduled' ? '' : nextDate}
            onChangeText={setNextDate}
            placeholder="Enter date (DD.MM.YYYY)"
            placeholderTextColor="#999"
          />
          <Text style={styles.helper}>
            Enter the date provided by your healthcare professional.
          </Text>
        </View>

        <Text style={styles.heading}>Vaccination Certificate</Text>

        <TouchableOpacity
          style={styles.certificateCard}
          onPress={() => {
            setCertificateSaved(!certificateSaved);
            Alert.alert(
              'Certificate',
              certificateSaved
                ? 'Certificate marked as not saved.'
                : 'Certificate marked as saved in your records.'
            );
          }}
        >
          <Ionicons
            name="document-text-outline"
            size={28}
            color="#269B78"
          />
          <View style={styles.certificateInfo}>
            <Text style={styles.certificateTitle}>
              Vaccination Certificate
            </Text>
            <Text style={styles.certificateStatus}>
              {certificateSaved ? 'Marked as saved' : 'Not added'}
            </Text>
          </View>
          <Ionicons
            name={certificateSaved ? 'checkmark-circle' : 'add-circle-outline'}
            size={24}
            color="#269B78"
          />
        </TouchableOpacity>

        <Text style={styles.heading}>Important Information</Text>

        <View style={styles.reminder}>
          <Ionicons name="document-text-outline" size={23} color="#269B78" />
          <Text style={styles.reminderText}>
            Keep your official vaccination certificate in a safe place.
          </Text>
        </View>

        <View style={styles.reminder}>
          <Ionicons name="person-outline" size={23} color="#269B78" />
          <Text style={styles.reminderText}>
            Contact your healthcare provider if you have questions.
          </Text>
        </View>

        <View style={styles.note}>
          <Ionicons name="information-circle-outline" size={20} color="#269B78" />
          <Text style={styles.noteText}>
            This is sample information for demonstration purposes only. Follow your healthcare provider's vaccination schedule.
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
  subtitle: { color: '#D5F5E8', fontSize: 12, fontWeight: 'bold' },
  title: { color: '#FFFFFF', fontSize: 27, fontWeight: 'bold', marginTop: 12 },
  description: { color: '#E5F8EF', marginTop: 8, fontSize: 14 },
  content: { padding: 20 },
  mainCard: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 25,
    elevation: 2,
  },
  iconBox: {
    width: 70,
    height: 70,
    borderRadius: 20,
    backgroundColor: '#E5F5EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#263B35',
    marginTop: 14,
    textAlign: 'center',
  },
  status: { color: '#269B78', fontSize: 12, fontWeight: 'bold', marginTop: 7 },
  cardDescription: {
    fontSize: 13,
    color: '#777',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 20,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#263B35',
    marginBottom: 15,
    marginTop: 10,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 1,
  },
  label: { fontSize: 12, color: '#888' },
  value: { fontSize: 15, fontWeight: 'bold', color: '#263B35', marginTop: 6 },
  dateCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 15,
  },
  dateInput: {
    borderWidth: 1,
    borderColor: '#DCEBE4',
    borderRadius: 10,
    padding: 13,
    marginTop: 10,
    fontSize: 14,
    color: '#263B35',
  },
  helper: { fontSize: 11, color: '#888', marginTop: 8 },
  certificateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    gap: 12,
    marginBottom: 15,
  },
  certificateInfo: { flex: 1 },
  certificateTitle: { fontSize: 14, fontWeight: 'bold', color: '#263B35' },
  certificateStatus: { fontSize: 12, color: '#269B78', marginTop: 5 },
  reminder: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    gap: 12,
    elevation: 1,
  },
  reminderText: { flex: 1, fontSize: 13, color: '#47665B', lineHeight: 19 },
  note: {
    flexDirection: 'row',
    backgroundColor: '#E5F5EF',
    padding: 15,
    borderRadius: 14,
    marginTop: 10,
    gap: 10,
  },
  noteText: { flex: 1, color: '#47665B', fontSize: 12, lineHeight: 19 },
});
