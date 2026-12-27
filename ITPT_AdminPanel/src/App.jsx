import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { isAuthenticated, getUser } from './api/auth';

import AdminLayout from './components/layout/AdminLayout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ChapterNominationsPage from './pages/ChapterNominationsPage';
import IndividualDelegatesPage from './pages/IndividualDelegatesPage';
import ContactEnquiriesPage from './pages/ContactEnquiriesPage';
import RegisteredLeaders from './pages/RegisteredLeaders';
import GamesPage from './pages/GamesPage';
import GameFormPage from './pages/GameFormPage';
import PlayersPage from './pages/PlayersPage';
import PlayerFormPage from './pages/PlayerFormPage';
import ProfilePage from './pages/ProfilePage';
import RegionsPage from './pages/RegionsPage';
import RegionFormPage from './pages/RegionFormPage';

const getDefaultPath = () =>
  getUser()?.role === 'Teamleader' ? '/players' : '/dashboard';

function ProtectedRoute({ children }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function AdminRoute({ children }) {
  if (getUser()?.role !== 'Admin') {
    return <Navigate to="/players" replace />;
  }
  return children;
}

function PublicRoute({ children }) {
  if (isAuthenticated()) {
    return <Navigate to={getDefaultPath()} replace />;
  }
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to={getDefaultPath()} replace />} />
          <Route path="dashboard" element={<AdminRoute><DashboardPage /></AdminRoute>} />
          <Route path="chapter-nominations" element={<AdminRoute><ChapterNominationsPage /></AdminRoute>} />
          <Route path="individual-delegates" element={<AdminRoute><IndividualDelegatesPage /></AdminRoute>} />
          <Route path="enquiries" element={<AdminRoute><ContactEnquiriesPage /></AdminRoute>} />
          <Route path="leaders" element={<AdminRoute><RegisteredLeaders /></AdminRoute>} />
          <Route path="games" element={<AdminRoute><GamesPage /></AdminRoute>} />
          <Route path="games/add" element={<AdminRoute><GameFormPage /></AdminRoute>} />
          <Route path="games/edit/:id" element={<AdminRoute><GameFormPage /></AdminRoute>} />
          <Route path="regions" element={<AdminRoute><RegionsPage /></AdminRoute>} />
          <Route path="regions/add" element={<AdminRoute><RegionFormPage /></AdminRoute>} />
          <Route path="regions/edit/:id" element={<AdminRoute><RegionFormPage /></AdminRoute>} />
          <Route path="players" element={<PlayersPage />} />
          <Route path="players/add" element={<PlayerFormPage />} />
          <Route path="players/edit/:id" element={<PlayerFormPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="change-password" element={<Navigate to="/profile" replace />} />
        </Route>

        <Route path="*" element={<Navigate to={getDefaultPath()} replace />} />
      </Routes>
    </BrowserRouter>
  );
}
