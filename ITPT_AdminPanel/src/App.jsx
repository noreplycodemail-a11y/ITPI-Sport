import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { isAuthenticated } from './api/auth';

import AdminLayout from './components/layout/AdminLayout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ChapterNominationsPage from './pages/ChapterNominationsPage';
import IndividualDelegatesPage from './pages/IndividualDelegatesPage';
import ContactEnquiriesPage from './pages/ContactEnquiriesPage';
import RegisteredLeaders from './pages/RegisteredLeaders';
import GamesPage from './pages/GamesPage';

// Guard: redirect to /login if no token in localStorage
function ProtectedRoute({ children }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

// Guard: redirect logged-in users away from /login
function PublicRoute({ children }) {
  if (isAuthenticated()) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}

export default function App() {
  return (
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

        {/* Protected Admin Routes */}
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
          <Route path="leaders" element={<RegisteredLeaders />} />
          <Route path="games" element={<GamesPage />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}