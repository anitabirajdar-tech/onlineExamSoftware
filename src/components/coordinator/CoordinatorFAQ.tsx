import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

export default function CoordinatorFAQ({ devMode, onBack }: { devMode: boolean; onBack: () => void }) {
  const faqs = devMode ? [
    { id:'f1', q:'How to schedule exam?', a:'Use the Exam module.'},
    { id:'f2', q:'How to assign students?', a:'Use Student module.'},
  ] : [];

  return (
    <View style={{ padding:12 }}>
      <TouchableOpacity onPress={onBack}><Text style={{color:'#4A90E2'}}>← Back</Text></TouchableOpacity>
      <Text style={{fontSize:18,fontWeight:'700',marginBottom:12}}>FAQ</Text>
      <FlatList data={faqs} keyExtractor={i=>i.id} renderItem={({item})=>(
        <View style={styles.row}><Text style={{fontWeight:'700'}}>{item.q}</Text><Text style={{color:'#666', marginTop:6}}>{item.a}</Text></View>
      )} ListEmptyComponent={<Text style={{color:'#888'}}>No FAQ</Text>} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { paddingVertical:12, borderBottomWidth:1, borderBottomColor:'#f0f0f0' }
});
