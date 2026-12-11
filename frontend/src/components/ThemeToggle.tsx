import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

interface ThemeToggleProps {
  compact?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ compact = true }) => {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <button
      type="button"
      id="theme-mode-toggle"
      onClick={toggleTheme}
      title={theme === 'dark' ? t('lightMode') : t('darkMode')}
      aria-label={theme === 'dark' ? t('lightMode') : t('darkMode')}
      className="relative flex items-center justify-center h-8 w-8 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 text-slate-200 transition-all shadow-sm hover:scale-105 active:scale-95"
    >
      {theme === 'dark' ? (
        <Sun className="h-4 w-4 text-amber-400 animate-in spin-in-180 duration-300" />
      ) : (
        <Moon className="h-4 w-4 text-slate-900 animate-in spin-in-180 duration-300" />
      )}
    </button>
  );
};

