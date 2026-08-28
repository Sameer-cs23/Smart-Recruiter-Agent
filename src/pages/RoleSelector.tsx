/**
 * Smart Recruiter Agent - Technical Role Selector
 * 
 * Allows candidates to select from 3 primary software engineering tracks:
 * - Frontend Developer
 * - Backend Developer
 * - Full Stack Developer
 * 
 * Configures the 3-question session parameters and transitions to the live interview room.
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Code,
  Server,
  Layers,
  CheckCircle2,
  Clock,
  HelpCircle,
  PlayCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Target
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { JobRole } from '../types';

interface RoleOption {
  id: JobRole;
  title: string;
  badge: string;
  icon: React.ElementType;
  gradient: string;
  borderColor: string;
  description: string;
  coreTopics: string[];
  sampleQuestions: string[];
  evaluationFocus: string;
}

export const RoleSelector: React.FC = () => {
  const navigate = useNavigate();
  const { user, updateTargetRole } = useAuth();
  const [selectedRole, setSelectedRole] = useState<JobRole>(
    user?.targetRole || 'Frontend Developer'
  );

  const roleOptions: RoleOption[] = [
    {
      id: 'Frontend Developer',
      title: 'Frontend Developer',
      badge: 'Client & UI Architecture',
      icon: Code,
      gradient: 'from-purple-600/20 via-slate-900 to-indigo-950/40',
      borderColor: 'border-purple-500',
      description:
        'Focuses on modern UI reactivity, component state lifecycles, Virtual DOM reconciliation, Core Web Vitals, and CSS architecture.',
      coreTopics: [
        'React Virtual DOM & Diffing',
        'Core Web Vitals & Optimization',
        'State Management (Zustand/Redux)',
        'CSS Grid vs Flexbox Layouts',
        'Event Loop & Microtasks'
      ],
      sampleQuestions: [
        'How does React reconciliation optimize UI rendering?',
        'Techniques to improve LCP and minimize CLS?'
      ],
      evaluationFocus: 'Reactivity, DOM performance, component boundaries, and asynchronous rendering.'
    },
    {
      id: 'Backend Developer',
      title: 'Backend Developer',
      badge: 'APIs, Data & Scalability',
      icon: Server,
      gradient: 'from-indigo-600/20 via-slate-900 to-purple-950/40',
      borderColor: 'border-indigo-500',
      description:
        'Evaluates distributed systems concepts, RESTful API design, database indexing, caching strategies with Redis, and ACID concurrency.',
      coreTopics: [
        'REST Principles & Idempotency',
        'B-Tree Database Indexing',
        'Stateless JWT & Auth Security',
        'Redis Caching & Invalidation',
        'ACID Properties & Locking'
      ],
      sampleQuestions: [
        'Compare optimistic vs pessimistic database locking.',
        'How do B-Tree indexes speed up lookups at the expense of writes?'
      ],
      evaluationFocus: 'Stateless design, query complexity, caching trade-offs, and transaction integrity.'
    },
    {
      id: 'Full Stack Developer',
      title: 'Full Stack Developer',
      badge: 'End-to-End Architecture',
      icon: Layers,
      gradient: 'from-violet-600/20 via-slate-900 to-purple-950/40',
      borderColor: 'border-violet-500',
      description:
        'Assesses holistic web architecture spanning browser networking, secure API contracts, database modeling, and real-time communication protocols.',
      coreTopics: [
        'End-to-End Web Request Lifecycle',
        'Optimistic UI Updates & Error Rollbacks',
        'XSS, CSRF & SQLi Defense',
        'Relational vs Document Data Modeling',
        'WebSockets vs Server-Sent Events'
      ],
      sampleQuestions: [
        'Describe the complete lifecycle from DNS to browser Paint.',
        'How do you defend against XSS, CSRF, and SQL Injection?'
      ],
      evaluationFocus: 'End-to-end reliability, full-stack security patterns, and real-time streaming.'
    }
  ];

  const handleStartPractice = () => {
    updateTargetRole(selectedRole);
    navigate(`/interview?role=${encodeURIComponent(selectedRole)}`);
  };

  const activeRoleConfig = roleOptions.find((r) => r.id === selectedRole) || roleOptions[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-semibold border border-purple-500/30">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>Step 1: Choose Your Interview Specialization</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Select Practice Role Track
        </h1>
        <p className="text-sm text-slate-400 leading-relaxed">
          Each session delivers 3 randomized technical questions tailored to the chosen role.
          You will have 2 minutes per question with live AI heuristic feedback.
        </p>
      </div>

      {/* Role Selection Cards (3 Cards Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="role-selector-cards">
        {roleOptions.map((option) => {
          const isSelected = selectedRole === option.id;
          const Icon = option.icon;

          return (
            <div
              key={option.id}
              onClick={() => setSelectedRole(option.id)}
              className={`relative rounded-3xl p-6 transition-all duration-200 cursor-pointer border flex flex-col justify-between ${
                isSelected
                  ? `bg-gradient-to-b ${option.gradient} ${option.borderColor} ring-2 ring-purple-500/50 shadow-2xl shadow-purple-950/80 scale-[1.02]`
                  : 'bg-slate-900/80 border-slate-800 hover:border-purple-800/60 hover:bg-slate-900 shadow-xl'
              }`}
            >
              {/* Selected Badge Indicator */}
              {isSelected && (
                <div className="absolute top-4 right-4 flex items-center space-x-1 px-2.5 py-1 rounded-full bg-purple-600 text-white text-[11px] font-bold shadow-md">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Selected</span>
                </div>
              )}

              <div>
                {/* Icon & Title */}
                <div className="flex items-center space-x-3 mb-4">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      isSelected
                        ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/40'
                        : 'bg-slate-800 text-purple-400 border border-slate-700'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white">{option.title}</h3>
                    <span className="text-xs text-purple-400 font-medium">{option.badge}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 mb-5 leading-relaxed">
                  {option.description}
                </p>

                {/* Core Topics Checklist */}
                <div className="space-y-2 mb-6">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Syllabus & Core Topics:
                  </span>
                  <div className="space-y-1.5">
                    {option.coreTopics.map((topic, i) => (
                      <div key={i} className="flex items-center space-x-2 text-xs text-slate-300">
                        <Zap className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                        <span className="truncate">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Selection Trigger */}
              <button
                type="button"
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
                  isSelected
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-750'
                }`}
              >
                <span>{isSelected ? 'Track Selected' : 'Choose Track'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Session Preview & Launch Bar */}
      <div className="rounded-3xl bg-slate-900 border border-purple-800/40 p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-purple-600/20 text-purple-400 flex items-center justify-center">
                <Target className="w-4.5 h-4.5" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Session Plan: {activeRoleConfig.title}
              </h3>
            </div>
            <p className="text-xs text-slate-400">
              <strong className="text-slate-200">Evaluation Focus:</strong>{' '}
              {activeRoleConfig.evaluationFocus}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-2">
              <span className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
                <HelpCircle className="w-3.5 h-3.5 text-purple-400" />
                <span>3 Questions (Curated / Shuffled)</span>
              </span>
              <span className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
                <Clock className="w-3.5 h-3.5 text-indigo-400" />
                <span>2 Minutes / Question</span>
              </span>
              <span className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Live Heuristic Preview Enabled</span>
              </span>
            </div>
          </div>

          <div className="flex items-center">
            <button
              onClick={handleStartPractice}
              id="btn-begin-practice-session"
              className="w-full lg:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-violet-500 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-sm shadow-xl shadow-purple-600/30 flex items-center justify-center space-x-3 transition-all cursor-pointer hover:scale-105 active:scale-95"
            >
              <PlayCircle className="w-5 h-5 text-white" />
              <span>Begin Practice Session</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
