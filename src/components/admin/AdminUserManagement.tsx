import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, TextInput, Alert, StyleSheet, ScrollView } from 'react-native';
import { supabase, isSupabaseConfigured } from '../../lib/supabaseClient';

function AdminWidget({ title, value, onPress }: { title: string; value: string; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.widget} onPress={onPress}>
      <Text style={styles.widgetTitle}>{title}</Text>
      <Text style={styles.widgetValue}>{value}</Text>
      <Text style={styles.widgetAction}>View Module →</Text>
    </TouchableOpacity>
  );
}

export default function AdminUserManagement({ devMode, onNavigate, onLogout }: { devMode: boolean; onNavigate: (m: string) => void; onLogout: () => void }) {
  const [stats, setStats] = useState({ users: 0, students: 0, exams: 0, results: 0 });
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');

  useEffect(() => {
    if (devMode) {
      setStats({ users: 5, students: 12, exams: 4, results: 30 });
      setUsers([{ id:'dev-1', email:'alice@example.com', name:'Alice' }]);
    } else {
      // TODO: Fetch real counts from Supabase
      fetchUsers();
    }
  }, [devMode]);

  async function fetchUsers() {
    if (!isSupabaseConfigured) return;
    try {
      setLoading(true);
      const { data, error } = await supabase.from('users').select('*').order('id', { ascending: true }).limit(200);
      if (error) throw error;
      setUsers(data ?? []);
    } catch (e:any) { Alert.alert('Fetch users failed', e.message || String(e)); } finally { setLoading(false); }
  }

  async function createUser() {
    if (!newEmail) return Alert.alert('Validation','Email required');
    if (devMode) { setUsers(prev=>[...prev,{ id:`dev-${Date.now()}`, email:newEmail, name:newName }]); setNewEmail(''); setNewName(''); return; }
    try {
      setLoading(true);
      const { data, error } = await supabase.from('users').insert([{ email:newEmail, name:newName }]).select().single();
      if (error) throw error;
      setUsers(prev=>data ? [...prev,data]:prev);
      setNewEmail(''); setNewName('');
    } catch (e:any) { Alert.alert('Create user failed', e.message || String(e)); } finally { setLoading(false); }
  }

  async function deleteUser(id?: string) {
    if (!id) return;
    if (devMode) { setUsers(prev=>prev.filter(u=>u.id!==id)); return; }
    try { setLoading(true); const { error } = await supabase.from('users').delete().eq('id', id); if (error) throw error; setUsers(prev=>prev.filter(u=>u.id!==id)); }
    catch(e:any){ Alert.alert('Delete failed', e.message || String(e)); } finally { setLoading(false); }
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F4F7FC' }} contentContainerStyle={{ padding: 12 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Text style={{ fontSize: 20, fontWeight: '700' }}>Admin Dashboard</Text>
        <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
          <Text style={{ color: '#fff', fontWeight: '700' }}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.widgetGrid}>
        <AdminWidget title="User Management" value={`${stats.users} Users`} onPress={() => onNavigate('users_list')} />
        <AdminWidget title="Student Module" value={`${stats.students} Students`} onPress={() => onNavigate('students')} />
        <AdminWidget title="Exam Module" value={`${stats.exams} Exams`} onPress={() => onNavigate('exams')} />
        <AdminWidget title="Result Module" value={`${stats.results} Results`} onPress={() => onNavigate('results')} />
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Create App User</Text>
        <TextInput placeholder="email" value={newEmail} onChangeText={setNewEmail} style={styles.input} autoCapitalize="none" keyboardType="email-address" />
        <TextInput placeholder="name" value={newName} onChangeText={setNewName} style={styles.input} />
        <TouchableOpacity style={styles.button} onPress={createUser}><Text style={{color:'#fff'}}>Create</Text></TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Users</Text>
        <FlatList data={users} keyExtractor={i=>i.id} renderItem={({item})=>(
          <View style={styles.row}><View style={{flex:1}}><Text style={{fontWeight:'700'}}>{item.email}</Text><Text style={{color:'#666'}}>{item.name}</Text></View><TouchableOpacity style={styles.delBtn} onPress={()=>deleteUser(item.id)}><Text style={{color:'#fff'}}>Delete</Text></TouchableOpacity></View>
        )} ListEmptyComponent={<Text style={{color:'#888'}}>No users</Text>} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  logoutBtn: { backgroundColor: '#D0021B', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  widgetGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  widget: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    minWidth: '48%',
    flexBasis: '48%',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 3,
    borderLeftWidth: 5,
    borderLeftColor: '#4A90E2',
  },
  widgetTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  widgetValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginVertical: 12,
  },
  widgetAction: {
    fontSize: 12,
    color: '#777',
    fontWeight: '600',
  },
  card: { backgroundColor:'#fff', padding:12, borderRadius:8, marginBottom:12 },
  title: { fontWeight:'700', marginBottom:8 },
  input: { borderWidth:1, borderColor:'#EAEAEA', padding:8, borderRadius:8, marginBottom:8, backgroundColor:'#F8F8F8' },
  button: { backgroundColor:'#4A90E2', padding:10, borderRadius:8, alignItems:'center' },
  row: { flexDirection:'row', alignItems:'center', paddingVertical:10, borderBottomWidth:1, borderBottomColor:'#f0f0f0' },
  delBtn: { backgroundColor:'#D0021B', paddingVertical:8, paddingHorizontal:12, borderRadius:8 },
});
