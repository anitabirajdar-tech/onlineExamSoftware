import React, { useState } from 'react';
import { View } from 'react-native';
import { isSupabaseConfigured } from '../lib/supabaseClient';
import CoordinatorLogin from '../components/coordinator/CoordinatorLogin';
import CoordinatorMain from '../components/coordinator/CoordinatorMain';
import CoordinatorStudents from '../components/coordinator/CoordinatorStudents';
import CoordinatorExams from '../components/coordinator/CoordinatorExams';
import CoordinatorResults from '../components/coordinator/CoordinatorResults';
import CoordinatorFAQ from '../components/coordinator/CoordinatorFAQ';

export default function CoordinatorDashboard({ onClose }: { onClose?: () => void }) {
  const [devMode, setDevMode] = useState(!isSupabaseConfigured);
  const [coordinator, setCoordinator] = useState<{ id: string; name?: string; email?: string } | null>(null);
  const [module, setModule] = useState<'login'|'main'|'students'|'exams'|'results'|'faq'>(coordinator ? 'main' : 'login');

  function handleLogin(c: { id: string; name?: string; email?: string }) {
    setCoordinator(c);
    setModule('main');
  }
  function handleLogout() {
    setCoordinator(null);
    setModule('login');
    if (onClose) onClose();
  }

  return (
    <View style={{ flex: 1 }}>
      {module === 'login' && (
        <CoordinatorLogin devMode={devMode} onLogin={handleLogin} onToggleDev={() => setDevMode(d => !d)} onClose={onClose} />
      )}
      {module === 'main' && (
        <CoordinatorMain devMode={devMode} coordinator={coordinator} onNavigate={setModule} onLogout={handleLogout} />
      )}
      {module === 'students' && <CoordinatorStudents devMode={devMode} onBack={() => setModule('main')} />}
      {module === 'exams' && <CoordinatorExams devMode={devMode} onBack={() => setModule('main')} />}
      {module === 'results' && <CoordinatorResults devMode={devMode} onBack={() => setModule('main')} />}
      {module === 'faq' && <CoordinatorFAQ devMode={devMode} onBack={() => setModule('main')} />}
    </View>
  );
}
