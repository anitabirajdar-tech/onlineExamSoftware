import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

export default function CoordinatorExams({ devMode, onBack }: { devMode: boolean; onBack: () => void }) {
  const [exams, setExams] = useState<any[]>([]);

  useEffect(() => {
    if (devMode) setExams([{ id: 'e1', title: 'Math Midterm', date: '2025-11-01' }]);
    else { /* TODO: load from Supabase */ }
  }, [devMode]);

  return (
    <View style={{ padding:12 }}>
      <TouchableOpacity onPress={onBack}><Text style={{color:'#4A90E2'}}>← Back</Text></TouchableOpacity>
      <Text style={{fontSize:18,fontWeight:'700',marginBottom:12}}>Exam Module</Text>
      <FlatList data={exams} keyExtractor={e=>e.id} renderItem={({item})=>(
        <View style={styles.row}><View style={{flex:1}}><Text style={{fontWeight:'700'}}>{item.title}</Text><Text style={{color:'#666'}}>{item.date}</Text></View><TouchableOpacity style={styles.btn}><Text style={{color:'#fff'}}>Edit</Text></TouchableOpacity></View>
      )} ListEmptyComponent={<Text style={{color:'#888'}}>No exams</Text>} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection:'row', alignItems:'center', paddingVertical:10, borderBottomWidth:1, borderBottomColor:'#f0f0f0' },
  btn: { backgroundColor:'#4A90E2', paddingVertical:8, paddingHorizontal:12, borderRadius:8 },
});
