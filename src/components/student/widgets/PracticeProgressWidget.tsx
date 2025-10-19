import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PracticeProgressWidget({ count }: { count: number }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Practice Progress</Text>
      <View style={styles.content}>
        <Text style={styles.count}>{count}</Text>
        <Text style={styles.subtitle}>Practice Papers Available</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  count: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#7ED321',
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
});
