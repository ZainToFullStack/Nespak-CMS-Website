import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export interface Admin { _id: string; name: string; email: string; role: string }
export type AdminTheme = 'light' | 'dark';
interface AdminAuthContextValue {
  admin: Admin | null;
  token: string | null;
  avatar: string | null;
  theme: AdminTheme;
  isLoading: boolean;
  login: (adminData: Admin, token: string) => void;
  logout: () => void;
  updateAvatar: (url: string | null) => void;
  setAdminTheme: (theme: AdminTheme) => void;
}

const TOKEN_KEY = 'nespak_admin_token';
const ADMIN_KEY = 'nespak_admin_data';
const AVATAR_KEY = 'nespak_admin_avatar';
const THEME_KEY = 'nespak_admin_theme';
const AdminAuthContext = createContext<AdminAuthContextValue | undefined>(undefined);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [theme, setTheme] = useState<AdminTheme>(() => localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const savedToken = localStorage.getItem(TOKEN_KEY);
      const savedAdmin = localStorage.getItem(ADMIN_KEY);
      const savedAvatar = localStorage.getItem(AVATAR_KEY);
      if (savedToken && savedAdmin) {
        const parsed: unknown = JSON.parse(savedAdmin);
        if (parsed && typeof parsed === 'object' && '_id' in parsed && 'name' in parsed && 'email' in parsed && 'role' in parsed) {
          setToken(savedToken); setAdmin(parsed as Admin); setAvatar(savedAvatar);
        } else { localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(ADMIN_KEY); }
      } else if (savedToken || savedAdmin) { localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(ADMIN_KEY); }
    } catch {
      localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(ADMIN_KEY); localStorage.removeItem(AVATAR_KEY);
    } finally { setIsLoading(false); }
  }, []);

  const login = useCallback((adminData: Admin, newToken: string) => {
    localStorage.setItem(TOKEN_KEY, newToken); localStorage.setItem(ADMIN_KEY, JSON.stringify(adminData));
    setAdmin(adminData); setToken(newToken);
    setAvatar(localStorage.getItem(AVATAR_KEY));
  }, []);
  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(ADMIN_KEY);
    setAdmin(null); setToken(null);
  }, []);
  const updateAvatar = useCallback((url: string | null) => {
    if (url) localStorage.setItem(AVATAR_KEY, url); else localStorage.removeItem(AVATAR_KEY);
    setAvatar(url);
  }, []);
  const setAdminTheme = useCallback((nextTheme: AdminTheme) => {
    localStorage.setItem(THEME_KEY, nextTheme); setTheme(nextTheme);
  }, []);

  const value = useMemo(() => ({ admin, token, avatar, theme, isLoading, login, logout, updateAvatar, setAdminTheme }), [admin, token, avatar, theme, isLoading, login, logout, updateAvatar, setAdminTheme]);
  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  return context;
}
