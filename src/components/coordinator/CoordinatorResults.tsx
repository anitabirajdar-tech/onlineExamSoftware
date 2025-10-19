import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';

export default function CoordinatorResults({ devMode, onBack }: { devMode: boolean; onBack: () => void }) {
  const [results, setResults] = useState<any[]>([]);
  useEffect(() => {
    if (devMode) setResults([{ id:'r1', student:'Alice', exam:'Math Midterm', score:16 }]);
    else { /* TODO: load results */ }
  }, [devMode]);

  return (
    <View style={{padding:12}}>
      <TouchableOpacity onPress={onBack}><Text style={{color:'#4A90E2'}}>← Back</Text></TouchableOpacity>
      <Text style={{fontSize:18,fontWeight:'700',marginBottom:12}}>Result Module</Text>
      <FlatList data={results} keyExtractor={r=>r.id} renderItem={({item})=>(
        <View style={{paddingVertical:10, borderBottomWidth:1, borderBottomColor:'#f0f0f0'}}><Text style={{fontWeight:'700'}}>{item.student}</Text><Text style={{color:'#666'}}>{item.exam} — {item.score}</Text></View>
      )} ListEmptyComponent={<Text style={{color:'#888'}}>No results</Text>} />
    </View>
  );
}
