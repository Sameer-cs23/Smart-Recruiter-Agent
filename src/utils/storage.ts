/**
 * Smart Recruiter Agent - LocalStorage Persistence Utility
 * 
 * Final Year Project (FYP-I) Prototype Storage Layer
 * Manages user accounts, session history, and seeded mock data without external database dependencies.
 * 
 * FYP-II Scope Note:
 * In Phase-II, this will be replaced with a secure cloud PostgreSQL (Drizzle ORM) or Firebase Firestore database,
 * paired with server-side JWT authentication and encrypted user sessions.
 */

import { User, InterviewSession, PlatformMetrics, JobRole } from '../types';

const STORAGE_KEYS = {
  USERS: 'smart_recruiter_users_v1',
  CURRENT_USER: 'smart_recruiter_current_user_v1',
  SESSIONS: 'smart_recruiter_sessions_v1',
  INITIALIZED: 'smart_recruiter_initialized_v1'
};

/**
 * Pre-seeded users for immediate evaluation & testing
 */
const INITIAL_USERS: User[] = [
  {
    id: 'usr-admin-01',
    name: 'Admin Supervisor',
    email: 'admin@test.com',
    password: 'admin123',
    role: 'admin',
    createdAt: '2026-08-01T10:00:00.000Z',
    avatarColor: 'bg-purple-600'
  },
  {
    id: 'usr-cand-01',
    name: 'Alex Chen',
    email: 'candidate@test.com',
    password: 'demo123',
    role: 'candidate',
    targetRole: 'Frontend Developer',
    createdAt: '2026-08-10T14:30:00.000Z',
    avatarColor: 'bg-indigo-600'
  },
  {
    id: 'usr-cand-02',
    name: 'Sarah Jenkins',
    email: 'sarah.j@example.com',
    password: 'password123',
    role: 'candidate',
    targetRole: 'Full Stack Developer',
    createdAt: '2026-08-15T09:15:00.000Z',
    avatarColor: 'bg-emerald-600'
  }
];

/**
 * Pre-seeded interview sessions to populate historical analytics and charts immediately
 */
const INITIAL_SESSIONS: InterviewSession[] = [
  {
    id: 'sess-seed-01',
    userId: 'usr-cand-01',
    userName: 'Alex Chen',
    userEmail: 'candidate@test.com',
    role: 'Frontend Developer',
    date: '2026-08-20T11:30:00.000Z',
    overallScore: 78,
    totalTimeSeconds: 310,
    status: 'completed',
    questions: [
      {
        questionId: 'fe-01',
        questionText: 'Explain how the React Virtual DOM works and how reconciliation optimizes UI rendering.',
        category: 'React & Core Architecture',
        userAnswer:
          'React Virtual DOM is an in-memory copy of the real DOM. When state changes, React builds a new Virtual DOM tree and runs a diffing algorithm during reconciliation to find differences. It then updates only the changed nodes in the real DOM in a single batch.',
        timeSpentSeconds: 95,
        evaluation: {
          overallScore: 85,
          keywordScore: 35,
          lengthScore: 28,
          structureScore: 16,
          bonusScore: 6,
          matchedKeywords: ['virtual dom', 'reconciliation', 'diffing', 'state', 'render', 'tree'],
          missingKeywords: ['fiber', 'keys'],
          matchedBonusWords: ['batching', 'repaint'],
          wordCount: 48,
          charCount: 268,
          sentenceCount: 3,
          feedbackText: 'Strong technical answer covering diffing, reconciliation, and batching.',
          strengths: ['Identified key concepts', 'Solid sentence flow'],
          improvements: ['Mention key props optimization in list rendering'],
          dimensions: {
            keywordAccuracy: 88,
            structuralDepth: 93,
            sentenceFlow: 80,
            technicalVocab: 75,
            conciseness: 95
          }
        }
      },
      {
        questionId: 'fe-03',
        questionText: 'Compare local component state (useState) with global state solutions (Redux / Zustand / Context API). When is each appropriate?',
        category: 'State Management & Reactivity',
        userAnswer:
          'useState is great for local component state such as form inputs and modal toggles. Context API solves prop drilling for low frequency updates like themes. For complex global state, Redux or Zustand gives better control and selectors.',
        timeSpentSeconds: 110,
        evaluation: {
          overallScore: 74,
          keywordScore: 30,
          lengthScore: 24,
          structureScore: 14,
          bonusScore: 6,
          matchedKeywords: ['usestate', 'context', 'redux', 'zustand', 'prop drilling', 'global state'],
          missingKeywords: ['re-render'],
          matchedBonusWords: ['selectors'],
          wordCount: 42,
          charCount: 245,
          sentenceCount: 3,
          feedbackText: 'Good comparison of state paradigms with clear domain boundaries.',
          strengths: ['Addressed prop drilling and state libraries'],
          improvements: ['Detail re-render performance implications'],
          dimensions: {
            keywordAccuracy: 75,
            structuralDepth: 80,
            sentenceFlow: 70,
            technicalVocab: 70,
            conciseness: 95
          }
        }
      },
      {
        questionId: 'fe-04',
        questionText: 'Explain the difference between CSS Flexbox and CSS Grid, and when you would choose one over the other.',
        category: 'CSS Architecture & Layout',
        userAnswer:
          'Flexbox is one-dimensional for rows or columns, while Grid is two-dimensional for managing both rows and columns at the same time. I use Flexbox for navbars and Grid for whole page layouts.',
        timeSpentSeconds: 105,
        evaluation: {
          overallScore: 75,
          keywordScore: 32,
          lengthScore: 23,
          structureScore: 14,
          bonusScore: 6,
          matchedKeywords: ['flexbox', 'grid', 'one-dimensional', 'two-dimensional', 'layout', 'rows', 'columns'],
          missingKeywords: ['alignment'],
          matchedBonusWords: ['responsive'],
          wordCount: 38,
          charCount: 210,
          sentenceCount: 2,
          feedbackText: 'Concise explanation of 1D vs 2D layout mechanisms.',
          strengths: ['Clear core distinction between Flexbox and Grid'],
          improvements: ['Elaborate on alignment and responsive container behavior'],
          dimensions: {
            keywordAccuracy: 80,
            structuralDepth: 77,
            sentenceFlow: 70,
            technicalVocab: 70,
            conciseness: 90
          }
        }
      }
    ]
  },
  {
    id: 'sess-seed-02',
    userId: 'usr-cand-01',
    userName: 'Alex Chen',
    userEmail: 'candidate@test.com',
    role: 'Frontend Developer',
    date: '2026-08-24T16:45:00.000Z',
    overallScore: 86,
    totalTimeSeconds: 325,
    status: 'completed',
    questions: [
      {
        questionId: 'fe-02',
        questionText: 'What techniques do you employ to improve Core Web Vitals (LCP, FID/INP, and CLS) in a modern web application?',
        category: 'Web Performance & Optimization',
        userAnswer:
          'To optimize Core Web Vitals, I improve LCP through asset preloading, image compression, and server-side rendering. For FID/INP, I use code splitting and lazy loading to minimize main thread blocking. For CLS, I set explicit dimensions on images and reserve space for dynamic components.',
        timeSpentSeconds: 110,
        evaluation: {
          overallScore: 88,
          keywordScore: 38,
          lengthScore: 28,
          structureScore: 16,
          bonusScore: 6,
          matchedKeywords: ['core web vitals', 'lcp', 'cls', 'inp', 'lazy loading', 'code splitting', 'caching'],
          missingKeywords: ['bundle'],
          matchedBonusWords: ['preload', 'ssr'],
          wordCount: 47,
          charCount: 285,
          sentenceCount: 3,
          feedbackText: 'Exemplary web performance breakdown targeting all 3 primary vitals.',
          strengths: ['Covered LCP, INP, and CLS comprehensively', 'Technical terminology used accurately'],
          improvements: ['Mention font loading (font-display: swap) and critical CSS'],
          dimensions: {
            keywordAccuracy: 95,
            structuralDepth: 93,
            sentenceFlow: 80,
            technicalVocab: 85,
            conciseness: 95
          }
        }
      },
      {
        questionId: 'fe-05',
        questionText: 'How does the JavaScript Event Loop handle asynchronous operations, microtasks, and macrotasks?',
        category: 'JavaScript Event Loop',
        userAnswer:
          'JavaScript executes on a single-threaded call stack. Asynchronous operations run in Web APIs, then callbacks go to queues. The event loop checks the stack, and when empty, it processes the microtask queue (Promises) completely before taking the next macrotask from setTimeout or setInterval.',
        timeSpentSeconds: 105,
        evaluation: {
          overallScore: 84,
          keywordScore: 36,
          lengthScore: 26,
          structureScore: 16,
          bonusScore: 6,
          matchedKeywords: ['event loop', 'call stack', 'microtask', 'macrotask', 'promise', 'settimeout', 'asynchronous', 'queue'],
          missingKeywords: [],
          matchedBonusWords: ['single-threaded'],
          wordCount: 45,
          charCount: 280,
          sentenceCount: 3,
          feedbackText: 'Accurate breakdown of Event Loop queues and execution priority.',
          strengths: ['Clear explanation of microtask priority over macrotasks'],
          improvements: ['Add example of UI rendering step in the browser tick'],
          dimensions: {
            keywordAccuracy: 100,
            structuralDepth: 87,
            sentenceFlow: 80,
            technicalVocab: 80,
            conciseness: 95
          }
        }
      }
    ]
  },
  {
    id: 'sess-seed-03',
    userId: 'usr-cand-02',
    userName: 'Sarah Jenkins',
    userEmail: 'sarah.j@example.com',
    role: 'Backend Developer',
    date: '2026-08-25T15:20:00.000Z',
    overallScore: 82,
    totalTimeSeconds: 290,
    status: 'completed',
    questions: []
  }
];

/**
 * Initialize storage with default datasets if not already present
 */
export function initializeStorage(): void {
  try {
    const isInitialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);
    if (!isInitialized) {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(INITIAL_USERS));
      localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(INITIAL_SESSIONS));
      localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
    }
  } catch (err) {
    console.error('Failed to initialize local storage:', err);
  }
}

/**
 * Get all registered users
 */
export function getUsers(): User[] {
  try {
    initializeStorage();
    const data = localStorage.getItem(STORAGE_KEYS.USERS);
    return data ? JSON.parse(data) : INITIAL_USERS;
  } catch (e) {
    console.error('Error reading users from storage:', e);
    return INITIAL_USERS;
  }
}

/**
 * Save / Register new user
 */
export function saveUser(user: User): boolean {
  try {
    const users = getUsers();
    const existingIndex = users.findIndex((u) => u.id === user.id || u.email.toLowerCase() === user.email.toLowerCase());
    
    if (existingIndex >= 0) {
      users[existingIndex] = user;
    } else {
      users.push(user);
    }
    
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    return true;
  } catch (e) {
    console.error('Error saving user to storage:', e);
    return false;
  }
}

/**
 * Find user by email (case-insensitive)
 */
export function findUserByEmail(email: string): User | undefined {
  const users = getUsers();
  return users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
}

/**
 * Session User Management (Auth State)
 */
export function getCurrentUser(): User | null {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    return null;
  }
}

export function setCurrentUser(user: User | null): void {
  try {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  } catch (e) {
    console.error('Error setting current user:', e);
  }
}

/**
 * Sessions Management
 */
export function getAllSessions(): InterviewSession[] {
  try {
    initializeStorage();
    const data = localStorage.getItem(STORAGE_KEYS.SESSIONS);
    return data ? JSON.parse(data) : INITIAL_SESSIONS;
  } catch (e) {
    console.error('Error reading sessions from storage:', e);
    return INITIAL_SESSIONS;
  }
}

export function getUserSessions(userId: string): InterviewSession[] {
  const sessions = getAllSessions();
  return sessions
    .filter((s) => s.userId === userId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getSessionById(sessionId: string): InterviewSession | undefined {
  const sessions = getAllSessions();
  return sessions.find((s) => s.id === sessionId);
}

export function saveSession(session: InterviewSession): boolean {
  try {
    const sessions = getAllSessions();
    const existingIndex = sessions.findIndex((s) => s.id === session.id);
    
    if (existingIndex >= 0) {
      sessions[existingIndex] = session;
    } else {
      sessions.unshift(session);
    }
    
    localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
    return true;
  } catch (e) {
    console.error('Error saving session:', e);
    return false;
  }
}

export function deleteSession(sessionId: string): boolean {
  try {
    const sessions = getAllSessions().filter((s) => s.id !== sessionId);
    localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Calculate system-wide performance statistics for Admin Dashboard
 */
export function getPlatformMetrics(): PlatformMetrics {
  const users = getUsers();
  const sessions = getAllSessions().filter((s) => s.status === 'completed');

  const totalUsers = users.length;
  const totalSessions = sessions.length;

  const averageScore = totalSessions > 0
    ? Math.round(sessions.reduce((acc, s) => acc + s.overallScore, 0) / totalSessions)
    : 0;

  const highestScore = totalSessions > 0
    ? Math.max(...sessions.map((s) => s.overallScore))
    : 0;

  const roleDistribution: Record<JobRole, number> = {
    'Frontend Developer': 0,
    'Backend Developer': 0,
    'Full Stack Developer': 0
  };

  sessions.forEach((s) => {
    if (roleDistribution[s.role] !== undefined) {
      roleDistribution[s.role]++;
    }
  });

  return {
    totalUsers,
    totalSessions,
    averageScore,
    highestScore,
    roleDistribution
  };
}

/**
 * Reset all local storage data back to original seeded state
 */
export function resetPlatformData(): void {
  localStorage.removeItem(STORAGE_KEYS.INITIALIZED);
  localStorage.removeItem(STORAGE_KEYS.USERS);
  localStorage.removeItem(STORAGE_KEYS.SESSIONS);
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  initializeStorage();
}
