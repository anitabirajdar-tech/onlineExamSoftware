import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { supabase, isSupabaseConfigured } from '../../lib/supabaseClient';

export default function ResultsPanel({ results, exams }: { results: { id: string; examId: string; score?: number }[]; exams: { id: string; title: string }[] }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>My Results</Text>
      <FlatList
        data={results}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => {
          const exam = exams.find((e) => e.id === item.examId);
          return (
            <View style={styles.row}>
              <View>
                <Text style={styles.exam}>{exam?.title ?? item.examId}</Text>
                <Text style={styles.sub}>Completed Exam</Text>
              </View>
              <Text style={styles.score}>{item.score ?? '-'}</Text>
            </View>
          );
        }}
        ListEmptyComponent={<Text style={styles.emptyText}>No results yet. Complete an exam to see your score!</Text>}
      />
    </View>
  );
}

// Save a result to Supabase results table with visibility flags for staff/admin.
export async function saveResult(studentId: string, examId: string, score?: number) {
  if (!studentId) throw new Error('studentId required');
  if (!isSupabaseConfigured) {
    // If Supabase is not configured, throw to let caller handle devMode storage
    throw new Error('Supabase not configured');
  }
  const payload = {
    student_id: studentId,
    exam_id: examId,
    score: score ?? null,
    visible_to_staff: true,
    visible_to_admin: true,
  };
  const { data, error } = await supabase.from('results').insert([payload]).select().single();
  if (error) throw error;
  return data;
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 8, color: '#333' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  exam: { fontWeight: '600', fontSize: 16, color: '#333' },
  sub: { color: '#888', fontSize: 12, marginTop: 2 },
  score: { fontSize: 22, fontWeight: 'bold', color: '#4A90E2' },
  emptyText: { color: '#888', textAlign: 'center', marginTop: 20, fontStyle: 'italic' },
});
