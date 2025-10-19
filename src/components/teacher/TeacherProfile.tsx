import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function TeacherProfile({ teacher, onBack }: { teacher: any; onBack: () => void }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onBack}><Text style={{ color: '#4A90E2' }}>← Back</Text></TouchableOpacity>
      <Text style={styles.title}>Profile</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{teacher?.name ?? '-'}</Text>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{teacher?.email ?? '-'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  card: { backgroundColor: '#fff', padding: 12, borderRadius: 10 },
  label: { color: '#888', marginTop: 8 },
  value: { fontWeight: '600', marginTop: 4 },
});
