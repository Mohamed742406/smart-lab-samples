import { 
  PlusCircle, 
  ClipboardList, 
  FileText, 
  Settings, 
  LogOut, 
  Beaker,
  User,
  Archive
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { UserRole } from '@/types';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
  userRole: UserRole;
  userName: string;
  t: (key: string) => string;
  onLogout: () => void;
}

export const Sidebar = ({ activeView, onViewChange, userRole, userName, t, onLogout }: SidebarProps) => {
  const language = document.documentElement.lang as 'en' | 'ar';
  
  const navItems = [
    { id: 'add-sample', icon: PlusCircle, label: t('addSample'), roles: ['technician', 'engineer'] },
    { id: 'view-samples', icon: ClipboardList, label: t('viewSamples'), roles: ['technician', 'engineer'] },
    { id: 'reports-archive', icon: Archive, label: language === 'ar' ? 'أرشيف التقارير' : 'Reports Archive', roles: ['engineer'] },
    { id: 'reports', icon: FileText, label: t('reports'), roles: ['technician', 'engineer'] },
    { id: 'settings', icon: Settings, label: t('settings'), roles: ['technician', 'engineer'] },
  ];

  // Filter items based on user role
  const visibleItems = navItems.filter(item => item.roles.includes(userRole));

  return (
    <aside className="w-72 bg-navy-900 text-white flex flex-col h-full shadow-xl">
      {/* Logo Section */}
      <div className="p-6 border-b border-navy-700">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
            <Beaker className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white leading-tight">
              Smart Tech
            </h2>
            <p className="text-xs text-navy-300">
              Laboratory
            </p>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-navy-700">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-navy-800/50">
          <div className="w-10 h-10 rounded-full bg-navy-600 flex items-center justify-center">
            <User className="w-5 h-5 text-navy-200" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">
              {userName}
            </p>
            <p className="text-xs text-navy-300 capitalize">
              {userRole === 'technician' ? t('technician') : t('engineer')}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id || (item.id === 'view-samples' && activeView === 'create-report');
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-navy-600 text-white shadow-lg'
                  : 'text-navy-200 hover:bg-navy-800 hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-navy-400'}`} />
              <span>{item.label}</span>
              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-accent-gold" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-navy-700">
        <Button
          variant="ghost"
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-navy-200 hover:text-white hover:bg-navy-800 rounded-lg transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          <span>{t('logout')}</span>
        </Button>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-navy-700">
        <p className="text-xs text-navy-400 text-center">
          {t('poweredBy')}
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
