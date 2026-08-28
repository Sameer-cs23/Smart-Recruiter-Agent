/**
 * Smart Recruiter Agent - Technical Question Bank Explorer
 * 
 * Interactive browser allowing candidates to explore all standardized questions,
 * target keywords, difficulty levels, and model answers across Frontend, Backend,
 * and Full Stack tracks.
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Search,
  Filter,
  Code,
  Server,
  Layers,
  Zap,
  PlayCircle,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { QUESTION_BANK } from '../data/questionBank';
import { JobRole } from '../types';

export const QuestionBankView: React.FC = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredQuestions = QUESTION_BANK.filter((q) => {
    const matchesRole = selectedRole === 'all' || q.role === selectedRole;
    const matchesSearch =
      q.questionText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.primaryKeywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesRole && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-950/90 via-slate-900 to-indigo-950/90 border border-purple-800/40 p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                Question Repository
              </span>
              <span className="text-xs text-slate-400">
                {QUESTION_BANK.length} Standardized Prompts
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Technical Interview Question Bank
            </h1>
            <p className="text-xs text-slate-300 mt-1">
              Examine question rubrics, primary heuristic keywords, and benchmark answers
            </p>
          </div>

          <button
            onClick={() => navigate('/roles')}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30 flex items-center space-x-2 cursor-pointer transition-all shrink-0"
          >
            <PlayCircle className="w-4 h-4" />
            <span>Launch Practice Session</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900 border border-purple-900/40 shadow-xl">
        {/* Role Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
          {['all', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer'].map((r) => (
            <button
              key={r}
              onClick={() => setSelectedRole(r)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedRole === r
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {r === 'all' ? 'All Roles' : r}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search keywords, topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 outline-none focus:border-purple-500"
          />
        </div>
      </div>

      {/* Questions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredQuestions.map((q) => (
          <div
            key={q.id}
            className="rounded-2xl bg-slate-900 border border-purple-900/40 p-6 shadow-xl space-y-4 hover:border-purple-700/60 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  {q.role}
                </span>
                <span className="text-[11px] font-medium text-slate-400">
                  {q.difficulty} Level
                </span>
              </div>

              <h3 className="text-base font-bold text-white mb-2 leading-snug">
                {q.questionText}
              </h3>

              <p className="text-xs text-slate-400 italic mb-4">
                Category: <strong className="text-slate-300">{q.category}</strong>
              </p>

              {/* Primary Keywords */}
              <div className="space-y-1.5 mb-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                  Core Keywords Evaluated (40% Weight):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {q.primaryKeywords.map((kw) => (
                    <span
                      key={kw}
                      className="text-[11px] px-2 py-0.5 rounded bg-slate-950 border border-purple-900/50 text-purple-300 font-medium"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bonus terms */}
              {q.bonusKeywords.length > 0 && (
                <div className="space-y-1.5 mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 block">
                    Bonus Vocabulary (10% Weight):
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {q.bonusKeywords.map((bw) => (
                      <span
                        key={bw}
                        className="text-[10px] px-2 py-0.5 rounded bg-amber-950/40 border border-amber-800/40 text-amber-300 font-medium"
                      >
                        {bw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Target: {q.minRecommendedWords}+ words</span>
              <button
                onClick={() => navigate(`/interview?role=${encodeURIComponent(q.role)}`)}
                className="text-purple-400 font-bold hover:text-purple-300 flex items-center gap-1 cursor-pointer"
              >
                <span>Practice this Track</span>
                <Zap className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
