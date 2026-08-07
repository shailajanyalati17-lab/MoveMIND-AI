import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { NotificationsModal } from './components/NotificationsModal';

import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { RouteOptimizerPage } from './pages/RouteOptimizerPage';
import { TrafficPredictionPage } from './pages/TrafficPredictionPage';
import { DelayPredictionPage } from './pages/DelayPredictionPage';
import { FleetManagementPage } from './pages/FleetManagementPage';
import { FleetOptimizationPage } from './pages/FleetOptimizationPage';
import { AIChatPage } from './pages/AIChatPage';
import { FuelCalculatorPage } from './pages/FuelCalculatorPage';
import { WeatherImpactPage } from './pages/WeatherImpactPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { SettingsPage } from './pages/SettingsPage';

import { LandingPage } from './pages/LandingPage';
import { ProfilePage } from './pages/ProfilePage';

// Protected App Layout wrapper
const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">Loading MoveMind AI Portal...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {/* Top Navbar */}
      <Navbar
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Global Notifications Modal */}
      <NotificationsModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
      />
    </div>
  );
};

export function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <LanguageProvider>
          <BrowserRouter>
            <Routes>
            <Route path="/login" element={<LoginPage />} />

            <Route
              path="/"
              element={
                <AppLayout>
                  <DashboardPage />
                </AppLayout>
              }
            />

            <Route
              path="/routes"
              element={
                <AppLayout>
                  <RouteOptimizerPage />
                </AppLayout>
              }
            />

            <Route
              path="/traffic"
              element={
                <AppLayout>
                  <TrafficPredictionPage />
                </AppLayout>
              }
            />

            <Route
              path="/delays"
              element={
                <AppLayout>
                  <DelayPredictionPage />
                </AppLayout>
              }
            />

            <Route
              path="/fleet"
              element={
                <AppLayout>
                  <FleetManagementPage />
                </AppLayout>
              }
            />

            <Route
              path="/fleet-ai"
              element={
                <AppLayout>
                  <FleetOptimizationPage />
                </AppLayout>
              }
            />

            <Route
              path="/chat"
              element={
                <AppLayout>
                  <AIChatPage />
                </AppLayout>
              }
            />

            <Route
              path="/fuel"
              element={
                <AppLayout>
                  <FuelCalculatorPage />
                </AppLayout>
              }
            />

            <Route
              path="/weather"
              element={
                <AppLayout>
                  <WeatherImpactPage />
                </AppLayout>
              }
            />

            <Route
              path="/analytics"
              element={
                <AppLayout>
                  <AnalyticsPage />
                </AppLayout>
              }
            />

            <Route path="/landing" element={<LandingPage />} />

            <Route
              path="/profile"
              element={
                <AppLayout>
                  <ProfilePage />
                </AppLayout>
              }
            />

            <Route
              path="/settings"
              element={
                <AppLayout>
                  <SettingsPage />
                </AppLayout>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  </AuthProvider>
);
}

export default App;

