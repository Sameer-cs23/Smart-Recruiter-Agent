/**
 * Smart Recruiter Agent - FYP Phase-I vs Phase-II Architecture Roadmap Modal
 * 
 * Specifically created for Final Year Project (FYP) project defense, presentations,
 * and academic reviewers to demonstrate scope boundaries.
 */

import React from 'react';
import {
  X,
  CheckCircle2,
  Clock,
  Cpu,
  Mic,
  FileText,
  Database,
  Lock,
  Calendar,
  Download,
  Sparkles,
  Layers
} from 'lucide-react';

interface FypRoadmapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FypRoadmapModal: React.FC<FypRoadmapModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-purple-800/60 rounded-2xl shadow-2xl text-slate-100 p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                FYP Project Architecture Matrix
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40">
                  FYP-I (50% Prototype) vs FYP-II
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Final Year Project specification for "Smart Recruiter Agent" system evaluation
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2-Column Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* FYP-I Completed Scope (50% Working Prototype) */}
          <div className="rounded-xl bg-slate-950/70 border border-emerald-500/40 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-emerald-300 text-sm uppercase tracking-wide">
                  FYP-I: Implemented (50% Working)
                </h3>
              </div>
              <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold">
                100% Completed
              </span>
            </div>

            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-400 font-bold">•</span>
                <div>
                  <strong className="text-white">Rule-Based AI Heuristic Engine:</strong> 4-tier weighting algorithm (Keywords 40%, Word Length 30%, Sentence Structure 20%, Bonus Lexicon 10%).
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-400 font-bold">•</span>
                <div>
                  <strong className="text-white">Authentication & Roles:</strong> LocalStorage account persistence with pre-seeded Admin and Candidate accounts with validation.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-400 font-bold">•</span>
                <div>
                  <strong className="text-white">Interactive Session Room:</strong> 2-minute dynamic countdown timer per question, live heuristic preview score meter, and keyboard shortcuts (Ctrl+Enter).
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-400 font-bold">•</span>
                <div>
                  <strong className="text-white">Multi-Role Support:</strong> Curated question banks for Frontend, Backend, and Full Stack software engineers.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-400 font-bold">•</span>
                <div>
                  <strong className="text-white">Visual Analytics:</strong> Recharts Radar chart (5 evaluation dimensions) and per-question score breakdown bars.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-400 font-bold">•</span>
                <div>
                  <strong className="text-white">Admin Dashboard:</strong> System-wide metrics, candidate score aggregation, and session history inspection.
                </div>
              </li>
            </ul>
          </div>

          {/* FYP-II Future Scope (Planned for Phase-II) */}
          <div className="rounded-xl bg-slate-950/70 border border-purple-500/40 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-purple-400" />
                <h3 className="font-bold text-purple-300 text-sm uppercase tracking-wide">
                  FYP-II: Future Roadmap
                </h3>
              </div>
              <span className="text-xs px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-semibold">
                Phase-II Target
              </span>
            </div>

            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <Mic className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Voice & Audio AI Input:</strong> Real-time Speech-to-Text (STT) and conversational Voice synthesis via WebRTC.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <FileText className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Resume Parsing (PDF NLP):</strong> Automatic candidate skill extraction and customized question generation based on CV.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Cpu className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">LLM / Real NLP Integration:</strong> Semantic embeddings and Google Gemini 2.0 Flash API for conversational nuances.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Database className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Cloud Database & Relational Schema:</strong> PostgreSQL / Firestore persistence replacing client-side localStorage.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Lock className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Enterprise JWT Security:</strong> HttpOnly secure cookie authorization, refresh token rotation, and bcrypt password hashing.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Recruiter Scheduling & PDF Export:</strong> Calendar invites, batch candidate scoring, and downloadable PDF report cards.
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Note */}
        <div className="bg-purple-950/40 border border-purple-800/40 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs text-purple-200">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>
              All current scoring, timing, charts, and feedback loops are 100% functional in this FYP-I build.
            </span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold cursor-pointer shadow-md transition-all"
          >
            Close Scope Matrix
          </button>
        </div>
      </div>
    </div>
  );
};
