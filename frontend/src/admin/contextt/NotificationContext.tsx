import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import toast from 'react-hot-toast';
import { useAdminAuth } from './AdminAuthContext';

const API_BASE_URL = 'http://localhost:4000';
const MUTE_KEY = 'nespak_admin_notifications_muted';
export interface AdminNotification { id: string; kind: 'application' | 'contact'; message: string; createdAt: string; read: boolean }
interface NotificationContextValue { notifications: AdminNotification[]; unreadCount: number; muted: boolean; setMuted: (muted: boolean) => void; markAsRead: (id?: string) => void; clearAll: () => void }
interface StatsResponse { message?: string; data?: { totalApplications?: number; totalContacts?: number } }
const NotificationContext = createContext<NotificationContextValue | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const { token } = useAdminAuth();
  const [notifications, setNotifications] = useState<AdminNotification[]>([]);
  const [muted, setMutedState] = useState(() => localStorage.getItem(MUTE_KEY) === 'true');
  const mutedRef = useRef(muted);
  const previousCounts = useRef<{ applications: number; contacts: number } | null>(null);

  const setMuted = useCallback((nextMuted: boolean) => {
    mutedRef.current = nextMuted; setMutedState(nextMuted); localStorage.setItem(MUTE_KEY, String(nextMuted));
  }, []);
  const markAsRead = useCallback((id?: string) => {
    setNotifications((current) => current.map((item) => (!id || item.id === id) ? { ...item, read: true } : item));
  }, []);
  const clearAll = useCallback(() => setNotifications([]), []);

  useEffect(() => {
    previousCounts.current = null;
    if (!token) return;
    let stopped = false;
    let timer: number | undefined;
    let controller: AbortController | undefined;

    const poll = async () => {
      controller = new AbortController();
      try {
        const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/stats`, { headers: { Authorization: `Bearer ${token}` }, signal: controller.signal });
        const result = await response.json().catch(() => ({})) as StatsResponse;
        if (!response.ok || typeof result.data?.totalApplications !== 'number' || typeof result.data?.totalContacts !== 'number') return;
        const counts = { applications: result.data.totalApplications, contacts: result.data.totalContacts };
        const previous = previousCounts.current;
        previousCounts.current = counts;
        if (previous) {
          const additions: AdminNotification[] = [];
          const applicationDelta = counts.applications - previous.applications;
          const contactDelta = counts.contacts - previous.contacts;
          if (applicationDelta > 0) additions.push({ id: `${Date.now()}-application`, kind: 'application', message: applicationDelta === 1 ? 'New job application received' : `${applicationDelta} new job applications received`, createdAt: new Date().toISOString(), read: false });
          if (contactDelta > 0) additions.push({ id: `${Date.now()}-contact`, kind: 'contact', message: contactDelta === 1 ? 'New contact message received' : `${contactDelta} new contact messages received`, createdAt: new Date().toISOString(), read: false });
          if (additions.length) {
            setNotifications((current) => [...additions, ...current].slice(0, 50));
            if (!mutedRef.current) {
              if (applicationDelta > 0) toast.success('New Job Application Received!');
              if (contactDelta > 0) toast.success('New Contact Message!');
            }
          }
        }
      } catch (error) {
        if (!(error instanceof DOMException && error.name === 'AbortError')) console.error('Admin notification polling failed.', error);
      } finally {
        if (!stopped) timer = window.setTimeout(() => void poll(), 15_000);
      }
    };
    void poll();
    return () => { stopped = true; if (timer) window.clearTimeout(timer); controller?.abort(); };
  }, [token]);

  const unreadCount = notifications.reduce((count, item) => count + (item.read ? 0 : 1), 0);
  const value = useMemo(() => ({ notifications, unreadCount, muted, setMuted, markAsRead, clearAll }), [notifications, unreadCount, muted, setMuted, markAsRead, clearAll]);
  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}

export function useAdminNotifications() {
  const context = useContext(NotificationContext);
  if (!context) throw new Error('useAdminNotifications must be used within a NotificationProvider');
  return context;
}
