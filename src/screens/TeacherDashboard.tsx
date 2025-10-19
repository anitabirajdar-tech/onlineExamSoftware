import React, { useState } from 'react';
import { View } from 'react-native';
import { isSupabaseConfigured } from '../lib/supabaseClient';
import TeacherLogin from '../components/teacher/TeacherLogin';
import TeacherMain from '../components/teacher/TeacherMain';
import TeacherProfile from '../components/teacher/TeacherProfile';
import TeacherExams from '../components/teacher/TeacherExams';
import TeacherResults from '../components/teacher/TeacherResults';

export default function TeacherDashboard({ onClose }: { onClose?: () => void }) {
  const [devMode, setDevMode] = useState(!isSupabaseConfigured);
  // teacher object after login
  const [teacher, setTeacher] = useState<{ id: string; name?: string; email?: string } | null>(null);
  const [module, setModule] = useState<'login'|'main'|'profile'|'exams'|'results'>(teacher ? 'main' : 'login');

  function handleLogin(t: { id: string; name?: string; email?: string }) {
    setTeacher(t);
    setModule('main');
  }

  function handleLogout() {
    setTeacher(null);
    setModule('login');
    if (onClose) onClose();
  }

  // route modules
  return (
    <View style={{ flex: 1 }}>
      {module === 'login' && <TeacherLogin devMode={devMode} onLogin={handleLogin} onToggleDev={() => setDevMode(d=>!d)} onClose={onClose} />}
      {module === 'main' && <TeacherMain devMode={devMode} teacher={teacher} onNavigate={setModule} onLogout={handleLogout} />}
      {module === 'profile' && <TeacherProfile teacher={teacher} onBack={() => setModule('main')} />}
      {module === 'exams' && <TeacherExams devMode={devMode} onBack={() => setModule('main')} />}
      {module === 'results' && <TeacherResults devMode={devMode} onBack={() => setModule('main')} />}
    </View>
  );
}
