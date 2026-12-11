import React, { createContext, useContext, useState, useEffect } from 'react';
import { ThemeMode, ContrastMode } from '../types';

interface ThemeContextValue {
  theme: ThemeMode;
  contrast: ContrastMode;
  toggleTheme: () => void;
  toggleContrast: () => void;
  setTheme: (mode: ThemeMode) => void;
  setContrast: (mode: ContrastMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('nespak-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [contrast, setContrastState] = useState<ContrastMode>(() => {
    const saved = localStorage.getItem('nespak-contrast');
    return saved === 'high' ? 'high' : 'normal';
  });

  useEffect(() => {
    localStorage.setItem('nespak-theme', theme);
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('nespak-contrast', contrast);
    const root = document.documentElement;
    if (contrast === 'high') {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
  }, [contrast]);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleContrast = () => {
    setContrastState((prev) => (prev === 'normal' ? 'high' : 'normal'));
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        contrast,
        toggleTheme,
        toggleContrast,
        setTheme: setThemeState,
        setContrast: setContrastState,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
