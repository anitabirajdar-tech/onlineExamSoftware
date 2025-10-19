import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function CoordinatorLogin({
  devMode,
  onLogin,
  onToggleDev,
  onClose,
}: {
  devMode: boolean;
  onLogin: (c: { id: string; name?: string; email?: string }) => void;
  onToggleDev: () => void;
  onClose?: () => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <View style={styles.container}>
      {onClose && <TouchableOpacity onPress={onClose}><Text style={{ color: '#4A90E2' }}>← Back</Text></TouchableOpacity>}
      <Text style={styles.title}>Coordinator Sign In</Text>
      <TextInput placeholder="Name (dev)" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" autoCapitalize="none" />
      <TouchableOpacity style={styles.button} onPress={() => onLogin({ id: `c-${Date.now()}`, name: name || 'Coordinator', email: email || 'coord@example.com' })}>
        <Text style={styles.buttonText}>Sign in (dev)</Text>
      </TouchableOpacity>

      <View style={{ flexDirection: 'row', marginTop: 12 }}>
        <TouchableOpacity style={styles.smallBtn} onPress={onToggleDev}><Text style={{ color: devMode ? '#fff' : '#333' }}>{devMode ? 'Dev ON' : 'Dev OFF'}</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#EAEAEA', padding: 10, borderRadius: 8, marginBottom: 10, backgroundColor:'#fff' },
  button: { backgroundColor: '#9B59B6', padding: 12, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700' },
  smallBtn: { paddingVertical: 8, paddingHorizontal: 12, backgroundColor: '#EFEFEF', borderRadius: 8, marginRight: 8 },
});
