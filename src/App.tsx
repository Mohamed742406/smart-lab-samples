import { useState } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { LoginScreen } from './components/LoginScreen';
import { Dashboard } from './components/Dashboard';
import { useLanguage } from './hooks/useLanguage';
import { useTheme } from './hooks/useTheme';
import type { UserRole } from './types';

function App() {
  const { language, isRTL, setLang, t } = useLanguage();
  const { theme, setTheme, isDark } = useTheme();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>('technician');
  const [userName, setUserName] = useState('');

  const handleLogin = (username: string, _password: string, role: UserRole) => {
    setUserRole(role);
    setUserName(username || (role === 'technician' ? 'Ahmed Hassan' : 'Eng. Sarah Khan'));
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole('technician');
    setUserName('');
  };

  return (
    <div className={isRTL ? 'rtl' : 'ltr'}>
      {isLoggedIn ? (
        <Dashboard
          userRole={userRole}
          userName={userName}
          language={language}
          onLanguageChange={setLang}
          theme={theme}
          onThemeChange={setTheme}
          isDark={isDark}
          onLogout={handleLogout}
          t={t as (key: string) => string}
        />
      ) : (
        <LoginScreen
          language={language}
          onLanguageChange={setLang}
          theme={theme}
          onThemeChange={setTheme}
          onLogin={handleLogin}
          t={t as (key: string) => string}
        />
      )}
      <Toaster position={isRTL ? 'top-left' : 'top-right'} />
    </div>
  );
}

export default App;
