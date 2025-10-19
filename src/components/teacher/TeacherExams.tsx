import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

export default function TeacherExams({ devMode, onBack }: { devMode: boolean; onBack: () => void }) {
  const [exams, setExams] = useState<any[]>([]);

  useEffect(() => {
    if (devMode) setExams([{ id: 'e-1', title: 'Math Midterm', participants: 12 }]);
    else { /* TODO: load from supabase */ }
  }, [devMode]);

  return (
    <View style={{ padding: 12 }}>
      <TouchableOpacity onPress={onBack}><Text style={{ color: '#4A90E2' }}>← Back</Text></TouchableOpacity>
      <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 12 }}>Exams</Text>
      <FlatList data={exams} keyExtractor={e => e.id} renderItem={({ item }) => (
        <View style={styles.row}><View style={{ flex: 1 }}><Text style={{ fontWeight: '700' }}>{item.title}</Text><Text style={{ color: '#666' }}>{item.participants} participants</Text></View><TouchableOpacity style={styles.btn}><Text style={{ color: '#fff' }}>View</Text></TouchableOpacity></View>
      )} ListEmptyComponent={<Text style={{ color: '#888' }}>No exams</Text>} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  btn: { backgroundColor: '#4A90E2', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
});
