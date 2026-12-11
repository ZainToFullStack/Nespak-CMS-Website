import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Briefcase, FileText, Mail, Settings, PanelsTopLeft } from 'lucide-react';

const navItems = [
  { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Manage Jobs', path: '/admin/jobs', icon: Briefcase },
  { name: 'Website Content', path: '/admin/content', icon: PanelsTopLeft },
  { name: 'Applications', path: '/admin/applications', icon: FileText },
  { name: 'Contact Messages', path: '/admin/contacts', icon: Mail },
  { name: 'Settings', path: '/admin/settings', icon: Settings },
];

interface AdminSidebarProps {
  isOpen: boolean;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ isOpen }) => {
  return (
    <aside className={`sticky top-0 hidden h-screen shrink-0 flex-col overflow-hidden border-r border-slate-200 bg-white shadow-sm transition-all duration-300 admin-dark:border-slate-800 admin-dark:bg-slate-900 lg:flex ${isOpen ? 'w-64' : 'w-20'}`}>
      <div className={`flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 transition-all duration-300 admin-dark:border-slate-800 ${isOpen ? 'px-6' : 'justify-center px-0'}`}>
        <img src="/nespak-logo.svg" alt="NESPAK emblem" className={`h-8 w-auto shrink-0 object-contain transition-all duration-300 ${isOpen ? 'max-w-14' : 'max-w-12'}`} />
        {isOpen && <div className="min-w-0">
          <h1 className="text-sm font-black uppercase leading-tight tracking-wider text-slate-900 admin-dark:text-white">NESPAK</h1>
          <p className="text-[9px] uppercase tracking-widest text-slate-500 admin-dark:text-slate-400">Admin Panel</p>
        </div>}
      </div>

      <nav className={`flex-1 space-y-1.5 overflow-y-auto py-6 transition-all duration-300 ${isOpen ? 'px-4' : 'px-3'}`}>
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            title={isOpen ? undefined : item.name}
            aria-label={item.name}
            className={({ isActive }) =>
              `flex items-center rounded-xl border py-3 text-sm font-semibold transition-all duration-300 ${isOpen ? 'gap-3 px-4' : 'justify-center px-0'} ${
                isActive
                  ? 'border-red-200 bg-red-50 text-red-700 admin-dark:border-red-900 admin-dark:bg-red-950/40 admin-dark:text-red-300'
                  : 'border-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-900 admin-dark:text-slate-400 admin-dark:hover:bg-slate-800 admin-dark:hover:text-white'
              }`
            }
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {isOpen && <span className="truncate">{item.name}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};
