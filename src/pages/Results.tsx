/**
 * Smart Recruiter Agent - Interview Evaluation & Performance Results Page
 * 
 * Post-session breakdown featuring:
 * - Color-coded overall score badge
 * - Recharts Radar Chart (5 Evaluation Dimensions: Keyword Accuracy, Structural Depth, Sentence Flow, Technical Vocab, Conciseness)
 * - Recharts Bar Chart (Question-by-Question score comparison)
 * - Deep dive accordion per question (User's answer, Matched/Missing keywords, AI feedback, model reference)
 * - Confetti celebration on completion
 */

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  Award,
  BarChart3,
  Radar as RadarIcon,
  CheckCircle2,
  AlertCircle,
  Clock,
  RotateCcw,
  LayoutDashboard,
  Sparkles,
  Printer,
  ChevronDown,
  ChevronUp,
  FileText,
  Zap,
  ArrowRight,
  ShieldAlert,
  Layers
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell
} from 'recharts';
import { getSessionById } from '../utils/storage';
import { getQuestionById } from '../data/questionBank';
import { InterviewSession, QuestionAnswer } from '../types';
import { computeSessionAggregate } from '../engine/scoringEngine';

export const Results: React.FC = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();

  const [session, setSession] = useState<InterviewSession | null>(null);
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(0);
  const [activeVisualTab, setActiveVisualTab] = useState<'radar' | 'bar'>('radar');

  useEffect(() => {
    if (!sessionId) return;
    const found = getSessionById(sessionId);
    if (found) {
      setSession(found);

      // Trigger celebratory confetti if score is solid (>= 75)
      if (found.overallScore >= 75) {
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#7c3aed', '#6366f1', '#10b981', '#f59e0b']
          });
        } catch (e) {
          // ignore if canvas not supported
        }
      }
    }
  }, [sessionId]);

  if (!session) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-6 bg-slate-950 text-white">
        <div className="max-w-md w-full text-center space-y-4 bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
          <ShieldAlert className="w-12 h-12 text-purple-400 mx-auto" />
          <h2 className="text-xl font-bold">Session Not Found</h2>
          <p className="text-xs text-slate-400">
            The requested interview record could not be loaded from storage.
          </p>
          <Link
            to="/dashboard"
            className="inline-block px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold"
          >
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  // Aggregate evaluations
  const evaluations = session.questions.map((q) => q.evaluation);
  const aggregate = computeSessionAggregate(evaluations);

  // 1. Radar Chart Data (5 Evaluation Dimensions)
  const radarData = [
    { subject: 'Keyword Accuracy (40%)', score: aggregate.averageDimensions.keywordAccuracy, fullMark: 100 },
    { subject: 'Structural Depth (30%)', score: aggregate.averageDimensions.structuralDepth, fullMark: 100 },
    { subject: 'Sentence Flow (20%)', score: aggregate.averageDimensions.sentenceFlow, fullMark: 100 },
    { subject: 'Technical Vocab (10%)', score: aggregate.averageDimensions.technicalVocab, fullMark: 100 },
    { subject: 'Conciseness', score: aggregate.averageDimensions.conciseness, fullMark: 100 }
  ];

  // 2. Bar Chart Data (Score per question)
  const barData = session.questions.map((q, idx) => ({
    name: `Q${idx + 1}`,
    score: q.evaluation.overallScore,
    keywords: q.evaluation.keywordScore,
    category: q.category
  }));

  const getScoreBadge = (score: number) => {
    if (score >= 80) {
      return {
        bg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
        label: 'Strong Pass / Interview Ready',
        description: 'Demonstrated high technical fluency, correct vocabulary, and well-structured answers.'
      };
    }
    if (score >= 60) {
      return {
        bg: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
        label: 'Developing / Satisfactory',
        description: 'Good foundational grasp. Further practice on specific domain terms and trade-offs recommended.'
      };
    }
    return {
      bg: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
      label: 'Needs Substantial Practice',
      description: 'Review foundational keywords, deepen explanation length, and structure paragraphs.'
    };
  };

  const badge = getScoreBadge(session.overallScore);
  const minutes = Math.floor(session.totalTimeSeconds / 60);
  const seconds = session.totalTimeSeconds % 60;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8" id="results-page-container">
      {/* Top Header Card */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-950/80 via-slate-900 to-indigo-950/80 border border-purple-800/40 p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                Evaluation Report Card
              </span>
              <span className="text-xs text-slate-400">
                {new Date(session.date).toLocaleString()}
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              {session.role} Interview Assessment
            </h1>
            <p className="text-xs text-slate-300 mt-1">
              Candidate: <strong className="text-white">{session.userName}</strong> • {session.questions.length} Technical Questions Evaluated
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigate('/roles')}
              className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-md flex items-center space-x-1.5 cursor-pointer transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Practice Again</span>
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-200 text-xs font-bold flex items-center space-x-1.5 cursor-pointer transition-all"
            >
              <LayoutDashboard className="w-4 h-4 text-purple-400" />
              <span>Dashboard</span>
            </button>
            <button
              onClick={handlePrint}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer hidden sm:flex"
              title="Print / Save PDF Report"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Hero Score Badge + Score Components Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Overall Score Badge Card (5 Cols) */}
        <div className="lg:col-span-5 rounded-3xl bg-slate-900 border border-purple-900/40 p-6 sm:p-8 shadow-2xl flex flex-col justify-between text-center">
          <div>
            <div className="w-14 h-14 rounded-2xl bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center mx-auto mb-4">
              <Award className="w-7 h-7" />
            </div>

            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Overall AI Heuristic Rating
            </span>

            {/* Big Score Display */}
            <div className="my-4 flex items-baseline justify-center space-x-2">
              <span
                className={`text-6xl sm:text-7xl font-black ${
                  session.overallScore >= 80
                    ? 'text-emerald-400'
                    : session.overallScore >= 60
                    ? 'text-amber-400'
                    : 'text-rose-400'
                }`}
              >
                {session.overallScore}
              </span>
              <span className="text-xl font-bold text-slate-500">/ 100</span>
            </div>

            {/* Evaluation Status Tag */}
            <div
              className={`inline-block px-3.5 py-1.5 rounded-full border text-xs font-bold mb-3 ${badge.bg}`}
            >
              {badge.label}
            </div>

            <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
              {badge.description}
            </p>
          </div>

          {/* Session Meta Stats */}
          <div className="mt-6 pt-5 border-t border-slate-800 grid grid-cols-2 gap-3 text-left text-xs">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-400 block text-[11px]">Total Time Elapsed:</span>
              <span className="font-bold text-white font-mono">
                {minutes}m {seconds < 10 ? `0${seconds}` : seconds}s
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-400 block text-[11px]">Average Score:</span>
              <span className="font-bold text-purple-300 font-mono">
                {aggregate.overallScore} pts / question
              </span>
            </div>
          </div>
        </div>

        {/* Visual Analytics Hub (Radar & Bar Charts) (7 Cols) */}
        <div className="lg:col-span-7 rounded-3xl bg-slate-900 border border-purple-900/40 p-6 sm:p-8 shadow-2xl flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600/20 text-indigo-400 flex items-center justify-center">
                {activeVisualTab === 'radar' ? (
                  <RadarIcon className="w-4 h-4" />
                ) : (
                  <BarChart3 className="w-4 h-4" />
                )}
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Multi-Dimensional Evaluation</h3>
                <p className="text-[11px] text-slate-400">
                  {activeVisualTab === 'radar'
                    ? 'Radar distribution across 5 core competency axes'
                    : 'Individual question comparative performance'}
                </p>
              </div>
            </div>

            {/* Toggle Tabs */}
            <div className="flex items-center space-x-1 p-1 rounded-xl bg-slate-950 border border-slate-800">
              <button
                onClick={() => setActiveVisualTab('radar')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeVisualTab === 'radar'
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Radar Chart
              </button>
              <button
                onClick={() => setActiveVisualTab('bar')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeVisualTab === 'bar'
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Per-Question Bar
              </button>
            </div>
          </div>

          {/* Chart Display Container */}
          <div className="h-72 w-full pt-2">
            {activeVisualTab === 'radar' ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                  <PolarGrid stroke="#334155" />
                  <PolarAngleAxis dataKey="subject" stroke="#94a3b8" fontSize={11} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" fontSize={10} />
                  <Radar
                    name="Candidate Rating"
                    dataKey="score"
                    stroke="#a855f7"
                    fill="#7c3aed"
                    fillOpacity={0.5}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#7c3aed',
                      borderRadius: '0.75rem',
                      color: '#f8fafc',
                      fontSize: '12px'
                    }}
                    formatter={(val: any) => [`${val}%`, 'Proficiency']}
                  />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 15, right: 15, left: -15, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                  <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#7c3aed',
                      borderRadius: '0.75rem',
                      color: '#f8fafc',
                      fontSize: '12px'
                    }}
                    formatter={(val: any) => [`${val} Points`, 'Score']}
                  />
                  <Bar dataKey="score" fill="#7c3aed" radius={[6, 6, 0, 0]}>
                    {barData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.score >= 80 ? '#10b981' : entry.score >= 60 ? '#f59e0b' : '#f43f5e'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* Detailed Question-by-Question Evaluation Breakdown */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-bold text-white">
              Question-by-Question Deep Dive ({session.questions.length})
            </h3>
          </div>
          <span className="text-xs text-slate-400">Click to expand details</span>
        </div>

        <div className="space-y-4">
          {session.questions.map((qa, index) => {
            const isExpanded = expandedQuestion === index;
            const evalRes = qa.evaluation;
            const fullQ = getQuestionById(qa.questionId);

            return (
              <div
                key={qa.questionId || index}
                className="rounded-2xl bg-slate-900 border border-purple-900/40 overflow-hidden shadow-xl transition-all"
              >
                {/* Accordion Header */}
                <div
                  onClick={() => setExpandedQuestion(isExpanded ? null : index)}
                  className="p-5 flex items-center justify-between cursor-pointer hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-start sm:items-center space-x-3.5 pr-4">
                    <div className="w-8 h-8 rounded-xl bg-purple-600/20 text-purple-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                      Q{index + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-semibold text-purple-400 uppercase tracking-wider">
                          {qa.category}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          • {Math.floor(qa.timeSpentSeconds / 60)}m {qa.timeSpentSeconds % 60}s spent
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white leading-snug">
                        {qa.questionText}
                      </h4>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 shrink-0">
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full border ${
                        evalRes.overallScore >= 80
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                          : evalRes.overallScore >= 60
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                          : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                      }`}
                    >
                      {evalRes.overallScore} / 100
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </div>

                {/* Expanded Details Body */}
                {isExpanded && (
                  <div className="px-5 pb-6 pt-2 border-t border-slate-800/80 space-y-5 animate-in fade-in duration-200">
                    {/* User's Answer */}
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-1.5 flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-purple-400" />
                        <span>Candidate Submitted Answer ({evalRes.wordCount} words):</span>
                      </span>
                      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed font-sans">
                        {qa.userAnswer ? (
                          qa.userAnswer
                        ) : (
                          <span className="italic text-slate-500">
                            [No answer provided by candidate]
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Keywords Matched vs Missing */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Matched */}
                      <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-800/30 space-y-2">
                        <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Matched Technical Keywords ({evalRes.matchedKeywords.length})</span>
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {evalRes.matchedKeywords.length > 0 ? (
                            evalRes.matchedKeywords.map((kw) => (
                              <span
                                key={kw}
                                className="text-[11px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-medium"
                              >
                                ✓ {kw}
                              </span>
                            ))
                          ) : (
                            <span className="text-[11px] text-slate-500 italic">
                              No primary keywords detected
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Missing */}
                      <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-800/30 space-y-2">
                        <span className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
                          <span>Missing Key Concepts ({evalRes.missingKeywords.length})</span>
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {evalRes.missingKeywords.length > 0 ? (
                            evalRes.missingKeywords.map((kw) => (
                              <span
                                key={kw}
                                className="text-[11px] px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-medium"
                              >
                                ✕ {kw}
                              </span>
                            ))
                          ) : (
                            <span className="text-[11px] text-emerald-400 font-semibold">
                              All target keywords covered!
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* AI Feedback & Actionable Recommendations */}
                    <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-800/40 space-y-3">
                      <div className="flex items-center space-x-2">
                        <Sparkles className="w-4 h-4 text-purple-400" />
                        <h5 className="text-xs font-bold uppercase tracking-wider text-purple-300">
                          AI Evaluator Feedback:
                        </h5>
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed font-medium">
                        "{evalRes.feedbackText}"
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                        <div>
                          <strong className="text-emerald-400 block mb-1">Key Strengths:</strong>
                          <ul className="list-disc list-inside space-y-0.5 text-slate-300">
                            {evalRes.strengths.map((s, i) => (
                              <li key={i}>{s}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <strong className="text-amber-400 block mb-1">Areas for Growth:</strong>
                          <ul className="list-disc list-inside space-y-0.5 text-slate-300">
                            {evalRes.improvements.map((imp, i) => (
                              <li key={i}>{imp}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Model Answer Snippet */}
                    {fullQ?.sampleOptimalAnswer && (
                      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400 block">
                          Model Reference Answer (Recommended Articulation):
                        </span>
                        <p className="text-xs text-slate-400 leading-relaxed italic">
                          "{fullQ.sampleOptimalAnswer}"
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
