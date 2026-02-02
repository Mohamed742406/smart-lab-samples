import { useState } from 'react';
import { Beaker, User, Lock, Eye, EyeOff, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { LanguageToggle } from './LanguageToggle';
import { ThemeToggle } from './ThemeToggle';
import type { UserRole } from '@/types';
import type { Language } from '@/i18n/translations';

type Theme = 'light' | 'dark' | 'system';

interface LoginScreenProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  onLogin: (username: string, password: string, role: UserRole) => void;
  t: (key: string) => string;
}

export const LoginScreen = ({ 
  language, 
  onLanguageChange, 
  theme,
  onThemeChange,
  onLogin, 
  t 
}: LoginScreenProps) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('technician');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    onLogin(username, password, role);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 dark:from-gray-950 dark:via-navy-950 dark:to-navy-900 flex flex-col relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-navy-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-navy-400/10 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="w-full p-4 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-accent-gold" />
          <span className="text-white/80 text-sm font-medium">Smart Tech Lab v2.0</span>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onThemeChange={onThemeChange} t={t} />
          <LanguageToggle
            language={language}
            onLanguageChange={onLanguageChange}
            t={t as (key: 'english' | 'arabic' | 'languageToggle') => string}
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 relative z-10">
        <div className="w-full max-w-md">
          {/* Logo Section */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-white/10 backdrop-blur-sm mb-4 border border-white/20 shadow-2xl animate-float">
              <Beaker className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
              {t('loginTitle')}
            </h1>
            <p className="text-navy-200 text-lg">
              {t('loginSubtitle')}
            </p>
          </div>

          {/* Login Card */}
          <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20 dark:border-gray-700">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Username Field */}
              <div className="space-y-2">
                <Label htmlFor="username" className="text-navy-800 dark:text-gray-200 font-medium">
                  {t('username')}
                </Label>
                <div className={`relative transition-all duration-300 ${focusedField === 'username' ? 'transform scale-[1.02]' : ''}`}>
                  <User className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${language === 'ar' ? 'right-3' : 'left-3'} ${focusedField === 'username' ? 'text-navy-600' : 'text-navy-400'}`} />
                  <Input
                    id="username"
                    type="text"
                    placeholder={t('usernamePlaceholder')}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    onFocus={() => setFocusedField('username')}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full ${language === 'ar' ? 'pr-10' : 'pl-10'} py-3 h-12 border-navy-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:border-navy-500 focus:ring-navy-200 rounded-lg transition-all duration-300`}
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-navy-800 dark:text-gray-200 font-medium">
                  {t('password')}
                </Label>
                <div className={`relative transition-all duration-300 ${focusedField === 'password' ? 'transform scale-[1.02]' : ''}`}>
                  <Lock className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${language === 'ar' ? 'right-3' : 'left-3'} ${focusedField === 'password' ? 'text-navy-600' : 'text-navy-400'}`} />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={t('passwordPlaceholder')}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full ${language === 'ar' ? 'pr-10 pl-10' : 'pl-10 pr-10'} py-3 h-12 border-navy-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:border-navy-500 focus:ring-navy-200 rounded-lg transition-all duration-300`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={`absolute top-1/2 -translate-y-1/2 text-navy-400 hover:text-navy-600 dark:text-gray-400 dark:hover:text-gray-300 transition-colors ${language === 'ar' ? 'left-3' : 'right-3'}`}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Role Selection */}
              <div className="space-y-2">
                <Label htmlFor="role" className="text-navy-800 dark:text-gray-200 font-medium">
                  {t('role')}
                </Label>
                <Select value={role} onValueChange={(value) => setRole(value as UserRole)}>
                  <SelectTrigger className="w-full py-3 h-12 border-navy-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:border-navy-500 focus:ring-navy-200 rounded-lg">
                    <SelectValue placeholder={t('selectRole')} />
                  </SelectTrigger>
                  <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
                    <SelectItem value="technician" className="py-2 dark:text-gray-200 dark:focus:bg-navy-800">
                      {t('technician')}
                    </SelectItem>
                    <SelectItem value="engineer" className="py-2 dark:text-gray-200 dark:focus:bg-navy-800">
                      {t('engineer')}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Login Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-navy-600 hover:bg-navy-700 dark:bg-navy-500 dark:hover:bg-navy-600 text-white font-semibold py-3 h-12 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:transform hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    {language === 'ar' ? 'جاري تسجيل الدخول...' : 'Signing in...'}
                  </span>
                ) : (
                  t('loginButton')
                )}
              </Button>
            </form>

            {/* Demo Credentials */}
            <div className="mt-6 p-4 bg-navy-50 dark:bg-navy-900/50 rounded-lg border border-navy-100 dark:border-navy-800">
              <p className="text-sm text-navy-600 dark:text-navy-300 text-center">
                <span className="font-semibold">
                  {language === 'ar' ? 'بيانات تجريبية: ' : 'Demo: '}
                </span>
                {language === 'ar' 
                  ? 'أي اسم مستخدم وكلمة مرور' 
                  : 'Any username & password'}
              </p>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-8 text-center">
            <p className="text-navy-200 dark:text-gray-400 text-sm">
              {t('copyright')}
            </p>
          </footer>
        </div>
      </main>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default LoginScreen;
