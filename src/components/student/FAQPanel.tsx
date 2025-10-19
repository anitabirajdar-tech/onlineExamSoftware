import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function FAQPanel({ faqs }: { faqs: { id: string; question: string; answer: string }[] }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>FAQ / Syllabus</Text>
      <FlatList
        data={faqs}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.question}>{item.question}</Text>
            <Text style={styles.answer}>{item.answer}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No FAQs found.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 8, color: '#333' },
  row: { paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  question: { fontWeight: 'bold', fontSize: 16, color: '#333' },
  answer: { color: '#555', marginTop: 6, lineHeight: 22 },
  emptyText: { color: '#888', textAlign: 'center', marginTop: 20, fontStyle: 'italic' },
});
