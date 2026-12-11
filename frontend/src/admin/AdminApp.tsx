import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AdminLayout } from './AdminLayout';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminManageJobs } from './pages/AdminManageJobs';
import { AdminApplications } from './pages/AdminApplications';
import { AdminContacts } from './pages/AdminContacts';
import { AdminSettings } from './pages/AdminSettings';
import { AdminContentManager } from './pages/AdminContentManager';
import { useAdminAuth } from './contextt/AdminAuthContext';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { token, isLoading } = useAdminAuth();

  if (isLoading) {
    return <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-900">Loading...</div>;
  }

  if (!token) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
};

export const AdminApp: React.FC = () => {
  return (
    <Routes>
      <Route path="login" element={<AdminLogin />} />
      
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="jobs" element={<AdminManageJobs />} />
        <Route path="applications" element={<AdminApplications />} />
        <Route path="contacts" element={<AdminContacts />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="content" element={<AdminContentManager />} />
      </Route>

      <Route path="*" element={<Navigate to="/admin/login" replace />} />
    </Routes>
  );
};
