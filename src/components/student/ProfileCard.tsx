import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';

export default function ProfileCard({
  student,
  onSave,
}: {
  student: { id: string; name?: string; email?: string; age?: number; profile?: string; abacusLevel?: string; vedicLevel?: string } | null;
  onSave: (updates: { age?: number; profile?: string }) => Promise<void> | void;
}) {
  const [age, setAge] = useState<string>((student?.age ?? '').toString());
  const [profile, setProfile] = useState<string>(student?.profile ?? '');

  async function save() {
    const n = Number(age);
    if (!Number.isFinite(n) || n < 5 || n > 15) {
      return Alert.alert('Invalid age', 'Age must be a number between 5 and 15.');
    }
    await onSave({ age: n, profile });
    Alert.alert('Saved', 'Profile updated.');
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>My Profile</Text>
      <Text style={styles.label}>Name</Text>
      <Text style={styles.value}>{student?.name ?? '-'}</Text>
      <Text style={styles.label}>Email</Text>
      <Text style={styles.value}>{student?.email ?? '-'}</Text>
      { (student as any)?.abacusLevel || (student as any)?.abacus_level ? <>
        <Text style={styles.label}>Abacus Level</Text>
        <Text style={styles.value}>{(student as any)?.abacusLevel ?? (student as any)?.abacus_level}</Text>
      </> : null }
      { (student as any)?.vedicLevel || (student as any)?.vedic_level ? <>
        <Text style={styles.label}>Vedic Level</Text>
        <Text style={styles.value}>{(student as any)?.vedicLevel ?? (student as any)?.vedic_level}</Text>
      </> : null }
      <Text style={styles.label}>Age (5–15)</Text>
      <TextInput value={age} onChangeText={setAge} keyboardType="numeric" style={styles.input} />
      <Text style={styles.label}>Profile / Notes</Text>
      <TextInput value={profile} onChangeText={setProfile} style={[styles.input, { height: 80, textAlignVertical: 'top' }]} multiline />
      <TouchableOpacity style={styles.button} onPress={save}>
        <Text style={styles.buttonText}>Save Profile</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 16, color: '#333' },
  label: { fontSize: 14, color: '#888', marginTop: 12 },
  value: { fontSize: 16, marginTop: 4, color: '#333', fontWeight: '500' },
  input: { borderWidth: 1, borderColor: '#EAEAEA', backgroundColor: '#F8F8F8', padding: 12, borderRadius: 8, marginTop: 6, fontSize: 16 },
  button: { backgroundColor: '#4A90E2', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 16 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
