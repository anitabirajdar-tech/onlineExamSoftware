import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

type Exam = { id: string; title: string; date?: string };

export default function UpcomingExamsWidget({ exams }: { exams: Exam[] }) {
  const upcoming = exams.slice(0, 2); // Show the next 2 exams

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Upcoming Exams</Text>
      {upcoming.length > 0 ? (
        <FlatList
          data={upcoming}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.examItem}>
              <Text style={styles.examTitle}>{item.title}</Text>
              <Text style={styles.examDate}>{item.date ?? 'Date TBD'}</Text>
            </View>
          )}
        />
      ) : (
        <Text style={styles.emptyText}>No upcoming exams scheduled.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  examItem: {
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  examTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A90E2',
  },
  examDate: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  emptyText: {
    color: '#888',
    fontStyle: 'italic',
  },
});
