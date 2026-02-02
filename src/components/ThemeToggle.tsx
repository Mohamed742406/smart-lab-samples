import { Sun, Moon, Monitor } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type Theme = 'light' | 'dark' | 'system';

interface ThemeToggleProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  t: (key: string) => string;
}

export const ThemeToggle = ({ theme, onThemeChange, t }: ThemeToggleProps) => {
  const getIcon = () => {
    switch (theme) {
      case 'dark':
        return <Moon className="w-4 h-4" />;
      case 'system':
        return <Monitor className="w-4 h-4" />;
      default:
        return <Sun className="w-4 h-4" />;
    }
  };

  const getLabel = () => {
    switch (theme) {
      case 'dark':
        return t('dark');
      case 'system':
        return t('system');
      default:
        return t('light');
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-navy-700 hover:bg-navy-50 transition-colors dark:text-gray-300 dark:hover:text-white dark:hover:bg-navy-800"
        >
          {getIcon()}
          <span className="text-sm font-medium hidden sm:inline">{getLabel()}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[140px]">
        <DropdownMenuItem
          onClick={() => onThemeChange('light')}
          className={`cursor-pointer ${theme === 'light' ? 'bg-navy-50 text-navy-700 dark:bg-navy-800 dark:text-white' : ''}`}
        >
          <Sun className="w-4 h-4 mr-2" />
          {t('light')}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => onThemeChange('dark')}
          className={`cursor-pointer ${theme === 'dark' ? 'bg-navy-50 text-navy-700 dark:bg-navy-800 dark:text-white' : ''}`}
        >
          <Moon className="w-4 h-4 mr-2" />
          {t('dark')}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => onThemeChange('system')}
          className={`cursor-pointer ${theme === 'system' ? 'bg-navy-50 text-navy-700 dark:bg-navy-800 dark:text-white' : ''}`}
        >
          <Monitor className="w-4 h-4 mr-2" />
          {t('system')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ThemeToggle;
