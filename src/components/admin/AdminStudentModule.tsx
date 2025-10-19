import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, Alert, StyleSheet } from 'react-native';
import { supabase, isSupabaseConfigured } from '../../lib/supabaseClient';

export default function AdminStudentModule({ devMode, onBack }: { devMode: boolean; onBack: ()=>void }) {
  const [students, setStudents] = useState<any[]>([]);
  const [name, setName] = useState(''); const [email, setEmail] = useState('');
  useEffect(()=>{ if (devMode) setStudents([{id:'s-dev-1',name:'Alice',email:'alice@example.com'}]); else fetchStudents(); },[devMode]);

  async function fetchStudents(){ if(!isSupabaseConfigured) return; try{ const {data,error} = await supabase.from('students').select('*').limit(500); if(error) throw error; setStudents(data ?? []); }catch(e:any){Alert.alert('Fetch failed', e.message || String(e));} }
  async function createStudent(){ if(!name||!email) return Alert.alert('Validation','Name and email required'); if(devMode){ setStudents(prev=>[...prev,{id:`s-dev-${Date.now()}`,name,email}]); setName(''); setEmail(''); return; } if(!isSupabaseConfigured) return; try{ const {data,error} = await supabase.from('students').insert([{name,email}]).select().single(); if(error) throw error; setStudents(prev=>[...prev,data]); setName(''); setEmail(''); }catch(e:any){Alert.alert('Create failed', e.message||String(e));} }
  async function deleteStudent(id?:string){ if(!id) return; if(devMode){ setStudents(prev=>prev.filter(s=>s.id!==id)); return; } try{ const {error} = await supabase.from('students').delete().eq('id',id); if(error) throw error; setStudents(prev=>prev.filter(s=>s.id!==id)); }catch(e:any){Alert.alert('Delete failed', e.message||String(e));} }

  return (
    <View style={{padding:12}}>
      <TouchableOpacity onPress={onBack}><Text style={{color:'#4A90E2'}}>← Back</Text></TouchableOpacity>
      <Text style={{fontSize:18,fontWeight:'700',marginVertical:12}}>Student Module</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Create Student</Text>
        <TextInput placeholder="Name" value={name} onChangeText={setName} style={styles.input} />
        <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" keyboardType="email-address" />
        <TouchableOpacity style={styles.btn} onPress={createStudent}><Text style={{color:'#fff'}}>Create</Text></TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Students</Text>
        <FlatList data={students} keyExtractor={i=>i.id} renderItem={({item})=>(
          <View style={styles.row}><View style={{flex:1}}><Text style={{fontWeight:'700'}}>{item.name}</Text><Text style={{color:'#666'}}>{item.email}</Text></View><TouchableOpacity style={styles.del} onPress={()=>deleteStudent(item.id)}><Text style={{color:'#fff'}}>Delete</Text></TouchableOpacity></View>
        )} ListEmptyComponent={<Text style={{color:'#888'}}>No students</Text>} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card:{backgroundColor:'#fff',padding:12,borderRadius:8,marginBottom:12},
  label:{fontWeight:'700',marginBottom:8},
  input:{borderWidth:1,borderColor:'#EAEAEA',padding:8,borderRadius:8,marginBottom:8,backgroundColor:'#F8F8F8'},
  btn:{backgroundColor:'#4A90E2',padding:10,borderRadius:8,alignItems:'center'},
  row:{flexDirection:'row',alignItems:'center',paddingVertical:10,borderBottomWidth:1,borderBottomColor:'#f0f0f0'},
  del:{backgroundColor:'#D0021B',paddingVertical:8,paddingHorizontal:12,borderRadius:8},
});
