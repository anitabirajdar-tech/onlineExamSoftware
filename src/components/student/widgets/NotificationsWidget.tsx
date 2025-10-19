import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

type Notification = { id: string; message: string; date: string };

export default function NotificationsWidget({ notifications }: { notifications: Notification[] }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Notifications</Text>
      {notifications.length > 0 ? (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.notificationItem}>
              <Text style={styles.notificationMessage}>{item.message}</Text>
              <Text style={styles.notificationDate}>{item.date}</Text>
            </View>
          )}
        />
      ) : (
        <Text style={styles.emptyText}>No new notifications.</Text>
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
  notificationItem: {
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  notificationMessage: {
    fontSize: 14,
    color: '#555',
  },
  notificationDate: {
    fontSize: 12,
    color: '#AAA',
    marginTop: 4,
  },
  emptyText: {
    color: '#888',
    fontStyle: 'italic',
  },
});
