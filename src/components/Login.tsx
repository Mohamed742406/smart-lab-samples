import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Moon, Sun, Globe } from 'lucide-react';

const Login = () => {
  const { login, language, setLanguage, theme, setTheme } = useApp();
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'technician' | 'engineer'>('technician');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!username || !password) {
      setError(language === 'ar' ? 'يرجى ملء جميع الحقول' : 'Please fill all fields');
      setLoading(false);
      return;
    }

    const success = await login(username, password, role);
    
    if (!success) {
      setError(language === 'ar' ? 'خطأ في تسجيل الدخول' : 'Login failed');
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header Controls */}
      <div className="absolute top-6 right-6 flex gap-3">
        {/* Language Toggle */}
        <button
          onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
          className="p-2.5 rounded-lg bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all"
          title="Language"
        >
          <Globe className="w-5 h-5 text-gray-700 dark:text-gray-300" />
        </button>
        
        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="p-2.5 rounded-lg bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all"
        >
          {theme === 'light' ? (
            <Moon className="w-5 h-5 text-gray-700" />
          ) : (
            <Sun className="w-5 h-5 text-amber-400" />
          )}
        </button>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md px-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 space-y-6">
          {/* Logo & Title */}
          <div className="text-center space-y-2">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-3xl font-bold text-white">ST</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {language === 'ar' ? 'مختبر التقنية الذكية' : 'Smart Tech Laboratory'}
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              {language === 'ar' ? 'نظام أرشفة العينات' : 'Sample Archiving System'}
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                {language === 'ar' ? 'اسم المستخدم / Username' : 'Username / اسم المستخدم'}
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={language === 'ar' ? 'أدخل اسم المستخدم' : 'Enter your username'}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 transition-all outline-none"
                disabled={loading}
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                {language === 'ar' ? 'كلمة المرور / Password' : 'Password / كلمة المرور'}
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={language === 'ar' ? 'أدخل كلمة المرور' : 'Enter your password'}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 transition-all outline-none"
                disabled={loading}
              />
            </div>

            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                {language === 'ar' ? 'الدور / Role' : 'Role / الدور'}
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as 'technician' | 'engineer')}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 transition-all outline-none"
                disabled={loading}
              >
                <option value="technician">{language === 'ar' ? 'فني / Technician' : 'Technician / فني'}</option>
                <option value="engineer">{language === 'ar' ? 'مهندس / Engineer' : 'Engineer / مهندس'}</option>
              </select>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <p className="text-sm text-red-600 dark:text-red-400 text-center">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 hover:bg-blue-700 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? '...' : (language === 'ar' ? 'تسجيل الدخول / Sign In' : 'Sign In / تسجيل الدخول')}
            </button>
          </form>

          {/* Demo Info */}
          <div className="text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {language === 'ar' ? 'تجريبي: أي اسم مستخدم وكلمة مرور' : 'Demo: Any username & password'}
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
          {language === 'ar' ? '© 2026 مختبر التقنية الذكية. جميع الحقوق محفوظة.' : '© 2026 Smart Tech Laboratory. All rights reserved.'}
        </p>
      </div>
    </div>
  );
};

export default Login;
