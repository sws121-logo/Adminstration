import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '../../contexts/AuthContext';
import { AdminProvider } from '../../contexts/AdminContext';
import { AdminLogin } from './AdminLogin';
import { AdminDashboard } from './AdminDashboard';

const AdminRoutes: React.FC = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <Routes>
      <Route 
        path="/admin/login" 
        element={user ? <Navigate to="/admin/dashboard" replace /> : <AdminLogin />} 
      />
      <Route 
        path="/admin/dashboard" 
        element={user ? <AdminDashboard /> : <Navigate to="/admin/login" replace />} 
      />
      <Route 
        path="/admin" 
        element={<Navigate to="/admin/dashboard" replace />} 
      />
    </Routes>
  );
};

export const AdminApp: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <AdminProvider>
          <AdminRoutes />
        </AdminProvider>
      </AuthProvider>
    </Router>
  );
};