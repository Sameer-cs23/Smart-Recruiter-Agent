/**
 * Smart Recruiter Agent - Main Application Component
 * 
 * Final Year Project (FYP-I) Prototype: AI-Assisted Interview Practice System
 * 
 * Architecture & Routes:
 * - /login: Authentication Portal
 * - /register: Candidate Onboarding
 * - /dashboard: Performance Metrics, Progression Chart, and Recent Sessions
 * - /roles: Specialization Track Picker (Frontend, Backend, Full Stack)
 * - /interview: 3-Question Timed Interactive Room with Live AI Heuristic Scoring
 * - /results/:sessionId: Post-Interview Radar & Bar Evaluation Report
 * - /admin: Supervisor System Analytics & Candidate Directory
 * - /questions: Standardized Question Bank Explorer
 */

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { FypRoadmapModal } from './components/FypRoadmapModal';

import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { RoleSelector } from './pages/RoleSelector';
import { InterviewSessionRoom } from './pages/InterviewSession';
import { Results } from './pages/Results';
import { AdminDashboard } from './pages/AdminDashboard';
import { QuestionBankView } from './pages/QuestionBankView';

export default function App() {
  const [roadmapOpen, setRoadmapOpen] = useState(false);

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-purple-500 selection:text-white">
          {/* Top Sticky Navbar */}
          <Navbar onOpenRoadmap={() => setRoadmapOpen(true)} />

          {/* Main Routing Container */}
          <main className="flex-1">
            <Routes>
              {/* Public Authentication Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Protected Candidate Routes */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/roles"
                element={
                  <ProtectedRoute>
                    <RoleSelector />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/interview"
                element={
                  <ProtectedRoute>
                    <InterviewSessionRoom />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/results/:sessionId"
                element={
                  <ProtectedRoute>
                    <Results />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/questions"
                element={
                  <ProtectedRoute>
                    <QuestionBankView />
                  </ProtectedRoute>
                }
              />

              {/* Protected Admin Supervisor Route */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute requireAdmin={true}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Fallback & Root Route */}
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </main>

          {/* Global Footer */}
          <footer className="border-t border-slate-900 bg-slate-950/80 py-6 px-4 text-center text-xs text-slate-500">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
              <p>
                © 2026 <strong className="text-slate-400">Smart Recruiter Agent</strong> • Final Year Project Prototype (FYP-I)
              </p>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setRoadmapOpen(true)}
                  className="hover:text-purple-400 underline underline-offset-4 cursor-pointer"
                >
                  FYP-II Roadmap Scope
                </button>
                <span className="text-slate-700">|</span>
                <span>Rule-Based Heuristic AI Engine (v1.0)</span>
              </div>
            </div>
          </footer>

          {/* FYP-II Architecture Modal */}
          <FypRoadmapModal isOpen={roadmapOpen} onClose={() => setRoadmapOpen(false)} />
        </div>
      </Router>
    </AuthProvider>
  );
}
