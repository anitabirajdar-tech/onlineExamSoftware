import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';

export default function TeacherResults({ devMode, onBack }: { devMode: boolean; onBack: () => void }) {
  const [results, setResults] = useState<any[]>([]);
  useEffect(() => {
    if (devMode) setResults([{ id: 'r1', student: 'Alice', exam: 'Math Midterm', score: 16 }]);
    else { /* load from supabase */ }
  }, [devMode]);

  return (
    <View style={{ padding: 12 }}>
      <TouchableOpacity onPress={onBack}><Text style={{ color: '#4A90E2' }}>← Back</Text></TouchableOpacity>
      <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 12 }}>Results</Text>
      <FlatList data={results} keyExtractor={r => r.id} renderItem={({ item }) => (
        <View style={{ paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' }}><Text style={{ fontWeight: '700' }}>{item.student}</Text><Text style={{ color: '#666' }}>{item.exam} — {item.score}</Text></View>
      )} ListEmptyComponent={<Text style={{ color: '#888' }}>No results</Text>} />
    </View>
  );
}
