import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CitySearchModal } from './components/CitySearchModal';
import { ShareCardModal } from './components/ShareCardModal';
import { ChatDrawer } from './components/ChatDrawer';

// Pages
import { HomePage } from './pages/HomePage';
import { AirQualityPage } from './pages/AirQualityPage';
import { AIPlannerPage } from './pages/AIPlannerPage';
import { AIChatPage } from './pages/AIChatPage';
import { DailyActionsPage } from './pages/DailyActionsPage';
import { HealthGuidePage } from './pages/HealthGuidePage';

export function App() {
  return (
    <Router>
      <AppProvider>
        <div className="min-h-screen flex flex-col bg-[#F9F9FB] text-[#17191C] selection:bg-[#C7B5D9] selection:text-[#17191C]">
          {/* Main Top Navigation */}
          <Navbar />

          {/* Main Content Area — Responsive Padding across Mobile (px-3 sm:px-6 lg:px-8) */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 pt-4 sm:pt-8">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/air-quality" element={<AirQualityPage />} />
              <Route path="/planner" element={<AIPlannerPage />} />
              <Route path="/assistant" element={<AIChatPage />} />
              <Route path="/actions" element={<DailyActionsPage />} />
              <Route path="/health" element={<HealthGuidePage />} />
              {/* Redirect legacy /profile to home */}
              <Route path="/profile" element={<Navigate to="/" replace />} />
              {/* Redirect legacy /learn to /air-quality */}
              <Route path="/learn" element={<Navigate to="/air-quality" replace />} />
            </Routes>
          </main>

          {/* Footer */}
          <Footer />

          {/* Shared Global Modals & Drawers */}
          <CitySearchModal />
          <ShareCardModal />
          <ChatDrawer />
        </div>
      </AppProvider>
    </Router>
  );
}

export default App;
