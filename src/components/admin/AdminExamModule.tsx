import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, Alert } from 'react-native';
import { supabase, isSupabaseConfigured } from '../../lib/supabaseClient';

export default function AdminExamModule({ devMode, onBack }: { devMode: boolean; onBack: ()=>void }) {
  const [exams, setExams] = useState<any[]>([]); const [title,setTitle]=useState(''); const [date,setDate]=useState('');
  useEffect(()=>{ if(devMode) setExams([{id:'e-dev-1',title:'Math Midterm',date:'2025-11-01'}]); else fetchExams(); },[devMode]);

  async function fetchExams(){ if(!isSupabaseConfigured) return; try{ const {data,error} = await supabase.from('exams').select('*'); if(error) throw error; setExams(data ?? []); }catch(e:any){Alert.alert('Fetch failed',e.message||String(e));} }
  async function createExam(){ if(!title) return Alert.alert('Validation','Title required'); if(devMode){ setExams(prev=>[...prev,{id:`e-dev-${Date.now()}`,title,date}]); setTitle(''); setDate(''); return; } if(!isSupabaseConfigured) return; try{ const {data,error} = await supabase.from('exams').insert([{title,date}]).select().single(); if(error) throw error; setExams(prev=>[...prev,data]); setTitle(''); setDate(''); }catch(e:any){Alert.alert('Create failed',e.message||String(e));} }
  async function deleteExam(id?:string){ if(!id) return; if(devMode){ setExams(prev=>prev.filter(e=>e.id!==id)); return; } try{ const {error} = await supabase.from('exams').delete().eq('id',id); if(error) throw error; setExams(prev=>prev.filter(e=>e.id!==id)); }catch(e:any){Alert.alert('Delete failed',e.message||String(e));} }

  return (
    <View style={{padding:12}}>
      <TouchableOpacity onPress={onBack}><Text style={{color:'#4A90E2'}}>← Back</Text></TouchableOpacity>
      <Text style={{fontSize:18,fontWeight:'700',marginVertical:12}}>Exam Module</Text>

      <View style={{backgroundColor:'#fff',padding:12,borderRadius:8,marginBottom:12}}>
        <Text style={{fontWeight:'700',marginBottom:8}}>Create Exam</Text>
        <TextInput placeholder="Title" value={title} onChangeText={setTitle} style={{borderWidth:1,borderColor:'#EAEAEA',padding:8,borderRadius:8,marginBottom:8}} />
        <TextInput placeholder="Date (YYYY-MM-DD)" value={date} onChangeText={setDate} style={{borderWidth:1,borderColor:'#EAEAEA',padding:8,borderRadius:8,marginBottom:8}} />
        <TouchableOpacity style={{backgroundColor:'#4A90E2',padding:10,borderRadius:8,alignItems:'center'}} onPress={createExam}><Text style={{color:'#fff'}}>Create</Text></TouchableOpacity>
      </View>

      <View style={{backgroundColor:'#fff',padding:12,borderRadius:8}}>
        <Text style={{fontWeight:'700',marginBottom:8}}>Exams</Text>
        <FlatList data={exams} keyExtractor={i=>i.id} renderItem={({item})=>(
          <View style={{flexDirection:'row',alignItems:'center',paddingVertical:10,borderBottomWidth:1,borderBottomColor:'#f0f0f0'}}><View style={{flex:1}}><Text style={{fontWeight:'700'}}>{item.title}</Text><Text style={{color:'#666'}}>{item.date}</Text></View><TouchableOpacity style={{backgroundColor:'#D0021B',paddingVertical:8,paddingHorizontal:12,borderRadius:8}} onPress={()=>deleteExam(item.id)}><Text style={{color:'#fff'}}>Delete</Text></TouchableOpacity></View>
        )} ListEmptyComponent={<Text style={{color:'#888'}}>No exams</Text>} />
      </View>
    </View>
  );
}
