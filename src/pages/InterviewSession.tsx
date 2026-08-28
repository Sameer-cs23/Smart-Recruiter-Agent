/**
 * Smart Recruiter Agent - Active Interview Session Room
 * 
 * Interactive candidate practice environment featuring:
 * - 3 standardized technical interview questions per chosen track
 * - 2-minute countdown timer per question with visual SVG circular/bar gauge and warning alerts
 * - Stepper progress bar
 * - Target keyword chips display
 * - Real-time AI Heuristic Scoring preview meter (40% Keywords, 30% Length, 20% Structure, 10% Bonus)
 * - Word counter & character threshold indicator
 * - Keyboard shortcut support (Ctrl + Enter / Cmd + Enter to advance)
 * - Complete session evaluation saving to LocalStorage
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Timer,
  AlertCircle,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  BarChart2,
  FileText,
  CornerDownLeft,
  X,
  Clock,
  Eye,
  Zap,
  Info,
  Flame,
  Award
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { getQuestionsForRole, QUESTION_BANK } from '../data/questionBank';
import { evaluateCandidateAnswer } from '../engine/scoringEngine';
import { saveSession } from '../utils/storage';
import { Question, QuestionAnswer, JobRole, InterviewSession } from '../types';

const TIMER_SECONDS_PER_QUESTION = 120; // 2 minutes

export const InterviewSessionRoom: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();

  const roleParam = (searchParams.get('role') as JobRole) || user?.targetRole || 'Frontend Developer';

  // Questions State
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [questionTimes, setQuestionTimes] = useState<Record<number, number>>({});

  // Timer State
  const [timeLeft, setTimeLeft] = useState<number>(TIMER_SECONDS_PER_QUESTION);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(true);
  const [sessionStartTime] = useState<number>(() => Date.now());

  // UI States
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showExitModal, setShowExitModal] = useState<boolean>(false);
  const [showTips, setShowTips] = useState<boolean>(true);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Initialize Questions on mount
  useEffect(() => {
    const selected = getQuestionsForRole(roleParam, 3);
    if (selected.length === 0) {
      // Fallback to top 3 in question bank
      setQuestions(QUESTION_BANK.slice(0, 3));
    } else {
      setQuestions(selected);
    }
  }, [roleParam]);

  // Current Question Object
  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = answers[currentQuestionIndex] || '';

  // Calculate live preview evaluation
  const liveEvaluation = React.useMemo(() => {
    if (!currentQuestion) return null;
    return evaluateCandidateAnswer(currentAnswer, currentQuestion);
  }, [currentAnswer, currentQuestion]);

  // Focus textarea when question changes
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [currentQuestionIndex]);

  // Handle countdown timer tick
  useEffect(() => {
    if (!isTimerRunning) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Timer expired for this question
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isTimerRunning]);

  // Advance or Complete Session Handler
  const handleNextQuestion = useCallback(() => {
    if (!currentQuestion) return;

    // Record time spent on this question
    const timeSpent = TIMER_SECONDS_PER_QUESTION - timeLeft;
    setQuestionTimes((prev) => ({ ...prev, [currentQuestionIndex]: timeSpent }));

    if (currentQuestionIndex < questions.length - 1) {
      // Advance to next question
      setCurrentQuestionIndex((prev) => prev + 1);
      setTimeLeft(TIMER_SECONDS_PER_QUESTION);
    } else {
      // Complete entire session & save evaluation
      handleFinalizeSession();
    }
  }, [currentQuestion, currentQuestionIndex, questions.length, timeLeft]);

  // Finalize Session, score all answers, save to storage, and redirect to Results page
  const handleFinalizeSession = () => {
    setIsSubmitting(true);

    const questionAnswers: QuestionAnswer[] = questions.map((q, idx) => {
      const ans = answers[idx] || '';
      const spent = questionTimes[idx] || (idx === currentQuestionIndex ? TIMER_SECONDS_PER_QUESTION - timeLeft : 60);
      const evalResult = evaluateCandidateAnswer(ans, q);
      return {
        questionId: q.id,
        questionText: q.questionText,
        category: q.category,
        userAnswer: ans,
        timeSpentSeconds: spent,
        evaluation: evalResult
      };
    });

    const overallScore = Math.round(
      questionAnswers.reduce((acc, qa) => acc + qa.evaluation.overallScore, 0) / (questionAnswers.length || 1)
    );

    const totalSeconds = Math.round((Date.now() - sessionStartTime) / 1000);

    const newSession: InterviewSession = {
      id: `sess-${Date.now()}`,
      userId: user?.id || 'usr-cand-01',
      userName: user?.name || 'Anonymous Candidate',
      userEmail: user?.email || 'candidate@test.com',
      role: roleParam,
      date: new Date().toISOString(),
      questions: questionAnswers,
      overallScore,
      totalTimeSeconds: totalSeconds,
      status: 'completed'
    };

    saveSession(newSession);

    setTimeout(() => {
      navigate(`/results/${newSession.id}`);
    }, 600);
  };

  // Keyboard shortcut listener (Ctrl + Enter / Cmd + Enter)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleNextQuestion();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNextQuestion]);

  if (questions.length === 0 || !currentQuestion) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-slate-950 text-white">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm text-slate-400 font-medium">
            Generating tailored questions for {roleParam}...
          </p>
        </div>
      </div>
    );
  }

  // Timer formatting
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isTimeCritical = timeLeft < 30;

  // Live Score details
  const liveScore = liveEvaluation?.overallScore || 0;
  const wordCount = liveEvaluation?.wordCount || 0;
  const targetMinWords = currentQuestion.minRecommendedWords || 45;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Session Status Bar */}
      <div className="rounded-2xl bg-slate-900 border border-purple-900/40 p-4 shadow-xl flex flex-wrap items-center justify-between gap-4">
        {/* Track info + Step indicator */}
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center font-bold text-sm">
            Q{currentQuestionIndex + 1}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-bold text-white">
                Question {currentQuestionIndex + 1} of {questions.length}
              </span>
              <span className="text-xs px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-semibold border border-purple-500/30">
                {roleParam}
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Category: {currentQuestion.category}</p>
          </div>
        </div>

        {/* Stepper Progress Indicator */}
        <div className="hidden md:flex items-center space-x-2">
          {questions.map((_, idx) => {
            const isCompleted = idx < currentQuestionIndex;
            const isCurrent = idx === currentQuestionIndex;
            return (
              <div key={idx} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    isCompleted
                      ? 'bg-emerald-600 text-white'
                      : isCurrent
                      ? 'bg-purple-600 text-white ring-4 ring-purple-500/20'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                </div>
                {idx < questions.length - 1 && (
                  <div
                    className={`w-8 h-1 mx-1 rounded-full ${
                      idx < currentQuestionIndex ? 'bg-emerald-600' : 'bg-slate-800'
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* 2-Minute Question Timer */}
        <div className="flex items-center space-x-3">
          <div
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl border font-mono font-bold text-sm transition-all ${
              isTimeCritical
                ? 'bg-rose-950/80 border-rose-600 text-rose-300 animate-pulse'
                : 'bg-slate-950/80 border-purple-800/60 text-purple-300'
            }`}
          >
            <Clock className={`w-4 h-4 ${isTimeCritical ? 'text-rose-400' : 'text-purple-400'}`} />
            <span>
              {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
            </span>
            {isTimeCritical && (
              <span className="text-[10px] uppercase font-bold text-rose-400 hidden sm:inline">
                Ending Soon!
              </span>
            )}
          </div>

          <button
            onClick={() => setShowExitModal(true)}
            className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
            title="Leave Session"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Interview Grid: Question + Answer Editor + Live Scoring Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: Question Details & Answer Textarea */}
        <div className="lg:col-span-8 space-y-6">
          {/* Question Prompt Card */}
          <div className="rounded-2xl bg-slate-900 border border-purple-900/40 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-400">
                Technical Interview Prompt
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-medium">
                {currentQuestion.difficulty} Level
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-white leading-snug">
              {currentQuestion.questionText}
            </h2>

            {currentQuestion.descriptionHint && (
              <p className="text-xs text-slate-400 italic bg-slate-950/50 p-3 rounded-xl border border-slate-800/80">
                💡 <span className="font-semibold text-slate-300">Prompt Guidance:</span>{' '}
                {currentQuestion.descriptionHint}
              </p>
            )}

            {/* Target Keywords Tags Display */}
            <div className="pt-2 border-t border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-purple-400" />
                  Target Key Concepts (Heuristic Match Rate: 40% Weight):
                </span>
                <span className="text-[10px] text-purple-300">
                  {liveEvaluation?.matchedKeywords.length || 0} / {currentQuestion.primaryKeywords.length} Detected
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {currentQuestion.primaryKeywords.map((kw) => {
                  const isMatched = liveEvaluation?.matchedKeywords.includes(kw);
                  return (
                    <span
                      key={kw}
                      className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-all ${
                        isMatched
                          ? 'bg-emerald-950/70 border-emerald-500 text-emerald-300 font-bold shadow-sm shadow-emerald-900/40 scale-105'
                          : 'bg-slate-950/80 border-slate-800 text-slate-400'
                      }`}
                    >
                      {isMatched ? '✓ ' : ''}{kw}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Answer Textarea Box */}
          <div className="rounded-2xl bg-slate-900 border border-purple-900/40 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <label
                htmlFor="interview-answer-input"
                className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5"
              >
                <FileText className="w-4 h-4 text-purple-400" />
                <span>Your Technical Response:</span>
              </label>

              {/* Word count meter */}
              <div className="flex items-center space-x-2 text-xs">
                <span
                  className={`font-semibold ${
                    wordCount >= targetMinWords ? 'text-emerald-400' : 'text-amber-400'
                  }`}
                >
                  {wordCount} Words
                </span>
                <span className="text-slate-500">/ Target: {targetMinWords}+ words</span>
              </div>
            </div>

            <div className="relative">
              <textarea
                id="interview-answer-input"
                ref={textareaRef}
                value={currentAnswer}
                onChange={(e) =>
                  setAnswers((prev) => ({ ...prev, [currentQuestionIndex]: e.target.value }))
                }
                rows={9}
                placeholder="Structure your answer clearly: define the core concept, explain how it operates under the hood, and highlight performance/architectural trade-offs..."
                className="w-full p-4 rounded-xl bg-slate-950 border border-slate-700/80 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 text-sm text-slate-100 placeholder-slate-500 transition-all outline-none resize-none leading-relaxed"
              />
            </div>

            {/* Word Progress Bar */}
            <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800">
              <div
                className={`h-full transition-all duration-300 ${
                  wordCount >= targetMinWords ? 'bg-emerald-500' : 'bg-purple-500'
                }`}
                style={{ width: `${Math.min(100, (wordCount / targetMinWords) * 100)}%` }}
              />
            </div>

            {/* Controls and Shortcut Hint */}
            <div className="flex flex-col sm:flex-row items-center justify-between pt-2 gap-3">
              <div className="flex items-center space-x-2 text-xs text-slate-400">
                <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300 font-mono">
                  Ctrl + Enter
                </span>
                <span>to submit & advance</span>
              </div>

              <button
                onClick={handleNextQuestion}
                id="btn-interview-advance"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-violet-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30 flex items-center justify-center space-x-2 cursor-pointer transition-all disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : currentQuestionIndex < questions.length - 1 ? (
                  <>
                    <span>Next Question ({currentQuestionIndex + 1}/3)</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <span>Finish & Evaluate Session</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Live Heuristic Scoring Engine Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl bg-slate-900 border border-purple-900/40 p-5 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-lg bg-purple-600/20 text-purple-400 flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                  Live Heuristic Meter
                </h3>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-semibold">
                Real-Time
              </span>
            </div>

            {/* Live Overall Score Gauge */}
            <div className="text-center p-4 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-xs text-slate-400 font-semibold block mb-1">
                Estimated Current Score
              </span>
              <div className="flex items-baseline justify-center space-x-1">
                <span
                  className={`text-4xl font-extrabold transition-all duration-300 ${
                    liveScore >= 80
                      ? 'text-emerald-400'
                      : liveScore >= 60
                      ? 'text-amber-400'
                      : 'text-purple-400'
                  }`}
                >
                  {liveScore}
                </span>
                <span className="text-sm font-semibold text-slate-500">/ 100</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                {liveScore >= 80
                  ? 'Excellent response articulation'
                  : liveScore >= 60
                  ? 'Satisfactory technical content'
                  : wordCount > 0
                  ? 'Keep expanding keywords and explanation'
                  : 'Start typing to see live evaluation'}
              </p>
            </div>

            {/* 4-Tier Weighting Component Breakdown */}
            <div className="space-y-3 text-xs">
              {/* 1. Keywords (40%) */}
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>1. Keyword Matching (40%)</span>
                  <span className="font-mono text-purple-300">
                    {liveEvaluation?.keywordScore || 0} / 40 pts
                  </span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="bg-purple-500 h-full transition-all duration-300"
                    style={{ width: `${((liveEvaluation?.keywordScore || 0) / 40) * 100}%` }}
                  />
                </div>
              </div>

              {/* 2. Length & Depth (30%) */}
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>2. Answer Length & Depth (30%)</span>
                  <span className="font-mono text-indigo-300">
                    {liveEvaluation?.lengthScore || 0} / 30 pts
                  </span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="bg-indigo-500 h-full transition-all duration-300"
                    style={{ width: `${((liveEvaluation?.lengthScore || 0) / 30) * 100}%` }}
                  />
                </div>
              </div>

              {/* 3. Structure & Connectives (20%) */}
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>3. Sentence Flow & Structure (20%)</span>
                  <span className="font-mono text-violet-300">
                    {liveEvaluation?.structureScore || 0} / 20 pts
                  </span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="bg-violet-500 h-full transition-all duration-300"
                    style={{ width: `${((liveEvaluation?.structureScore || 0) / 20) * 100}%` }}
                  />
                </div>
              </div>

              {/* 4. Bonus Lexicon (10%) */}
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>4. Bonus Terminology (10%)</span>
                  <span className="font-mono text-amber-300">
                    {liveEvaluation?.bonusScore || 0} / 10 pts
                  </span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="bg-amber-500 h-full transition-all duration-300"
                    style={{ width: `${((liveEvaluation?.bonusScore || 0) / 10) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Bonus words detected tags */}
            {liveEvaluation && liveEvaluation.matchedBonusWords.length > 0 && (
              <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-800/40 text-xs">
                <span className="font-bold text-amber-300 block mb-1">
                  ★ Bonus Keywords Detected:
                </span>
                <div className="flex flex-wrap gap-1">
                  {liveEvaluation.matchedBonusWords.map((bw) => (
                    <span
                      key={bw}
                      className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 text-[10px] font-semibold"
                    >
                      {bw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Tips */}
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-[11px] text-slate-400 space-y-1">
              <span className="font-semibold text-purple-300 block">Interview Tip:</span>
              <p>
                Use structured paragraphs with logical connectors ("specifically", "furthermore", "trade-off") to maximize your structure rating.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Leave Session Confirmation Modal */}
      {showExitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-slate-900 border border-purple-800/60 rounded-2xl p-6 shadow-2xl text-slate-100 space-y-4">
            <h3 className="text-lg font-bold text-white">Leave Active Session?</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              If you exit now, your current answers will not be recorded in your dashboard analytics. Are you sure you want to return to the dashboard?
            </p>
            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                onClick={() => setShowExitModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700 cursor-pointer"
              >
                Continue Practice
              </button>
              <button
                onClick={() => navigate('/dashboard')}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold cursor-pointer"
              >
                Exit Session
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
