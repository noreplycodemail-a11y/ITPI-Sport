import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import FloatingPills from './components/common/FloatingPills';
import ScrollToTop from './components/common/ScrollToTop';
import ScrollToTopBar from './components/common/ScrollToTopBar';
import PageTransition from './components/common/PageTransition';

// Pages
import HomePage from './pages/HomePage';
import OriginPage from './pages/OriginPage';
import ChairmansMessagePage from './pages/ChairmansMessagePage';
import SecretarysMessagePage from './pages/SecretarysMessagePage';
import SportsRulesPage from './pages/SportsRulesPage';
import TournamentsHubPage from './pages/TournamentsHubPage';
import TournamentDetailPage from './pages/TournamentDetailPage';
import LucknowGuidePage from './pages/LucknowGuidePage';
import ContingentsPage from './pages/ContingentsPage';
import TimelinePage from './pages/TimelinePage';
import RegistrationPage from './pages/RegistrationPage';
import GuidelinesPage from './pages/GuidelinesPage';
import ContactPage from './pages/ContactPage';
import GalleryPage from './pages/GalleryPage';
import PublicationsPage from './pages/PublicationsPage';
import NationalOfficeBearersPage from './pages/NationalOfficeBearersPage';
import NationalSportsCommitteePage from './pages/NationalSportsCommitteePage';
import OrganisingCommitteePage from './pages/OrganisingCommitteePage';
import UpOrganisingCommitteePage from './pages/UpOrganisingCommitteePage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        {/* Persistent Sticky Navbar */}
        <Navbar />

        {/* Dynamic Route Pages */}
        <main className="flex-1">
          <PageTransition>
            <Routes>
              <Route path="/" element={<HomePage />} />
              
              {/* About ITPI & Leadership Routes */}
              <Route path="/about/origin" element={<OriginPage />} />
              <Route path="/origin" element={<OriginPage />} />
              <Route path="/about/chairmans-message" element={<ChairmansMessagePage />} />
              <Route path="/chairmans-message" element={<ChairmansMessagePage />} />
              <Route path="/about/secretarys-message" element={<SecretarysMessagePage />} />
              <Route path="/secretarys-message" element={<SecretarysMessagePage />} />

              
              {/* Team ITPI Routes */}
              <Route path="/team-itpi/national-office-bearers" element={<NationalOfficeBearersPage />} />
              <Route path="/team/national-office-bearers" element={<NationalOfficeBearersPage />} />
              <Route path="/national-office-bearers" element={<NationalOfficeBearersPage />} />
              <Route path="/team-itpi/national-sports-committee" element={<NationalSportsCommitteePage />} />
              <Route path="/team/national-sports-committee" element={<NationalSportsCommitteePage />} />
              <Route path="/national-sports-committee" element={<NationalSportsCommitteePage />} />
              <Route path="/team-itpi/organising-committee-uprc" element={<OrganisingCommitteePage />} />
              <Route path="/team-itpi/organising-committee-members" element={<UpOrganisingCommitteePage />} />
              <Route path="/team-itpi/up-chapter-members" element={<UpOrganisingCommitteePage />} />
              <Route path="/team/organising-committee" element={<OrganisingCommitteePage />} />
              <Route path="/organising-committee" element={<OrganisingCommitteePage />} />
              <Route path="/team-itpi" element={<NationalOfficeBearersPage />} />
              <Route path="/team" element={<NationalOfficeBearersPage />} />

              {/* Tournaments Hub & Dedicated Sport Pages */}
              <Route path="/tournaments" element={<TournamentsHubPage />} />
              <Route path="/tournaments/:sportId" element={<TournamentDetailPage />} />
              <Route path="/sports" element={<TournamentsHubPage />} />
              <Route path="/sports-rules" element={<SportsRulesPage />} />
              <Route path="/sports/rules" element={<SportsRulesPage />} />
              <Route path="/experience-lucknow" element={<LucknowGuidePage />} />
              <Route path="/experience_lucknow" element={<LucknowGuidePage />} />
              <Route path="/contingents" element={<ContingentsPage />} />
              <Route path="/state-contingents" element={<ContingentsPage />} />
              <Route path="/timeline" element={<TimelinePage />} />
              <Route path="/register" element={<RegistrationPage />} />
              <Route path="/guidelines" element={<GuidelinesPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/photos" element={<GalleryPage />} />
              <Route path="/publications" element={<PublicationsPage />} />
              <Route path="/resources" element={<PublicationsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </PageTransition>
        </main>

        {/* Persistent Footer */}
        <Footer />

        {/* Floating Side Action Pills */}
        <FloatingPills />

        {/* Floating Scroll To Top Bar & Progress Button */}
        <ScrollToTopBar />
      </div>
    </BrowserRouter>
  );
}
