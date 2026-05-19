/**
 * Mindful Minute - Main Application Component
 * 
 * Root component that sets up:
 * - Context providers
 * - Routing
 * - Modal management
 */

import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ModalProvider } from './context/ModalContext';
import { MindfulnessProvider } from './context/MindfulnessContext';
import ModalManager from './components/modals/ModalManager';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/layout/ProtectedRoute';
import LoadingSpinner from './components/ui/LoadingSpinner';
import AchievementListener from './components/modals/AchievementListener';

// Lazy loaded pages for code splitting
const LandingPage = lazy(() => import('./pages/LandingPage'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const MeditationPage = lazy(() => import('./pages/MeditationPage'));
const BreathingPage = lazy(() => import('./pages/BreathingPage'));
const JournalPage = lazy(() => import('./pages/JournalPage'));
const MoodHistoryPage = lazy(() => import('./pages/MoodHistoryPage'));
const AchievementsPage = lazy(() => import('./pages/AchievementsPage'));
const AdminPanel = lazy(() => import('./pages/AdminPanel'));

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <MindfulnessProvider>
          <ModalProvider>
            <Router>
              <Suspense fallback={<LoadingSpinner fullScreen />}>
                <Routes>
                  {/* Public routes */}
                  <Route path="/" element={<LandingPage />} />
                  
                  {/* Protected routes */}
                  <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/meditate" element={<MeditationPage />} />
                    <Route path="/breathe" element={<BreathingPage />} />
                    <Route path="/journal" element={<JournalPage />} />
                    <Route path="/mood-history" element={<MoodHistoryPage />} />
                    <Route path="/achievements" element={<AchievementsPage />} />
                  </Route>
                  
                  {/* Admin routes */}
                  <Route element={<ProtectedRoute adminOnly><Layout /></ProtectedRoute>}>
                    <Route path="/admin" element={<AdminPanel />} />
                  </Route>
                </Routes>
              </Suspense>
              
              {/* Global Modal Manager */}
              <ModalManager />
              
              {/* Achievement Listener */}
              <AchievementListener />
            </Router>
          </ModalProvider>
        </MindfulnessProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
