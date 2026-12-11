import { useState } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';
import { ChevronLeft, LogOut, UserRound } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { AdminSidebar } from './componentss/AdminSidebar';
import { NotificationBell } from './componentss/NotificationBell';
import { NotificationProvider } from './contextt/NotificationContext';
import { useAdminAuth } from './contextt/AdminAuthContext';

export function AdminLayout() {
  const navigate = useNavigate();
  const { admin, avatar, theme, logout } = useAdminAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const handleLogout = () => { logout(); toast.dismiss(); navigate('/admin/login'); };

  return <div className={`${theme === 'dark' ? 'dark' : ''} admin-theme-root min-h-screen bg-slate-50 text-slate-900 admin-dark:bg-slate-950 admin-dark:text-slate-100`}>
    <NotificationProvider>
      <div className="flex min-h-screen">
        <AdminSidebar isOpen={isSidebarOpen} />
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 shadow-sm sm:px-6 admin-dark:border-slate-800 admin-dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                aria-label={isSidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
                aria-expanded={isSidebarOpen}
                title={isSidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500 admin-dark:text-slate-300 admin-dark:hover:bg-slate-800 admin-dark:hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <h2 className="font-bold tracking-wide text-slate-900 admin-dark:text-white">NESPAK Administration</h2>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <NotificationBell />
              <div className="flex items-center gap-2 border-l border-slate-200 pl-3 admin-dark:border-slate-700 sm:pl-4">
                <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-red-200 bg-red-50 admin-dark:border-red-900 admin-dark:bg-red-950/50">
                  {avatar ? <img src={avatar} alt="" className="h-full w-full object-cover"/> : <UserRound className="h-4 w-4 text-red-700 admin-dark:text-red-300"/>}
                </div>
                <div className="hidden sm:block"><p className="text-xs font-bold text-slate-900 admin-dark:text-white">{admin?.name || 'Admin'}</p><p className="text-[10px] text-slate-500 admin-dark:text-slate-400">{admin?.email || 'Loading...'}</p></div>
              </div>
              <button type="button" onClick={handleLogout} className="rounded-lg bg-red-50 p-2 text-red-700 transition hover:bg-red-700 hover:text-white admin-dark:bg-red-950/50 admin-dark:text-red-300" title="Log out" aria-label="Log out"><LogOut className="h-4 w-4"/></button>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto scrollbar-hidden bg-slate-50 p-4 admin-dark:bg-slate-950 sm:p-6 lg:p-8"><Outlet /></main>
        </div>
      </div>
      <Toaster position="top-right" toastOptions={{ duration: 4500, style: { border: theme === 'dark' ? '1px solid #334155' : '1px solid #e2e8f0', background: theme === 'dark' ? '#0f172a' : '#ffffff', color: theme === 'dark' ? '#f8fafc' : '#0f172a' } }}/>
    </NotificationProvider>
  </div>;
}
