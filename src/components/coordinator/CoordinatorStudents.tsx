import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert, StyleSheet } from 'react-native';

export default function CoordinatorStudents({ devMode, onBack }: { devMode: boolean; onBack: () => void }) {
  const [students, setStudents] = useState<any[]>([]);

  useEffect(() => {
    if (devMode) setStudents([
      { id: 's1', name: 'Alice', email: 'alice@gmail.com', age: 10, abacus: 'Beginner' },
      { id: 's2', name: 'Bob', email: 'bob@gmail.com', age: 11, abacus: 'Level 1' },
    ]);
    else { /* TODO: load students */ }
  }, [devMode]);

  return (
    <View style={{ padding:12 }}>
      <TouchableOpacity onPress={onBack}><Text style={{color:'#4A90E2'}}>← Back</Text></TouchableOpacity>
      <Text style={{fontSize:18,fontWeight:'700',marginBottom:12}}>Student Module</Text>
      <FlatList data={students} keyExtractor={s=>s.id} renderItem={({item}) => (
        <View style={styles.row}>
          <View style={{flex:1}}><Text style={{fontWeight:'700'}}>{item.name}</Text><Text style={{color:'#666'}}>{item.email}</Text></View>
          <TouchableOpacity style={styles.btn} onPress={() => Alert.alert('Assign', `Assign ${item.name} to staff`)}><Text style={{color:'#fff'}}>Assign</Text></TouchableOpacity>
        </View>
      )} ListEmptyComponent={<Text style={{color:'#888'}}>No students</Text>} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection:'row', alignItems:'center', paddingVertical:10, borderBottomWidth:1, borderBottomColor:'#f0f0f0' },
  btn: { backgroundColor:'#9B59B6', paddingVertical:8, paddingHorizontal:12, borderRadius:8 },
});
