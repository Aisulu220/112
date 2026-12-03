import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const dates = [
  { day: '9', name: 'ДҮЙ' },
  { day: '10', name: 'СЕЙ' },
  { day: '11', name: 'СӘР' },
  { day: '12', name: 'БЕЙ' },
  { day: '13', name: 'ЖҰМ' },
  { day: '14', name: 'СЕН' },
  { day: '15', name: 'ЖЕК' },
];

type Props = {
  selectedDate: string;
  onSelect: (day: string) => void;
};

export default function DateSelector({ selectedDate, onSelect }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scroll}
    >
      <View style={styles.container}>
        {dates.map((date) => {
          const selected = selectedDate === date.day;

          return (
            <TouchableOpacity
              key={date.day}
              activeOpacity={0.75}
              onPress={() => onSelect(date.day)}
              style={[styles.date, selected && styles.active]}
            >
              {selected && (
                <View style={styles.activeDot}>
                  <Ionicons name="checkmark" size={10} color="#269B78" />
                </View>
              )}

              <Text style={[styles.number, selected && styles.white]}>
                {date.day}
              </Text>

              <Text style={[styles.name, selected && styles.white]}>
                {date.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingVertical: 5,
    paddingRight: 5,
  },
  container: {
    flexDirection: 'row',
    gap: 10,
  },
  date: {
    width: 53,
    height: 70,
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8F0EC',
  },
  active: {
    backgroundColor: '#269B78',
    borderColor: '#269B78',
    elevation: 4,
    shadowColor: '#269B78',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  activeDot: {
    position: 'absolute',
    top: 5,
    right: 6,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  number: {
    fontSize: 18,
    fontWeight: '800',
    color: '#263B35',
  },
  name: {
    fontSize: 10,
    fontWeight: '600',
    color: '#82938C',
    marginTop: 4,
  },
  white: {
    color: '#FFFFFF',
  },
});