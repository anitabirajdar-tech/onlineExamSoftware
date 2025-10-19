import { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, Alert, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

type Student = { id: string; name?: string; email?: string; profile?: string; age?: number };
type Exam = { id: string; title: string; date?: string; duration?: number };
type Result = { id: string; studentId: string; examId: string; score?: number };
type Practice = { id: string; title: string; link?: string };
type FAQ = { id: string; question: string; answer: string };

import StudentHeader from '../components/student/StudentHeader';
import ProfileCard from '../components/student/ProfileCard';
import ResultsPanel from '../components/student/ResultsPanel';
import ExamsPanel from '../components/student/ExamsPanel';
import PracticePanel from '../components/student/PracticePanel';
import FAQPanel from '../components/student/FAQPanel';

export default function StudentDashboard({ onClose }: { onClose?: () => void }) {
  const [devMode, setDevMode] = useState(!isSupabaseConfigured);
  const [student, setStudent] = useState<Student | null>(null);
  const [studentsMock, setStudentsMock] = useState<Student[]>([]);
  const [examsMock, setExamsMock] = useState<Exam[]>([]);
  const [resultsMock, setResultsMock] = useState<Result[]>([]);
  const [practicesMock, setPracticesMock] = useState<Practice[]>([]);
  const [faqsMock, setFaqsMock] = useState<FAQ[]>([]);
  const [notificationsMock, setNotificationsMock] = useState<{ id: string; message: string; date: string }[]>([]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState(''); // supabase only
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regAge, setRegAge] = useState('10');
  const [regAbacusLevel, setRegAbacusLevel] = useState<string | null>('Beginner');
  const [regVedicLevel, setRegVedicLevel] = useState<string | null>('Beginner');
  const [loading, setLoading] = useState(false);

  const [activeSection, setActiveSection] = useState<'login'|'register'|'dashboard'|'profile'|'results'|'exams'|'practice'|'faq'>('login');

  // exam subject filter: 'all' | 'abacus' | 'vedic'
  const [examSubject, setExamSubject] = useState<'all' | 'abacus' | 'vedic'>('all');

  // available level options
  const abacusLevels = ['Beginner', 'Level 1', 'Level 2', 'Level 3'];
  const vedicLevels = ['Beginner', 'Level 1', 'Level 2', 'Level 3'];

  // dev mocks include age
  useEffect(() => {
    if (devMode) {
      setStudentsMock([{ id: 's-stu-1', name: 'alice', email: 'alice@gmail.com', profile: 'Class 5', age: 10 }]);
      setExamsMock([{ id: 'e-1', title: 'Mathematics - Midterm', date: '2025-11-01', duration: 90 }]);
      setResultsMock([{ id: 'res-1', studentId: 's-stu-1', examId: 'e-1', score: 78 }]);
      setPracticesMock([{ id: 'p-1', title: 'Algebra Practice 1', link: 'https://example.com/practice/algebra1' }]);
      setFaqsMock([
        { id: 'f-1', question: 'Syllabus for Math?', answer: 'Algebra, Geometry, Arithmetic' },
        { id: 'f-2', question: 'How to register?', answer: 'Use the Registration tab.' },
      ]);
      setNotificationsMock([
        { id: 'n-1', message: 'Welcome to Online Comp!', date: '2025-10-01' },
        { id: 'n-2', message: 'New practice added: Algebra Practice 1', date: '2025-10-02' },
      ]);
      // expose dev-mode students to staff view (so StaffDashboard can read them)
      try { (globalThis as any).__DEV_STUDENTS__ = [{ id: 's-stu-1', name: 'alice', email: 'alice@gmail.com', profile: 'Class 5', age: 10, abacusLevel: 'Beginner', vedicLevel: 'Beginner' }]; } catch (e) {}
    }
  }, [devMode]);

  // keep global dev students in sync whenever studentsMock changes while in devMode
  useEffect(() => {
    if (!devMode) return;
    try { (globalThis as any).__DEV_STUDENTS__ = studentsMock; } catch (e) {}
  }, [studentsMock, devMode]);

  // Supabase initial check (unchanged)
  useEffect(() => {
    if (!isSupabaseConfigured) return;
    (async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user) {
          const { data } = await supabase.from<Student>('students').select('*').eq('email', user.email).limit(1).maybeSingle();
          if (data) setStudent(data);
          setActiveSection('dashboard');
        }
      } catch (e) {}
    })();
  }, []);

  async function studentLogin() {
    if (devMode) {
      const found = studentsMock.find(s => s.email === email);
      if (!found) return Alert.alert('Login failed', 'No local student with that email. Use Registration or enable Supabase.');
      setStudent(found);
      setActiveSection('dashboard');
      return;
    }
    if (!isSupabaseConfigured) return Alert.alert('Supabase not configured');
    setLoading(true);
    try {
      const res = await supabase.auth.signInWithPassword({ email, password });
      if (res.error) throw res.error;
      const { data } = await supabase.from<Student>('students').select('*').eq('email', email).limit(1).maybeSingle();
      if (data) setStudent(data);
      setActiveSection('dashboard');
    } catch (err: any) {
      Alert.alert('Login failed', err.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  async function studentRegister() {
    const ageNum = Number(regAge);
    if (!regEmail || !regName) return Alert.alert('Validation', 'Name and email required');
    if (!Number.isFinite(ageNum) || ageNum < 5 || ageNum > 15) return Alert.alert('Invalid age', 'Age must be between 5 and 15');
    if (devMode) {
      const s = { id: `s-${Date.now()}`, name: regName, email: regEmail, profile: '', age: ageNum, abacusLevel: regAbacusLevel, vedicLevel: regVedicLevel };
      setStudentsMock(prev => {
        const next = [...prev, s];
        // expose to staff view in dev mode
        try { (globalThis as any).__DEV_STUDENTS__ = next; } catch (e) {}
        return next;
      });
      setStudent(s);
      setActiveSection('dashboard');
      return;
    }
    if (!isSupabaseConfigured) return Alert.alert('Supabase not configured');
    setLoading(true);
    try {
      // Note: adjust column names in your Supabase table to match these fields
      const { data, error } = await supabase.from('students').insert([{ name: regName, email: regEmail, age: ageNum, abacus_level: regAbacusLevel, vedic_level: regVedicLevel }]).select().single();
      if (error) throw error;
      setStudent(data);
      setActiveSection('dashboard');
      Alert.alert('Registered', 'Student record created. Create auth user via server for login.');
    } catch (err: any) {
      Alert.alert('Registration failed', err.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  async function updateProfile(updates: { age?: number; profile?: string }) {
    if (!student) return;
    if (devMode) {
      setStudent({ ...student, ...updates });
      setStudentsMock(prev => prev.map(s => s.id === student.id ? { ...s, ...updates } : s));
      return;
    }
    if (!isSupabaseConfigured) return Alert.alert('Supabase not configured');
    setLoading(true);
    try {
      const { data, error } = await supabase.from('students').update(updates).eq('id', student.id).select().single();
      if (error) throw error;
      setStudent(data);
    } catch (err: any) {
      Alert.alert('Update failed', err.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  function loadResults() {
    if (devMode) return;
    // supabase loading left as TODO
  }

  function loadExams() {
    if (devMode) return;
    // supabase loading left as TODO
  }

  function startExam(id: string) {
    Alert.alert('Start exam', 'Exam flow placeholder — implement timed exam UI.');
  }

  function openPractice(link?: string) {
    Alert.alert('Open practice', link ?? 'No link provided');
  }

  function logout() {
    if (devMode) {
      setStudent(null);
      setActiveSection('login');
      return;
    }
    if (!isSupabaseConfigured) {
      setStudent(null);
      setActiveSection('login');
      return;
    }
    supabase.auth.signOut().then(() => {
      setStudent(null);
      setActiveSection('login');
    });
  }

  // widgets (local small components)
  function UpcomingExamsWidget({ exams }: { exams: Exam[] }) {
    const upcoming = exams.slice(0, 3);
    return (
      <View style={styles.widget}>
        <Text style={styles.widgetTitle}>Upcoming Exams</Text>
        {upcoming.length === 0 ? <Text style={styles.emptyText}>No upcoming exams</Text> : upcoming.map(e => (
          <View key={e.id} style={styles.widgetRow}>
            <Text style={styles.widgetItemTitle}>{e.title}</Text>
            <Text style={styles.widgetItemSub}>{e.date ?? 'TBA'}</Text>
          </View>
        ))}
      </View>
    );
  }

  function NotificationsWidget({ list }: { list: { id: string; message: string; date: string }[] }) {
    return (
      <View style={styles.widget}>
        <Text style={styles.widgetTitle}>Notifications</Text>
        {list.length === 0 ? <Text style={styles.emptyText}>No notifications</Text> : list.slice(0,4).map(n => (
          <View key={n.id} style={styles.widgetRow}>
            <Text style={styles.widgetItemTitle}>{n.message}</Text>
            <Text style={styles.widgetItemSub}>{n.date}</Text>
          </View>
        ))}
      </View>
    );
  }

  function PracticeProgressWidget({ count }: { count: number }) {
    return (
      <View style={styles.widget}>
        <Text style={styles.widgetTitle}>Practice</Text>
        <Text style={styles.practiceCount}>{count}</Text>
        <Text style={styles.widgetItemSub}>papers available</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.container}>
      {/* Back to Home */}
      {onClose && (
        <TouchableOpacity onPress={onClose} style={{ alignSelf: 'flex-start', marginBottom: 8 }}>
          <Text style={{ color: '#4A90E2' }}>{'←'} Home</Text>
        </TouchableOpacity>
      )}

      <Text style={styles.title}>Student Portal</Text>

      <View style={{ marginBottom: 16, flexDirection: 'row', justifyContent: 'space-between' }}>
        <Button title={devMode ? 'Dev Mode Active' : 'Supabase Mode'} onPress={() => setDevMode(d => !d)} color={devMode ? '#7ED321' : '#4A90E2'} />
        <Button title="Close" onPress={() => onClose && onClose()} color="#888" />
      </View>

      {!student ? (
        <>
          {activeSection === 'login' &&
            <View style={styles.card}>
              <Text style={styles.label}>Student Login</Text>
              <TextInput placeholder="email" value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" autoCapitalize="none" />
              <TextInput placeholder="password (supabase only)" value={password} onChangeText={setPassword} style={styles.input} secureTextEntry />
              <TouchableOpacity style={[styles.button, loading && styles.buttonDisabled]} onPress={studentLogin} disabled={loading}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Sign In</Text>}
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setActiveSection('register')} style={styles.linkButton}>
                <Text style={styles.linkButtonText}>Don't have an account? Register</Text>
              </TouchableOpacity>
            </View>
          }

          {activeSection === 'register' && (
            <View style={styles.card}>
              <Text style={styles.label}>Registration (Ages 5-15)</Text>
              <TextInput placeholder="Your Name" value={regName} onChangeText={setRegName} style={styles.input} />
              <TextInput placeholder="Your Email" value={regEmail} onChangeText={setRegEmail} style={styles.input} keyboardType="email-address" autoCapitalize="none" />
              <TextInput placeholder="Your Age" value={regAge} onChangeText={setRegAge} style={styles.input} keyboardType="numeric" />

              <Text style={{ fontWeight: '600', marginBottom: 8 }}>Choose Abacus Level</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 }}>
                {abacusLevels.map(l => (
                  <TouchableOpacity
                    key={l}
                    onPress={() => setRegAbacusLevel(l)}
                    style={{
                      paddingVertical: 8,
                      paddingHorizontal: 12,
                      borderRadius: 20,
                      marginRight: 8,
                      marginBottom: 8,
                      backgroundColor: regAbacusLevel === l ? '#4A90E2' : '#fff',
                      borderWidth: 1,
                      borderColor: regAbacusLevel === l ? '#4A90E2' : '#EAEAEA',
                    }}
                  >
                    <Text style={{ color: regAbacusLevel === l ? '#fff' : '#333' }}>{l}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={{ fontWeight: '600', marginBottom: 8 }}>Choose Vedic Math Level</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 }}>
                {vedicLevels.map(l => (
                  <TouchableOpacity
                    key={l}
                    onPress={() => setRegVedicLevel(l)}
                    style={{
                      paddingVertical: 8,
                      paddingHorizontal: 12,
                      borderRadius: 20,
                      marginRight: 8,
                      marginBottom: 8,
                      backgroundColor: regVedicLevel === l ? '#7ED321' : '#fff',
                      borderWidth: 1,
                      borderColor: regVedicLevel === l ? '#7ED321' : '#EAEAEA',
                    }}
                  >
                    <Text style={{ color: regVedicLevel === l ? '#fff' : '#333' }}>{l}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity style={[styles.button, loading && styles.buttonDisabled]} onPress={studentRegister} disabled={loading}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Register</Text>}
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setActiveSection('login')} style={styles.linkButton}>
                <Text style={styles.linkButtonText}>Already have an account? Login</Text>
              </TouchableOpacity>
            </View>
          )}
        </>
      ) : (
        <>
          <StudentHeader name={student.name} email={student.email} abacusLevel={(student as any).abacusLevel ?? (student as any).abacus_level} vedicLevel={(student as any).vedicLevel ?? (student as any).vedic_level} />

          <View style={styles.tabContainer}>
            {['dashboard','profile','results','exams','practice','faq'].map(sec => (
              <TouchableOpacity key={sec} onPress={() => { setActiveSection(sec as any); if (sec === 'results') loadResults(); if (sec === 'exams') loadExams(); }} style={[styles.tabBtn, activeSection === sec && styles.tabBtnActive]}>
                <Text style={activeSection === sec ? styles.tabTextActive : styles.tabText}>{sec.charAt(0).toUpperCase() + sec.slice(1)}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {activeSection === 'dashboard' && (
            <>
              <View style={{ flexDirection: 'row', gap: 12, marginBottom: 12 }}>
                {/* Layout will stack on small screens; gap is handled via margin below */}
              </View>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 }}>
                {/* Upcoming exams widget */}
                <View style={{ width: '100%', marginBottom: 12 }}>
                  <UpcomingExamsWidget exams={examsMock} />
                </View>
                {/* Notifications and Practice summary side-by-side on larger screens */}
                <View style={{ width: '48%', minWidth: 260, marginBottom: 12 }}>
                  <NotificationsWidget list={notificationsMock} />
                </View>
                <View style={{ width: '48%', minWidth: 260, marginBottom: 12 }}>
                  <PracticeProgressWidget count={practicesMock.length} />
                </View>
              </View>
            </>
          )}

          {activeSection === 'profile' && <ProfileCard student={student} onSave={updateProfile} />}

          {activeSection === 'results' && <ResultsPanel results={devMode ? resultsMock.filter(r => r.studentId === student.id) : resultsMock} exams={examsMock} />}

          {activeSection === 'exams' && (
            <>
              {/* Subject selector (optional) */}
              <View style={{ flexDirection: 'row', marginBottom: 12 }}>
                <TouchableOpacity onPress={() => setExamSubject('all')} style={[styles.tabBtn, examSubject === 'all' && styles.tabBtnActive]}>
                  <Text style={examSubject === 'all' ? styles.tabTextActive : styles.tabText}>All</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setExamSubject('abacus')} style={[styles.tabBtn, examSubject === 'abacus' && styles.tabBtnActive]}>
                  <Text style={examSubject === 'abacus' ? styles.tabTextActive : styles.tabText}>Abacus</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setExamSubject('vedic')} style={[styles.tabBtn, examSubject === 'vedic' && styles.tabBtnActive]}>
                  <Text style={examSubject === 'vedic' ? styles.tabTextActive : styles.tabText}>Vedic</Text>
                </TouchableOpacity>
              </View>

              {/* pass preferredLevel (if registered) and subject to ExamsPanel */}
              <ExamsPanel
                exams={examsMock}
                subject={examSubject}
                preferredLevel={
                  examSubject === 'abacus'
                    ? ((student as any)?.abacusLevel ?? (student as any)?.abacus_level ?? null)
                    : examSubject === 'vedic'
                    ? ((student as any)?.vedicLevel ?? (student as any)?.vedic_level ?? null)
                    : null
                }
                studentId={student?.id ?? null}
                onResult={(r) => {
                  // dev mode: append to local results for immediate visibility
                  if (devMode) {
                    setResultsMock(prev => [...prev, { id: r.id, studentId: r.studentId, examId: r.examId, score: r.score }]);
                  }
                }}
              />
            </>
          )}

          {activeSection === 'practice' && <PracticePanel items={practicesMock} onOpen={openPractice} />}

          {activeSection === 'faq' && <FAQPanel faqs={faqsMock} />}

          <TouchableOpacity onPress={logout} style={[styles.button, { backgroundColor: '#D0021B', marginTop: 16 }]}>
            <Text style={styles.buttonText}>Logout</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: { backgroundColor: '#F4F7FC' },
  container: { padding: 16, flex: 1 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, color: '#333', textAlign: 'center' },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 12, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  label: { fontWeight: 'bold', marginBottom: 12, color: '#4A90E2', fontSize: 18 },
  input: { borderWidth: 1, borderColor: '#EAEAEA', backgroundColor: '#F8F8F8', padding: 12, borderRadius: 8, marginBottom: 12, fontSize: 16 },
  button: { backgroundColor: '#4A90E2', padding: 14, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  buttonDisabled: { backgroundColor: '#AABBDD' },
  linkButton: { marginTop: 16, alignItems: 'center' },
  linkButtonText: { color: '#4A90E2', fontWeight: '500' },
  tabContainer: { flexDirection: 'row', marginVertical: 16, flexWrap: 'wrap' },
  tabBtn: { paddingVertical: 10, paddingHorizontal: 14, backgroundColor: '#fff', borderRadius: 20, marginRight: 8, marginBottom: 8, borderWidth: 1, borderColor: '#EAEAEA' },
  tabBtnActive: { backgroundColor: '#4A90E2', borderColor: '#4A90E2' },
  tabText: { color: '#555', fontWeight: '500' },
  tabTextActive: { color: '#fff' },
  widget: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  widgetTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#4A90E2',
    fontSize: 16,
  },
  widgetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  widgetItemTitle: {
    fontWeight: '500',
    fontSize: 14,
    color: '#333',
  },
  widgetItemSub: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  emptyText: {
    color: '#aaa',
    fontStyle: 'italic',
    textAlign: 'center',
    paddingVertical: 20,
  },
  practiceCount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4A90E2',
    textAlign: 'center',
    marginBottom: 4,
  },
});
