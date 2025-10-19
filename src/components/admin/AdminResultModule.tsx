import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { supabase, isSupabaseConfigured } from '../../lib/supabaseClient';

export default function AdminResultModule({ devMode, onBack }: { devMode: boolean; onBack: ()=>void }) {
  const [results, setResults] = useState<any[]>([]);
  useEffect(()=>{ if(devMode) setResults([{id:'r-dev-1',student:'Alice',exam:'Math Midterm',score:16}]); else fetchResults(); },[devMode]);

  async function fetchResults(){ if(!isSupabaseConfigured) return; try{ const {data,error} = await supabase.from('results').select('id,student_id,exam_id,score,created_at'); if(error) throw error; setResults(data ?? []); }catch(e:any){console.warn(e);} }

  return (
    <View style={{padding:12}}>
      <TouchableOpacity onPress={onBack}><Text style={{color:'#4A90E2'}}>← Back</Text></TouchableOpacity>
      <Text style={{fontSize:18,fontWeight:'700',marginVertical:12}}>Result Module</Text>
      <FlatList data={results} keyExtractor={r=>String(r.id)} renderItem={({item})=>(
        <View style={{paddingVertical:10,borderBottomWidth:1,borderBottomColor:'#f0f0f0'}}><Text style={{fontWeight:'700'}}>{(item.student_name ?? item.student_id) || item.student}</Text><Text style={{color:'#666'}}>{(item.exam_title ?? item.exam_id) || item.exam} — {item.score}</Text></View>
      )} ListEmptyComponent={<Text style={{color:'#888'}}>No results</Text>} />
    </View>
  );
}
