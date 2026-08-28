/**
 * Smart Recruiter Agent - Core Type Definitions
 * 
 * Final Year Project (FYP-I) Prototype
 * Contains interfaces for Users, Questions, Scoring Evaluations, and Sessions.
 */

export type UserRole = 'candidate' | 'admin';

export type JobRole = 'Frontend Developer' | 'Backend Developer' | 'Full Stack Developer';

export type DifficultyLevel = 'Junior' | 'Mid-Level' | 'Senior';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // In FYP-II: Replace with bcrypt hash & JWT token
  role: UserRole;
  targetRole?: JobRole;
  createdAt: string;
  avatarColor?: string;
}

export interface Question {
  id: string;
  role: JobRole;
  category: string;
  difficulty: DifficultyLevel;
  questionText: string;
  descriptionHint?: string;
  primaryKeywords: string[];
  bonusKeywords: string[];
  minRecommendedWords: number;
  sampleOptimalAnswer: string;
  evaluationTips: string[];
}

export interface DimensionScores {
  keywordAccuracy: number; // 0 - 100
  structuralDepth: number;  // 0 - 100
  sentenceFlow: number;     // 0 - 100
  technicalVocab: number;   // 0 - 100
  conciseness: number;      // 0 - 100
}

export interface AnswerEvaluation {
  overallScore: number;       // 0 - 100
  keywordScore: number;       // 0 - 40 (40% weight)
  lengthScore: number;        // 0 - 30 (30% weight)
  structureScore: number;     // 0 - 20 (20% weight)
  bonusScore: number;         // 0 - 10 (10% weight)
  matchedKeywords: string[];
  missingKeywords: string[];
  matchedBonusWords: string[];
  wordCount: number;
  charCount: number;
  sentenceCount: number;
  feedbackText: string;
  strengths: string[];
  improvements: string[];
  dimensions: DimensionScores;
}

export interface QuestionAnswer {
  questionId: string;
  questionText: string;
  category: string;
  userAnswer: string;
  timeSpentSeconds: number;
  evaluation: AnswerEvaluation;
}

export interface InterviewSession {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  role: JobRole;
  date: string;
  questions: QuestionAnswer[];
  overallScore: number;
  totalTimeSeconds: number;
  status: 'completed' | 'abandoned';
}

export interface MotivationQuote {
  id: number;
  quote: string;
  author: string;
  category: string;
}

export interface PlatformMetrics {
  totalUsers: number;
  totalSessions: number;
  averageScore: number;
  highestScore: number;
  roleDistribution: Record<JobRole, number>;
}
