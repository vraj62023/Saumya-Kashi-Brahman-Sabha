import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';

// Layouts
import PublicLayout from './components/layouts/PublicLayout';
import AdminLayout from './components/layouts/AdminLayout';

// Public Pages
import Home from './pages/public/Home';
import Events from './pages/public/Events';
import Calendar from './pages/public/Calendar';
import Gallery from './pages/public/Gallery';
import Team from './pages/public/Team';
import Donation from './pages/public/Donation';
import Profile from './pages/public/Profile';
import About from './pages/public/About';
import VerifyCard from './pages/public/VerifyCard';

// Admin Pages
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import AnnouncementsManager from './pages/admin/AnnouncementsManager';
import EventsManager from './pages/admin/EventsManager';
import TeamManager from './pages/admin/TeamManager';
import GalleryManager from './pages/admin/GalleryManager';
import DevoteeList from './pages/admin/DevoteeList';
import SettingsManager from './pages/admin/SettingsManager';
import AboutManager from './pages/admin/AboutManager';
import AboutPreview from './pages/admin/AboutPreview';

// Intermediate wrapper to apply centering margins on inner pages only
const InnerPageWrapper = () => (
  <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 md:py-10 text-left">
    <Outlet />
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes under PublicLayout */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          
          {/* Apply max-width wrappers on secondary pages */}
          <Route element={<InnerPageWrapper />}>
            <Route path="events" element={<Events />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="team" element={<Team />} />
            <Route path="donation" element={<Donation />} />
            <Route path="profile" element={<Profile />} />
            <Route path="about" element={<About />} />
            <Route path="verify/:devoteeId" element={<VerifyCard />} />
          </Route>
        </Route>

        {/* Admin Login */}
        <Route path="/admin/login" element={<Login />} />

        {/* Protected Admin Routes under AdminLayout */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="announcements" element={<AnnouncementsManager />} />
          <Route path="events" element={<EventsManager />} />
          <Route path="team" element={<TeamManager />} />
          <Route path="gallery" element={<GalleryManager />} />
          <Route path="devotees" element={<DevoteeList />} />
          <Route path="settings" element={<SettingsManager />} />
          <Route path="about" element={<AboutManager />} />
          <Route path="about-preview" element={<AboutPreview />} />
        </Route>

        {/* Fallback redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
