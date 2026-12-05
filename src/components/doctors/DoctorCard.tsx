
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  doctor: any;
  isFavorite: boolean;
  onFavorite: () => void;
  onInfo?: () => void;
};

export default function DoctorCard({
  doctor,
  isFavorite,
  onFavorite,
  onInfo,
}: Props) {
  return (
    <View style={styles.card}>
      <View style={[styles.avatar, { backgroundColor: doctor.color || '#269B78' }]}>
        <Text style={styles.avatarText}>{doctor.avatar}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {doctor.name}
        </Text>

        <Text style={styles.specialty} numberOfLines={1}>
          {doctor.specialty}
        </Text>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Ionicons name="star" size={13} color="#E9A832" />
            <Text style={styles.rating}>{doctor.rating}</Text>
          </View>

          <View style={styles.stat}>
            <Ionicons name="chatbubble-outline" size={12} color="#81918B" />
            <Text style={styles.reviews}>{doctor.reviews} пікір</Text>
          </View>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={onInfo}
          activeOpacity={0.7}
        >
          <Ionicons name="information-circle-outline" size={21} color="#269B78" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, isFavorite && styles.favoriteActive]}
          onPress={onFavorite}
          activeOpacity={0.7}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={20}
            color={isFavorite ? '#FFFFFF' : '#8A9D95'}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 88,
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    marginBottom: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    borderWidth: 1,
    borderColor: '#EAF1ED',
    elevation: 2,
    shadowColor: '#263B35',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  avatar: {
    width: 53,
    height: 53,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#263B35',
  },
  specialty: {
    fontSize: 12,
    color: '#82938C',
    marginTop: 4,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 7,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    color: '#A87519',
    fontSize: 11,
    fontWeight: '700',
  },
  reviews: {
    color: '#82938C',
    fontSize: 11,
  },
  actions: {
    gap: 8,
  },
  actionButton: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: '#F0F7F4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteActive: {
    backgroundColor: '#269B78',
  },
});
