import { Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Language } from '@/i18n/translations';

interface LanguageToggleProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: (key: 'english' | 'arabic' | 'languageToggle') => string;
}

export const LanguageToggle = ({ language, onLanguageChange, t }: LanguageToggleProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="flex items-center gap-2 px-3 py-2 text-navy-100 hover:text-white hover:bg-navy-700 transition-colors"
        >
          <Globe className="w-4 h-4" />
          <span className="text-sm font-medium">{t('languageToggle')}</span>
          <span className="text-xs opacity-70">
            {language === 'en' ? t('english') : t('arabic')}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[140px]">
        <DropdownMenuItem
          onClick={() => onLanguageChange('en')}
          className={`cursor-pointer ${language === 'en' ? 'bg-navy-50 text-navy-700' : ''}`}
        >
          <span className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-navy-600 text-white text-xs flex items-center justify-center font-bold">
              EN
            </span>
            {t('english')}
          </span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => onLanguageChange('ar')}
          className={`cursor-pointer ${language === 'ar' ? 'bg-navy-50 text-navy-700' : ''}`}
        >
          <span className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-navy-600 text-white text-xs flex items-center justify-center font-bold">
              ع
            </span>
            {t('arabic')}
          </span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageToggle;
