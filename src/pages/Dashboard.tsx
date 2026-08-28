/**
 * Smart Recruiter Agent - Candidate Performance Dashboard
 * 
 * Central hub displaying aggregate metrics, historical performance trends via Recharts,
 * recent interview session evaluations, and direct practice launch CTA.
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  PlayCircle,
  Award,
  BarChart3,
  TrendingUp,
  Clock,
  ChevronRight,
  Sparkles,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell
} from 'recharts';
import { useAuth } from '../hooks/useAuth';
import { getUserSessions } from '../utils/storage';
import { InterviewSession } from '../types';
import { MotivationQuote } from '../components/MotivationQuote';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [sessions, setSessions] = useState<InterviewSession[]>([]);

  useEffect(() => {
    if (user) {
      const userSessions = getUserSessions(user.id);
      setSessions(userSessions);
    }
  }, [user]);

  // Derived Metrics
  const totalSessions = sessions.length;
  const completedSessions = sessions.filter((s) => s.status === 'completed');
  
  const averageScore = completedSessions.length > 0
    ? Math.round(completedSessions.reduce((acc, s) => acc + s.overallScore, 0) / completedSessions.length)
    : 0;

  const bestScore = completedSessions.length > 0
    ? Math.max(...completedSessions.map((s) => s.overallScore))
    : 0;

  // Chart Data: session progression
  const chartData = [...completedSessions]
    .reverse()
    .map((sess, idx) => ({
      name: `Session ${idx + 1}`,
      score: sess.overallScore,
      role: sess.role,
      date: new Date(sess.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
    }));

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    if (score >= 60) return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
  };

  const getBarColor = (score: number) => {
    if (score >= 80) return '#10b981'; // emerald-500
    if (score >= 60) return '#f59e0b'; // amber-500
    return '#f43f5e'; // rose-500
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-900/90 via-indigo-900/80 to-slate-900 border border-purple-800/40 p-6 sm:p-8 shadow-2xl text-white">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40">
                Active Candidate Session
              </span>
              <span className="text-xs text-slate-300">
                Target: {user?.targetRole || 'Software Engineer'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Welcome back, {user?.name || 'Engineer'}!
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Sharpen your responses against our real-time heuristic scoring engine.
              Practice structured technical communication, keyword accuracy, and time management.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              onClick={() => navigate('/roles')}
              id="btn-dashboard-begin-practice"
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-violet-500 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-purple-600/30 flex items-center justify-center space-x-2.5 transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              <PlayCircle className="w-5 h-5 text-white" />
              <span>Begin Practice Session</span>
            </button>
          </div>
        </div>

        {/* Ambient background decoration */}
        <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* 3 Core Metric Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5" id="dashboard-stats-grid">
        {/* Card 1: Total Sessions */}
        <div className="rounded-2xl bg-slate-900/90 border border-purple-900/40 p-5 shadow-xl hover:border-purple-700/50 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Total Sessions
            </span>
            <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white">{totalSessions}</span>
            <span className="text-xs text-slate-400">interviews attempted</span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center text-xs text-slate-400">
            <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 mr-1.5" />
            <span>{completedSessions.length} sessions fully completed</span>
          </div>
        </div>

        {/* Card 2: Average Score */}
        <div className="rounded-2xl bg-slate-900/90 border border-purple-900/40 p-5 shadow-xl hover:border-purple-700/50 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Average Score
            </span>
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white">{averageScore}</span>
            <span className="text-xs font-semibold text-slate-400">/ 100</span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
            <span className="text-slate-400">Readiness Level:</span>
            <span
              className={`font-semibold px-2 py-0.5 rounded-full border ${getScoreColor(
                averageScore
              )}`}
            >
              {averageScore >= 80 ? 'Interview Ready' : averageScore >= 60 ? 'Developing' : 'Needs Work'}
            </span>
          </div>
        </div>

        {/* Card 3: Best Score */}
        <div className="rounded-2xl bg-slate-900/90 border border-purple-900/40 p-5 shadow-xl hover:border-purple-700/50 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Best Score
            </span>
            <div className="w-10 h-10 rounded-xl bg-violet-600/20 text-violet-400 border border-violet-500/30 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white">{bestScore}</span>
            <span className="text-xs font-semibold text-slate-400">/ 100 peak</span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center text-xs text-slate-400">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 mr-1.5" />
            <span>Calculated via 4-tier rubric engine</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid: Performance Chart + Motivation Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Performance Bar Chart */}
        <div className="lg:col-span-2 rounded-2xl bg-slate-900/90 border border-purple-900/40 p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-purple-600/20 text-purple-400 flex items-center justify-center">
                <BarChart3 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Performance Score History</h3>
                <p className="text-xs text-slate-400">
                  Progression across consecutive interview attempts
                </p>
              </div>
            </div>
            <span className="text-xs font-mono text-purple-400 bg-purple-950/80 px-2.5 py-1 rounded-lg border border-purple-800/40">
              Scale 0 - 100
            </span>
          </div>

          {chartData.length > 0 ? (
            <div className="h-64 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
                  <XAxis
                    dataKey="name"
                    stroke="#94a3b8"
                    fontSize={12}
                    tickLine={false}
                    axisLine={{ stroke: '#475569' }}
                  />
                  <YAxis
                    domain={[0, 100]}
                    stroke="#94a3b8"
                    fontSize={12}
                    tickLine={false}
                    axisLine={{ stroke: '#475569' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#7c3aed',
                      borderRadius: '0.75rem',
                      color: '#f8fafc',
                      fontSize: '12px',
                      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)'
                    }}
                    formatter={(val: any) => [`${val} Points`, 'Overall Score']}
                  />
                  <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={getBarColor(entry.score)} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-center p-6 border border-dashed border-slate-800 rounded-xl">
              <BarChart3 className="w-10 h-10 text-slate-600 mb-2" />
              <p className="text-sm font-semibold text-slate-300">No session data recorded yet</p>
              <p className="text-xs text-slate-500 max-w-xs mt-1">
                Complete your first 3-question interview session to see your performance graph.
              </p>
            </div>
          )}
        </div>

        {/* Right 1 Col: Motivation Quote Widget + Quick Role Overview */}
        <div className="space-y-6">
          <MotivationQuote />

          {/* Quick Target Role Card */}
          <div className="rounded-2xl bg-slate-900/90 border border-purple-900/40 p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Active Track
              </span>
              <Briefcase className="w-4 h-4 text-purple-400" />
            </div>
            <p className="text-lg font-bold text-white mb-1">
              {user?.targetRole || 'Frontend Developer'}
            </p>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Standard 3-question session featuring timed technical evaluation and keyword analysis.
            </p>
            <button
              onClick={() => navigate('/roles')}
              className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-xs font-semibold text-purple-300 hover:text-purple-200 flex items-center justify-center space-x-1.5 transition-all"
            >
              <span>Change Specialization</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Recent Sessions Table / List */}
      <div className="rounded-2xl bg-slate-900/90 border border-purple-900/40 p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600/20 text-indigo-400 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Recent Interview Sessions</h3>
              <p className="text-xs text-slate-400">
                Detailed breakdowns, scores, and question-by-question evaluations
              </p>
            </div>
          </div>
          {sessions.length > 0 && (
            <span className="text-xs text-slate-400 font-mono">
              Showing {sessions.length} sessions
            </span>
          )}
        </div>

        {sessions.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950/60 text-slate-400 uppercase font-semibold border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Role Track</th>
                  <th className="py-3 px-4">Date & Time</th>
                  <th className="py-3 px-4">Questions</th>
                  <th className="py-3 px-4">Duration</th>
                  <th className="py-3 px-4">AI Score</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {sessions.map((sess) => {
                  const minutes = Math.floor(sess.totalTimeSeconds / 60);
                  const seconds = sess.totalTimeSeconds % 60;
                  return (
                    <tr key={sess.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-4 font-semibold text-white flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-purple-500" />
                        {sess.role}
                      </td>
                      <td className="py-3.5 px-4 text-slate-400">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-slate-500" />
                          <span>{new Date(sess.date).toLocaleDateString()}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                          {sess.questions.length} questions
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-slate-400">
                        {minutes}m {seconds < 10 ? `0${seconds}` : seconds}s
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold border ${getScoreColor(
                            sess.overallScore
                          )}`}
                        >
                          {sess.overallScore} / 100
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => navigate(`/results/${sess.id}`)}
                          className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-purple-950/70 hover:bg-purple-900 border border-purple-700/60 text-purple-300 hover:text-white font-medium transition-all cursor-pointer"
                        >
                          <span>Review Feedback</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-10 px-4 border border-dashed border-slate-800 rounded-2xl">
            <AlertCircle className="w-10 h-10 text-purple-400 mx-auto mb-3" />
            <h4 className="text-sm font-bold text-white mb-1">No Practice Sessions Recorded</h4>
            <p className="text-xs text-slate-400 max-w-md mx-auto mb-5">
              You haven't completed any interview sessions yet. Choose your engineering specialization to start your first evaluated practice session!
            </p>
            <button
              onClick={() => navigate('/roles')}
              className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30 transition-all cursor-pointer"
            >
              Select Role & Begin Practice
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
