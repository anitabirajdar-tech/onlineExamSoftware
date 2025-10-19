import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, TextInput, Alert, StyleSheet, ScrollView } from 'react-native';
import { supabase, isSupabaseConfigured } from '../../lib/supabaseClient';

export default function AdminUserList({ devMode, onBack }: { devMode: boolean; onBack: () => void }) {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');

  useEffect(() => { if (devMode) setUsers([{ id: 'dev-1', email: 'alice@example.com', name: 'Alice' }]); else fetchUsers(); }, [devMode]);

  async function fetchUsers() {
    if (!isSupabaseConfigured) return;
    try {
      setLoading(true);
      const { data, error } = await supabase.from('users').select('*').order('id', { ascending: true }).limit(200);
      if (error) throw error;
      setUsers(data ?? []);
    } catch (e: any) { Alert.alert('Fetch users failed', e.message || String(e)); } finally { setLoading(false); }
  }

  async function createUser() {
    if (!newEmail) return Alert.alert('Validation', 'Email required');
    if (devMode) { setUsers(prev => [...prev, { id: `dev-${Date.now()}`, email: newEmail, name: newName }]); setNewEmail(''); setNewName(''); return; }
    try {
      setLoading(true);
      const { data, error } = await supabase.from('users').insert([{ email: newEmail, name: newName }]).select().single();
      if (error) throw error;
      setUsers(prev => data ? [...prev, data] : prev);
      setNewEmail(''); setNewName('');
    } catch (e: any) { Alert.alert('Create user failed', e.message || String(e)); } finally { setLoading(false); }
  }

  async function deleteUser(id?: string) {
    if (!id) return;
    if (devMode) { setUsers(prev => prev.filter(u => u.id !== id)); return; }
    try { setLoading(true); const { error } = await supabase.from('users').delete().eq('id', id); if (error) throw error; setUsers(prev => prev.filter(u => u.id !== id)); }
    catch (e: any) { Alert.alert('Delete failed', e.message || String(e)); } finally { setLoading(false); }
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 12 }}>
      <TouchableOpacity onPress={onBack}><Text style={{ color: '#4A90E2' }}>← Back to Dashboard</Text></TouchableOpacity>
      <Text style={{ fontSize: 18, fontWeight: '700', marginVertical: 12 }}>User Management</Text>

      <View style={styles.card}>
        <Text style={styles.title}>Create App User</Text>
        <TextInput placeholder="email" value={newEmail} onChangeText={setNewEmail} style={styles.input} autoCapitalize="none" keyboardType="email-address" />
        <TextInput placeholder="name" value={newName} onChangeText={setNewName} style={styles.input} />
        <TouchableOpacity style={styles.button} onPress={createUser}><Text style={{ color: '#fff' }}>Create</Text></TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Users</Text>
        <FlatList data={users} keyExtractor={i => i.id} renderItem={({ item }) => (
          <View style={styles.row}><View style={{ flex: 1 }}><Text style={{ fontWeight: '700' }}>{item.email}</Text><Text style={{ color: '#666' }}>{item.name}</Text></View><TouchableOpacity style={styles.delBtn} onPress={() => deleteUser(item.id)}><Text style={{ color: '#fff' }}>Delete</Text></TouchableOpacity></View>
        )} ListEmptyComponent={<Text style={{ color: '#888' }}>No users</Text>} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 12, borderRadius: 8, marginBottom: 12 },
  title: { fontWeight: '700', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#EAEAEA', padding: 8, borderRadius: 8, marginBottom: 8, backgroundColor: '#F8F8F8' },
  button: { backgroundColor: '#4A90E2', padding: 10, borderRadius: 8, alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  delBtn: { backgroundColor: '#D0021B', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
});
