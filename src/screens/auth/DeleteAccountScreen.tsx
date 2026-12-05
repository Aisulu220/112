
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DeleteAccountScreen({ navigation }: any) {
  const handleDelete = () => {
    Alert.alert(
      'Delete Account?',
      'Account deletion is not connected to a backend yet. No account data has been deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Understood',
          style: 'destructive',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color="#263B70" />
      </TouchableOpacity>

      <View style={styles.content}>
        <View style={styles.iconBox}>
          <Ionicons name="trash-outline" size={45} color="#E34D59" />
        </View>

        <Text style={styles.title}>Delete Account</Text>

        <Text style={styles.description}>
          Are you sure you want to delete your account?
          This action may permanently remove your profile,
          appointments and personal information.
        </Text>

        <View style={styles.warning}>
          <Ionicons name="warning-outline" size={22} color="#D68A25" />
          <Text style={styles.warningText}>
            This action cannot be undone once account deletion is connected.
          </Text>
        </View>

        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Text style={styles.deleteText}>Delete My Account</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelText}>Keep My Account</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F8FF',
  },
  back: {
    margin: 22,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 26,
    marginTop: -50,
  },
  iconBox: {
    width: 95,
    height: 95,
    borderRadius: 30,
    backgroundColor: '#FFE9EA',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 28,
  },
  title: {
    fontSize: 27,
    fontWeight: '800',
    color: '#263B70',
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    lineHeight: 23,
    color: '#8491AD',
    textAlign: 'center',
    marginTop: 15,
  },
  warning: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5E7',
    borderRadius: 14,
    padding: 15,
    marginTop: 28,
    gap: 10,
  },
  warningText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
    color: '#94621F',
  },
  deleteButton: {
    height: 55,
    backgroundColor: '#E34D59',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
  },
  deleteText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  cancelButton: {
    height: 55,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  cancelText: {
    color: '#365FF5',
    fontSize: 15,
    fontWeight: '700',
  },
});
