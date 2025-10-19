import { useState, useEffect } from 'react';
import { Text, View, Platform, TouchableOpacity, StyleSheet, Image } from 'react-native';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';

import AdminDashboard from './src/screens/AdminDashboard';
import StudentDashboard from './src/screens/StudentDashboard';
import StaffDashboard from './src/screens/StaffDashboard';
import CoordinatorDashboard from './src/screens/CoordinatorDashboard';
import TeacherDashboard from './src/screens/TeacherDashboard';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

async function registerForPushNotificationsAsync() {
  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      alert('Failed to get push token for push notification!');
      return;
    }
    const projectId = Constants?.expoConfig?.extra?.eas?.projectId ?? Constants?.easConfig?.projectId;
    const pushTokenString = (await Notifications.getExpoPushTokenAsync({ projectId })).data;
    return pushTokenString;
  } else {
    // Don't show alert on web; caller will handle UI messaging
    return null;
  }
}

export default function App() {
  const [expoPushToken, setExpoPushToken] = useState('');
  const isWeb = Platform.OS === 'web';

  // show admin / student
  const [showAdmin, setShowAdmin] = useState(false);
  const [showStudent, setShowStudent] = useState(false);
  const [showStaff, setShowStaff] = useState(false);
  const [showCoordinator, setShowCoordinator] = useState(false);
  const [showTeacher, setShowTeacher] = useState(false);

  useEffect(() => {
    if (!isWeb) {
      registerForPushNotificationsAsync().then(token => setExpoPushToken(token ?? ''));
    } else {
      const hint = 'If Metro reports missing @expo/metro-runtime, run:\n  npx expo install @expo/metro-runtime@~3.2.3';
      console.warn(hint);
      setExpoPushToken('Push tokens unavailable on web. Run on a physical device to test notifications.');
    }
  }, []);

  // Home widget component
  function HomeCard({ title, subtitle, color, onPress }: { title: string; subtitle?: string; color: string; onPress: () => void }) {
    return (
      <TouchableOpacity style={[styles.card, { borderLeftColor: color }]} onPress={onPress}>
        <Text style={styles.cardTitle}>{title}</Text>
        {subtitle ? <Text style={styles.cardSub}>{subtitle}</Text> : null}
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.bg}>
      <View style={styles.container}>

        {/* Header widget */}
        <View style={styles.headerWidget}>
          <View style={styles.headerLeft}>
            <View style={styles.logoCircle}>
              {/* Optional: replace with <Image source={require('./assets/logo.png')} style={{width:36,height:36}} /> */}
              <Text style={styles.logoText}>SI</Text>
            </View>
          </View>
          <View style={styles.headerBody}>
            <Text style={styles.instituteName}>Shraddha Institute</Text>
            <Text style={styles.instituteSub}>Online Competition Software</Text>
          </View>
          <View style={styles.headerRight}>
            <Text style={styles.smallNote}>v1.0</Text>
          </View>
        </View>

        {/* Render dashboards */}
        {showAdmin ? (
          <View style={{ width: '100%', flex: 1 }}>
            <AdminDashboard onClose={() => setShowAdmin(false)} />
          </View>
        ) : showStudent ? (
          <View style={{ width: '100%', flex: 1 }}>
            <StudentDashboard onClose={() => setShowStudent(false)} />
          </View>
        ) : showStaff ? (
          <View style={{ width: '100%', flex: 1 }}>
            <StaffDashboard onClose={() => setShowStaff(false)} />
          </View>
        ) : showCoordinator ? (
          <View style={{ width: '100%', flex: 1 }}>
            <CoordinatorDashboard onClose={() => setShowCoordinator(false)} />
          </View>
        ) : showTeacher ? (
          <View style={{ width: '100%', flex: 1 }}>
            <TeacherDashboard onClose={() => setShowTeacher(false)} />
          </View>
        ) : (
          <>
            {/* Home widgets */}
            <View style={styles.widgetsContainer}>
              <View style={styles.widgetsRow}>
                <HomeCard title="Admin Dashboard" subtitle="Manage users, exams & results" color="#4A90E2" onPress={() => setShowAdmin(true)} />
                <HomeCard title="Student Portal" subtitle="Login, practice & take exams" color="#7ED321" onPress={() => setShowStudent(true)} />
              </View>
              <View style={styles.widgetsRow}>
                <HomeCard title="Staff Dashboard" subtitle="View participants & results" color="#F5A623" onPress={() => setShowStaff(true)} />
                <HomeCard title="Coordinator" subtitle="Manage assigned students" color="#9B59B6" onPress={() => setShowCoordinator(true)} />
              </View>
              <View style={styles.widgetsRow}>
                <HomeCard title="Teacher" subtitle="View class & student progress" color="#E67E22" onPress={() => setShowTeacher(true)} />
              </View>
            </View>

            <Text style={styles.infoText}>
              {isWeb ? 'Running on web — push tokens unavailable on web.' : 'Running on device — test notifications on a physical device.'}
            </Text>

            <Text style={styles.tokenText}>{expoPushToken}</Text>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#F4F7FC' },
  container: { flex: 1, alignItems: 'center', padding: 16, width: '100%' },

  /* Header widget styles */
  headerWidget: { width: '100%', backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 18, flexDirection: 'row', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 3 },
  headerLeft: { marginRight: 12 },
  logoCircle: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#4A90E2', alignItems: 'center', justifyContent: 'center' },
  logoText: { color: '#fff', fontWeight: '700', fontSize: 18 },
  headerBody: { flex: 1 },
  instituteName: { fontSize: 20, fontWeight: '700', color: '#222' },
  instituteSub: { fontSize: 13, color: '#666', marginTop: 4 },
  headerRight: { marginLeft: 8 },
  smallNote: { fontSize: 12, color: '#999' },

  // Widget layout styles
  widgetsContainer: {
    width: '100%',
    maxWidth: 1200, // Constrain max width for a cleaner look on large screens
  },
  widgetsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderLeftWidth: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    // Flex properties for a responsive 2-column grid
    width: '100%',
    ...(Platform.OS === 'web' ? {
      flexBasis: '48.5%',
      minWidth: 300,
    } : {
      minWidth: '100%', // Stack on native mobile by default
    }),
  },

  cardTitle: { fontSize: 18, fontWeight: '700', color: '#333' },
  cardSub: { marginTop: 6, color: '#666' },

  infoText: { color: '#555', marginTop: 8, textAlign: 'center' },
  tokenText: { color: '#888', marginTop: 8, fontSize: 12 },
});
