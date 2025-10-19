import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

function CoordinatorWidget({ title, value, onPress }: { title: string; value: string; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.widget} onPress={onPress}>
      <Text style={styles.widgetTitle}>{title}</Text>
      <Text style={styles.widgetValue}>{value}</Text>
      <Text style={styles.widgetAction}>View Module →</Text>
    </TouchableOpacity>
  );
}

export default function CoordinatorMain({
  devMode,
  coordinator,
  onNavigate,
  onLogout,
}: {
  devMode: boolean;
  coordinator: { id: string; name?: string; email?: string } | null;
  onNavigate: (m: 'students' | 'exams' | 'results' | 'faq' | 'main') => void;
  onLogout: () => void;
}) {
  const [stats, setStats] = useState({ students: 0, exams: 0, results: 0 });

  useEffect(() => {
    if (devMode) {
      setStats({ students: 25, exams: 4, results: 50 });
    } else {
      // TODO: Fetch real counts from Supabase
    }
  }, [devMode]);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F4F7FC' }} contentContainerStyle={{ padding: 12 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Text style={{ fontSize: 20, fontWeight: '700' }}>Welcome, {coordinator?.name || 'Coordinator'}</Text>
        <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
          <Text style={{ color: '#fff', fontWeight: '700' }}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.widgetGrid}>
        <CoordinatorWidget title="Student Module" value={`${stats.students} Students`} onPress={() => onNavigate('students')} />
        <CoordinatorWidget title="Exam Module" value={`${stats.exams} Exams`} onPress={() => onNavigate('exams')} />
        <CoordinatorWidget title="Result Module" value={`${stats.results} Results`} onPress={() => onNavigate('results')} />
        <CoordinatorWidget title="FAQ Module" value="View FAQs" onPress={() => onNavigate('faq')} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  logoutBtn: { backgroundColor: '#D0021B', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  widgetGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  widget: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 16, minWidth: '48%', flexBasis: '48%', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 5, elevation: 3, borderLeftWidth: 5, borderLeftColor: '#9B59B6' },
  widgetTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  widgetValue: { fontSize: 28, fontWeight: 'bold', color: '#9B59B6', marginVertical: 12 },
  widgetAction: { fontSize: 12, color: '#777', fontWeight: '600' },
});
