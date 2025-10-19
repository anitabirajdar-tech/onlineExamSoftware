import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StudentHeader({
  name,
  email,
  abacusLevel,
  vedicLevel,
}: {
  name?: string;
  email?: string;
  abacusLevel?: string;
  vedicLevel?: string;
}) {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{(name || 'S').charAt(0).toUpperCase()}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{name ?? 'Student'}</Text>
        <Text style={styles.email}>{email ?? ''}</Text>

        {/* Levels badges */}
        <View style={styles.badgesRow}>
          {abacusLevel ? (
            <View style={[styles.badge, { backgroundColor: '#FFD54F' }]}>
              <Text style={styles.badgeText}>Abacus: {abacusLevel}</Text>
            </View>
          ) : null}
          {vedicLevel ? (
            <View style={[styles.badge, { backgroundColor: '#A5D6A7' }]}>
              <Text style={styles.badgeText}>Vedic: {vedicLevel}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#4A90E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 20,
  },
  info: {
    flex: 1,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#333',
  },
  email: {
    color: '#888',
    marginTop: 2,
  },
  badgesRow: { flexDirection: 'row', marginTop: 8, flexWrap: 'wrap' },
  badge: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 16,
    marginRight: 8,
    marginTop: 6,
  },
  badgeText: { fontSize: 12, fontWeight: '600', color: '#222' },
});
