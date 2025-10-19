import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

function TeacherWidget({ title, value, onPress }: { title: string; value: string; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.widget} onPress={onPress}>
      <Text style={styles.widgetTitle}>{title}</Text>
      <Text style={styles.widgetValue}>{value}</Text>
      <Text style={styles.widgetAction}>View Module →</Text>
    </TouchableOpacity>
  );
}

export default function TeacherMain({
  devMode,
  teacher,
  onNavigate,
  onLogout,
}: {
  devMode: boolean;
  teacher: { id: string; name?: string; email?: string } | null;
  onNavigate: (m: 'profile' | 'exams' | 'results' | 'main') => void;
  onLogout: () => void;
}) {
  const [stats, setStats] = useState({ students: 0, exams: 0, results: 0 });

  useEffect(() => {
    if (devMode) {
      setStats({ students: 30, exams: 2, results: 45 });
    } else {
      // TODO: load real data
    }
  }, [devMode]);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F4F7FC' }} contentContainerStyle={{ padding: 12 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Text style={{ fontSize: 20, fontWeight: '700' }}>Welcome, {teacher?.name || 'Teacher'}</Text>
        <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
          <Text style={{ color: '#fff', fontWeight: '700' }}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.widgetGrid}>
        <TeacherWidget title="My Profile" value="View/Edit" onPress={() => onNavigate('profile')} />
        <TeacherWidget title="My Classes" value={`${stats.students} Students`} onPress={() => { /* Can navigate to a student list */ }} />
        <TeacherWidget title="Exam Module" value={`${stats.exams} Exams`} onPress={() => onNavigate('exams')} />
        <TeacherWidget title="Result Module" value={`${stats.results} Results`} onPress={() => onNavigate('results')} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  logoutBtn: { backgroundColor: '#D0021B', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  widgetGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  widget: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 16, minWidth: '48%', flexBasis: '48%', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 5, elevation: 3, borderLeftWidth: 5, borderLeftColor: '#E67E22' },
  widgetTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  widgetValue: { fontSize: 28, fontWeight: 'bold', color: '#E67E22', marginVertical: 12 },
  widgetAction: { fontSize: 12, color: '#777', fontWeight: '600' },
});
