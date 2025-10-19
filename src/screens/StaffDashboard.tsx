import React, { useState } from 'react';
import { View } from 'react-native';
import { isSupabaseConfigured } from '../lib/supabaseClient';
import StaffLogin from '../components/staff/StaffLogin';
import StaffMain from '../components/staff/StaffMain';
import StaffStudents from '../components/staff/StaffStudents';
import StaffExams from '../components/staff/StaffExams';
import StaffResults from '../components/staff/StaffResults';
import StaffFAQ from '../components/staff/StaffFAQ';

export default function StaffDashboard({ onClose }: { onClose?: () => void }) {
  const [devMode, setDevMode] = useState(!isSupabaseConfigured);
  const [staff, setStaff] = useState<{ id: string; name?: string; email?: string } | null>(null);
  const [module, setModule] = useState<'login'|'main'|'students'|'exams'|'results'|'faq'>(staff ? 'main' : 'login');

  function handleLogin(s: { id: string; name?: string; email?: string }) {
    setStaff(s);
    setModule('main');
  }
  function handleLogout() {
    setStaff(null);
    setModule('login');
    if (onClose) onClose();
  }

  return (
    <View style={{ flex: 1 }}>
      {module === 'login' && (
        <StaffLogin devMode={devMode} onLogin={handleLogin} onToggleDev={() => setDevMode(d => !d)} onClose={onClose} />
      )}
      {module === 'main' && (
        <StaffMain devMode={devMode} staff={staff} onNavigate={setModule} onLogout={handleLogout} />
      )}
      {module === 'students' && <StaffStudents devMode={devMode} onBack={() => setModule('main')} />}
      {module === 'exams' && <StaffExams devMode={devMode} onBack={() => setModule('main')} />}
      {module === 'results' && <StaffResults devMode={devMode} onBack={() => setModule('main')} />}
      {module === 'faq' && <StaffFAQ devMode={devMode} onBack={() => setModule('main')} />}
    </View>
  );
}
