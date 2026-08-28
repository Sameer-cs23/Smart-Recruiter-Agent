/**
 * Smart Recruiter Agent - Admin Supervisor Dashboard
 * 
 * Administrative control panel displaying system metrics:
 * - Total Registered Users
 * - Total Completed Sessions
 * - Platform-Wide Average Score
 * - User Directory with session counts, roles, and status
 * - Session log inspector
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Users,
  Layers,
  TrendingUp,
  Award,
  Calendar,
  Eye,
  RefreshCw,
  Search,
  CheckCircle,
  Briefcase,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';
import { getUsers, getAllSessions, getPlatformMetrics, resetPlatformData } from '../utils/storage';
import { User, InterviewSession, PlatformMetrics } from '../types';

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [metrics, setMetrics] = useState<PlatformMetrics | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [sessions, setSessions] = useState<InterviewSession[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUserFilter, setSelectedUserFilter] = useState<string>('all');

  const loadData = () => {
    const m = getPlatformMetrics();
    const u = getUsers();
    const s = getAllSessions();
    setMetrics(m);
    setUsers(u);
    setSessions(s);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleResetData = () => {
    if (window.confirm('Reset all demo users and sessions back to initial seeded state?')) {
      resetPlatformData();
      loadData();
    }
  };

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      selectedUserFilter === 'all' || u.role === selectedUserFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-950/90 via-slate-900 to-indigo-950/90 border border-purple-800/40 p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  Supervisor Panel
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                System Administration & Analytics
              </h1>
              <p className="text-xs text-slate-400">
                FYP-I Prototype evaluation metrics, candidate logs, and test data management
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleResetData}
              title="Reset seeded mock records"
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-xs font-semibold text-slate-300 hover:text-white flex items-center space-x-1.5 cursor-pointer transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5 text-purple-400" />
              <span>Reset Data</span>
            </button>
            <button
              onClick={loadData}
              className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-md transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh Metrics</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Overview Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="rounded-2xl bg-slate-900 border border-purple-900/40 p-5 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Total Users
            </span>
            <Users className="w-4 h-4 text-purple-400" />
          </div>
          <span className="text-3xl font-extrabold text-white">
            {metrics?.totalUsers || users.length}
          </span>
          <p className="text-[11px] text-slate-400 mt-2">Active registered profiles</p>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-purple-900/40 p-5 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Total Sessions
            </span>
            <Layers className="w-4 h-4 text-indigo-400" />
          </div>
          <span className="text-3xl font-extrabold text-white">
            {metrics?.totalSessions || sessions.length}
          </span>
          <p className="text-[11px] text-slate-400 mt-2">Completed practice interviews</p>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-purple-900/40 p-5 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Platform Avg Score
            </span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="text-3xl font-extrabold text-white">
            {metrics?.averageScore || 0}{' '}
            <span className="text-xs font-normal text-slate-400">/ 100</span>
          </span>
          <p className="text-[11px] text-slate-400 mt-2">Heuristic system mean</p>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-purple-900/40 p-5 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Peak Score
            </span>
            <Award className="w-4 h-4 text-amber-400" />
          </div>
          <span className="text-3xl font-extrabold text-white">
            {metrics?.highestScore || 0}{' '}
            <span className="text-xs font-normal text-slate-400">/ 100</span>
          </span>
          <p className="text-[11px] text-slate-400 mt-2">Highest candidate record</p>
        </div>
      </div>

      {/* User Directory Table */}
      <div className="rounded-2xl bg-slate-900 border border-purple-900/40 p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-purple-400" />
            <h3 className="text-base font-bold text-white">Candidate & Evaluator Directory</h3>
          </div>

          <div className="flex items-center space-x-2">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search user name/email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white placeholder-slate-500 outline-none focus:border-purple-500"
              />
            </div>

            {/* Role Filter */}
            <select
              value={selectedUserFilter}
              onChange={(e) => setSelectedUserFilter(e.target.value)}
              className="px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-300 outline-none focus:border-purple-500"
            >
              <option value="all">All Roles</option>
              <option value="candidate">Candidates</option>
              <option value="admin">Administrators</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/60 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">Account Type</th>
                <th className="py-3 px-4">Target Track</th>
                <th className="py-3 px-4">Joined Date</th>
                <th className="py-3 px-4">Completed Sessions</th>
                <th className="py-3 px-4">Avg Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredUsers.map((u) => {
                const userSessions = sessions.filter((s) => s.userId === u.id);
                const userAvg =
                  userSessions.length > 0
                    ? Math.round(
                        userSessions.reduce((acc, s) => acc + s.overallScore, 0) / userSessions.length
                      )
                    : 0;

                return (
                  <tr key={u.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-7 h-7 rounded-lg bg-purple-600/30 text-purple-300 flex items-center justify-center font-bold text-xs">
                          {u.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-white">{u.name}</p>
                          <p className="text-[11px] text-slate-400">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          u.role === 'admin'
                            ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                            : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-300">
                      {u.targetRole || 'Not Selected'}
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 font-mono">
                      {userSessions.length} sessions
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-purple-300">
                      {userSessions.length > 0 ? `${userAvg} / 100` : '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
