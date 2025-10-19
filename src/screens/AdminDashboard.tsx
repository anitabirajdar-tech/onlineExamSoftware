import React, { useState } from 'react';
import { View } from 'react-native';
import { isSupabaseConfigured } from '../lib/supabaseClient';
import AdminLogin from '../components/admin/AdminLogin';
import AdminUserManagement from '../components/admin/AdminUserManagement';
import AdminStudentModule from '../components/admin/AdminStudentModule';
import AdminExamModule from '../components/admin/AdminExamModule';
import AdminResultModule from '../components/admin/AdminResultModule';
import AdminUserList from '../components/admin/AdminUserList'; // New component for user list

export default function AdminDashboard({ onClose }: { onClose?: () => void }) {
  const [devMode, setDevMode] = useState(!isSupabaseConfigured);
  const [admin, setAdmin] = useState<{ id: string; name?: string; email?: string } | null>(null);
  const [module, setModule] = useState<'login'|'users'|'students'|'exams'|'results'|'users_list'>(admin ? 'users' : 'login');

  function handleLogin(a: { id: string; name?: string; email?: string }) {
    setAdmin(a);
    setModule('users');
  }
  function handleLogout() {
    setAdmin(null);
    setModule('login');
    if (onClose) onClose();
  }

  return (
    <View style={{ flex: 1 }}>
      {module === 'login' && <AdminLogin devMode={devMode} onLogin={handleLogin} onToggleDev={() => setDevMode(d=>!d)} onClose={onClose} />}
      {module === 'users' && <AdminUserManagement devMode={devMode} onNavigate={setModule} onLogout={handleLogout} />}
      {module === 'users_list' && <AdminUserList devMode={devMode} onBack={() => setModule('users')} />}
      {module === 'students' && <AdminStudentModule devMode={devMode} onBack={() => setModule('users')} />}
      {module === 'exams' && <AdminExamModule devMode={devMode} onBack={() => setModule('users')} />}
      {module === 'results' && <AdminResultModule devMode={devMode} onBack={() => setModule('users')} />}
    </View>
  );
}
