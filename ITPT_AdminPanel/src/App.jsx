import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AdminAuthProvider, useAdminAuth } from './context/AdminAuthContext';
import { RegistrationsProvider } from './context/RegistrationsContext';

import AdminLayout from './components/layout/AdminLayout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ChapterNominationsPage from './pages/ChapterNominationsPage';
import IndividualDelegatesPage from './pages/IndividualDelegatesPage';
import ContactEnquiriesPage from './pages/ContactEnquiriesPage';

// Protected Route Wrapper
function ProtectedRoute({ children }) {
  const { isAuthenticated, authLoading } = useAdminAuth();

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] text-slate-600 text-sm font-semibold">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-[#0f3d8c] border-t-transparent rounded-full animate-spin" />
          <span>Verifying session...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

// Redirect already-authenticated admins away from /login
function PublicRoute({ children }) {
  const { isAuthenticated, authLoading } = useAdminAuth();

  if (authLoading) {
    return null;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}

export default function App() {
  return (
    <AdminAuthProvider>
      <RegistrationsProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Auth Route */}
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <LoginPage />
                </PublicRoute>
              }
            />

            {/* Protected Admin Routes: Dashboard, Chapter Nominations, Individual Delegates & Contact Enquiries */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="chapter-nominations" element={<ChapterNominationsPage />} />
              <Route path="individual-delegates" element={<IndividualDelegatesPage />} />
              <Route path="enquiries" element={<ContactEnquiriesPage />} />
            </Route>

            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </RegistrationsProvider>
    </AdminAuthProvider>
  );
}
