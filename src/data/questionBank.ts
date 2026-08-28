/**
 * Smart Recruiter Agent - Question Bank Repository
 * 
 * Contains standardized technical interview questions for Frontend, Backend, and Full Stack Developer roles.
 * Each question has assigned keywords (primary 40% & bonus 10%), target word count, and evaluation criteria.
 * 
 * FYP-II Scope Note:
 * In Phase-II, this static repository will be replaced with dynamic AI-generated questions
 * tailored to a candidate's uploaded resume via Gemini 2.0 / NLP embeddings.
 */

import { Question } from '../types';

export const QUESTION_BANK: Question[] = [
  // ==========================================
  // FRONTEND DEVELOPER QUESTIONS
  // ==========================================
  {
    id: 'fe-01',
    role: 'Frontend Developer',
    category: 'React & Core Architecture',
    difficulty: 'Mid-Level',
    questionText: 'Explain how the React Virtual DOM works and how reconciliation optimizes UI rendering.',
    descriptionHint: 'Discuss Virtual DOM representation, diffing algorithm, key prop, and DOM batch updates.',
    primaryKeywords: ['virtual dom', 'reconciliation', 'diffing', 'fiber', 'state', 'render', 'tree', 'keys'],
    bonusKeywords: ['batching', 'immutable', 'commit phase', 'repaint', 'reflow', 'memoization'],
    minRecommendedWords: 45,
    sampleOptimalAnswer:
      'The React Virtual DOM is a lightweight in-memory JavaScript representation of the real DOM. When state or props change, React creates a new Virtual DOM tree and compares it with the previous snapshot using a heuristic O(n) diffing algorithm. Reconciliation determines the minimum set of real DOM mutations needed. The commit phase then batches and applies these changes, avoiding expensive browser reflows and repaints.',
    evaluationTips: [
      'Mention memory representation of the UI tree',
      'Explain comparison between previous and new trees (diffing)',
      'Explain minimizing direct browser DOM manipulation'
    ]
  },
  {
    id: 'fe-02',
    role: 'Frontend Developer',
    category: 'Web Performance & Optimization',
    difficulty: 'Senior',
    questionText: 'What techniques do you employ to improve Core Web Vitals (LCP, FID/INP, and CLS) in a modern web application?',
    descriptionHint: 'Cover image optimization, code splitting, lazy loading, layout shifts, and caching.',
    primaryKeywords: ['core web vitals', 'lcp', 'cls', 'inp', 'lazy loading', 'code splitting', 'bundle', 'caching'],
    bonusKeywords: ['preload', 'aspect-ratio', 'tree shaking', 'ssr', 'cdn', 'critical css'],
    minRecommendedWords: 50,
    sampleOptimalAnswer:
      'To optimize LCP, I prioritize critical path assets using preload hints, CDNs, modern formats (WebP/AVIF), and SSR. For FID/INP, I split heavy JavaScript bundles via dynamic imports (React.lazy), offload CPU-intensive tasks to Web Workers, and avoid blocking the main thread. To prevent CLS, I always define explicit width and height or aspect-ratio on images/embeds and reserve layout space for dynamic ads and content.',
    evaluationTips: [
      'Break down at least two specific Web Vitals (LCP/CLS/INP)',
      'Discuss reducing JavaScript bundle size',
      'Mention reserving dimensions for images/media'
    ]
  },
  {
    id: 'fe-03',
    role: 'Frontend Developer',
    category: 'State Management & Reactivity',
    difficulty: 'Mid-Level',
    questionText: 'Compare local component state (useState) with global state solutions (Redux / Zustand / Context API). When is each appropriate?',
    descriptionHint: 'Discuss prop drilling, re-render boundaries, boilerplates, and shared application state.',
    primaryKeywords: ['usestate', 'context', 'redux', 'zustand', 'prop drilling', 'global state', 're-render'],
    bonusKeywords: ['immutability', 'actions', 'selectors', 'middleware', 'state machine', 'scalability'],
    minRecommendedWords: 45,
    sampleOptimalAnswer:
      'Local state via useState or useReducer is ideal for isolated UI concerns like modal visibility, form inputs, or accordion toggles. When state needs to be shared across deeply nested branches to prevent prop drilling, the Context API works well for low-frequency updates like user themes or authentication. For high-frequency, complex global state across distinct modules, dedicated libraries like Zustand or Redux provide fine-grained selector subscriptions and predictable action dispatchers.',
    evaluationTips: [
      'Identify the problem of prop drilling',
      'Distinguish between UI-local state and global domain state',
      'Mention performance impact of uncontrolled re-renders'
    ]
  },
  {
    id: 'fe-04',
    role: 'Frontend Developer',
    category: 'CSS Architecture & Layout',
    difficulty: 'Junior',
    questionText: 'Explain the difference between CSS Flexbox and CSS Grid, and when you would choose one over the other.',
    descriptionHint: 'Discuss one-dimensional vs two-dimensional layouts, flex-direction, grid-template-columns, and alignment.',
    primaryKeywords: ['flexbox', 'grid', 'one-dimensional', 'two-dimensional', 'layout', 'alignment', 'rows', 'columns'],
    bonusKeywords: ['flex-grow', 'grid-area', 'responsive', 'gap', 'subgrid'],
    minRecommendedWords: 40,
    sampleOptimalAnswer:
      'CSS Flexbox is designed for one-dimensional layouts (along either a row or a column), making it perfect for navigation bars, button groups, and linear content alignment. CSS Grid is a two-dimensional layout system that manages both rows and columns simultaneously. Grid is best suited for overall page scaffolds, bento grids, and complex card matrices where explicit horizontal and vertical alignment is required.',
    evaluationTips: [
      'Highlight 1D (Flexbox) vs 2D (Grid) fundamental distinction',
      'Give realistic component examples for each'
    ]
  },
  {
    id: 'fe-05',
    role: 'Frontend Developer',
    category: 'JavaScript Event Loop',
    difficulty: 'Senior',
    questionText: 'How does the JavaScript Event Loop handle asynchronous operations, microtasks, and macrotasks?',
    descriptionHint: 'Explain Call Stack, Task Queue (Macrotasks), Microtask Queue (Promises), and execution order.',
    primaryKeywords: ['event loop', 'call stack', 'microtask', 'macrotask', 'promise', 'settimeout', 'asynchronous', 'queue'],
    bonusKeywords: ['single-threaded', 'mutationobserver', 'process.nexttick', 'non-blocking', 'starvation'],
    minRecommendedWords: 45,
    sampleOptimalAnswer:
      'JavaScript is single-threaded and executes synchronous code on the call stack. Asynchronous operations delegate to browser Web APIs. When complete, their callbacks enter either the microtask queue (Promises, MutationObservers) or macrotask queue (setTimeout, setInterval, I/O). The event loop monitors the stack: once empty, it exhausts all queued microtasks before picking the next macrotask, ensuring promise resolutions execute prior to timer ticks.',
    evaluationTips: [
      'Clarify that microtasks (Promises) take priority over macrotasks (setTimeout)',
      'Explain single-threaded execution and non-blocking event loop cycle'
    ]
  },

  // ==========================================
  // BACKEND DEVELOPER QUESTIONS
  // ==========================================
  {
    id: 'be-01',
    role: 'Backend Developer',
    category: 'REST API Design & Standards',
    difficulty: 'Junior',
    questionText: 'What are the core principles of RESTful API design, and what is the concept of idempotency in HTTP methods?',
    descriptionHint: 'Discuss HTTP verbs (GET, POST, PUT, DELETE, PATCH), status codes, statelessness, and idempotency.',
    primaryKeywords: ['rest', 'stateless', 'idempotent', 'http', 'get', 'post', 'put', 'delete', 'status codes'],
    bonusKeywords: ['cacheable', 'hateoas', 'resource', 'payload', 'deterministic', 'patch'],
    minRecommendedWords: 45,
    sampleOptimalAnswer:
      'RESTful architecture is based on stateless communication where client requests contain all necessary context. It uses standard HTTP verbs mapped to resource URIs: GET for retrieval, POST for creation, PUT for replacement, PATCH for partial modification, and DELETE for removal. Idempotency means making multiple identical requests has the same side-effect as a single request. GET, PUT, and DELETE are idempotent, whereas POST is non-idempotent because duplicate submissions create multiple records.',
    evaluationTips: [
      'Define stateless client-server interaction',
      'Accurately explain idempotency for PUT/DELETE vs POST'
    ]
  },
  {
    id: 'be-02',
    role: 'Backend Developer',
    category: 'Database Architecture & Indexing',
    difficulty: 'Mid-Level',
    questionText: 'How do database indexes (e.g., B-Trees) speed up queries, and what trade-offs do they introduce during write operations?',
    descriptionHint: 'Discuss lookup time complexity, B-Trees, sequential scans, insert/update overhead, and storage.',
    primaryKeywords: ['index', 'b-tree', 'query', 'lookup', 'write', 'insert', 'update', 'performance', 'scan'],
    bonusKeywords: ['binary search', 'cardinality', 'composite index', 'locking', 'disk i/o', 'explain analyze'],
    minRecommendedWords: 45,
    sampleOptimalAnswer:
      'Database indexes create sorted auxiliary data structures (commonly balanced B-Trees or hash maps) that allow the query engine to locate records in O(log n) time instead of performing full table scans in O(n). However, indexes introduce trade-offs: every INSERT, UPDATE, or DELETE requires rebalancing the index trees and writing extra disk pages, which degrades write throughput and increases storage requirements.',
    evaluationTips: [
      'Contrast O(log n) index lookups with O(n) table scans',
      'Explain the write overhead (inserts/updates/deletes) and storage costs'
    ]
  },
  {
    id: 'be-03',
    role: 'Backend Developer',
    category: 'Authentication & Security',
    difficulty: 'Mid-Level',
    questionText: 'Explain how JWT (JSON Web Tokens) work for stateless authentication and how you prevent common security vulnerabilities like token theft.',
    descriptionHint: 'Cover header, payload, signature, secret key, access vs refresh tokens, and httpOnly cookies.',
    primaryKeywords: ['jwt', 'stateless', 'signature', 'payload', 'header', 'token', 'httponly', 'refresh token', 'secret'],
    bonusKeywords: ['xss', 'csrf', 'expiration', 'revocation', 'oauth2', 'asymmetric', 'rs256'],
    minRecommendedWords: 50,
    sampleOptimalAnswer:
      'A JWT consists of three Base64URL-encoded parts: Header, Payload, and cryptographic Signature. The backend verifies the signature using a shared secret or public key without querying a session store, enabling stateless auth. To mitigate security risks like XSS theft, tokens should be stored in secure HttpOnly SameSite cookies rather than browser localStorage. Furthermore, using short-lived access tokens paired with rotatable refresh tokens stored in Redis enables effective session revocation.',
    evaluationTips: [
      'Identify Header, Payload, and Signature components',
      'Address token storage security (HttpOnly cookies vs XSS)',
      'Explain short-lived tokens and refresh rotation'
    ]
  },
  {
    id: 'be-04',
    role: 'Backend Developer',
    category: 'Caching Strategies & Scalability',
    difficulty: 'Senior',
    questionText: 'How do you implement caching with Redis in a high-traffic backend service, and how do you handle cache invalidation?',
    descriptionHint: 'Discuss Cache-Aside pattern, TTL (Time to Live), cache stampede, write-through vs write-back, and invalidation.',
    primaryKeywords: ['redis', 'caching', 'cache invalidation', 'ttl', 'cache-aside', 'latency', 'invalidation', 'database'],
    bonusKeywords: ['cache stampede', 'write-through', 'eviction policy', 'lru', 'distributed lock', 'stale'],
    minRecommendedWords: 50,
    sampleOptimalAnswer:
      'I commonly use the Cache-Aside (Lazy Loading) pattern with Redis. When a query arrives, the backend checks Redis first; on a cache miss, it reads from the primary database, writes the result to Redis with an appropriate TTL, and returns it. For data modification, we immediately evict or update the associated cache keys. To prevent cache stampedes on hot keys, we implement randomized TTL jitter or distributed locks via Redlock.',
    evaluationTips: [
      'Describe Cache-Aside or Write-Through flow',
      'Explain TTL and key eviction on record update/delete',
      'Acknowledge cache stampede or consistency challenges'
    ]
  },
  {
    id: 'be-05',
    role: 'Backend Developer',
    category: 'Concurrency & Transactions',
    difficulty: 'Senior',
    questionText: 'What are ACID properties in relational databases, and what is the difference between optimistic and pessimistic locking?',
    descriptionHint: 'Define Atomicity, Consistency, Isolation, Durability, and describe lock contention scenarios.',
    primaryKeywords: ['acid', 'atomicity', 'consistency', 'isolation', 'durability', 'optimistic locking', 'pessimistic locking', 'transaction'],
    bonusKeywords: ['versioning', 'row lock', 'deadlock', 'race condition', 'rollback', 'wal'],
    minRecommendedWords: 50,
    sampleOptimalAnswer:
      'ACID guarantees database reliability: Atomicity (all operations succeed or all roll back), Consistency (rules/constraints maintained), Isolation (concurrent transactions do not interfere), and Durability (committed writes persist on disk). Pessimistic locking locks rows upfront (SELECT FOR UPDATE) preventing any concurrent reads or writes, suitable for high-contention write conflicts. Optimistic locking relies on version checks at commit time, which excels in read-heavy scenarios with low collision rates.',
    evaluationTips: [
      'Accurately define each letter of ACID',
      'Contrast lock-first (pessimistic) with version-check (optimistic) strategies'
    ]
  },

  // ==========================================
  // FULL STACK DEVELOPER QUESTIONS
  // ==========================================
  {
    id: 'fs-01',
    role: 'Full Stack Developer',
    category: 'End-to-End System Architecture',
    difficulty: 'Mid-Level',
    questionText: 'Describe the complete lifecycle of a web request from the moment a user types a URL to the final UI rendering on screen.',
    descriptionHint: 'Cover DNS resolution, TCP handshake, TLS negotiation, HTTP request, backend routing, response parsing, and DOM/CSSOM tree building.',
    primaryKeywords: ['dns', 'tcp', 'tls', 'handshake', 'http', 'server', 'dom', 'cssom', 'render tree', 'lifecycle'],
    bonusKeywords: ['ip address', 'ssl', 'reverse proxy', 'paint', 'composite', 'critical rendering path'],
    minRecommendedWords: 55,
    sampleOptimalAnswer:
      'The browser first resolves the domain to an IP address via DNS lookup. It then establishes a TCP connection and negotiates TLS encryption. An HTTP GET request is dispatched to the server (or CDN/reverse proxy), where backend routing and middleware process business logic and return an HTML payload. The browser engine parses HTML to build the DOM, parses styles to construct the CSSOM, combines them into a Render Tree, calculates geometry (Layout), and rasterizes pixels (Paint) onto the screen.',
    evaluationTips: [
      'Trace both network layer (DNS/TCP/TLS) and browser rendering pipeline (DOM/CSSOM/Layout/Paint)'
    ]
  },
  {
    id: 'fs-02',
    role: 'Full Stack Developer',
    category: 'API Integration & Resilience',
    difficulty: 'Mid-Level',
    questionText: 'How do you handle asynchronous API errors, network timeouts, and optimistic UI updates between the frontend and backend?',
    descriptionHint: 'Discuss error boundaries, try-catch, retry strategies, rollback on failure, and user feedback.',
    primaryKeywords: ['error handling', 'optimistic update', 'rollback', 'retry', 'try-catch', 'timeout', 'state', 'ui'],
    bonusKeywords: ['exponential backoff', 'idempotency-key', 'circuit breaker', 'toast', 'react query', 'swr'],
    minRecommendedWords: 50,
    sampleOptimalAnswer:
      'For API resilience, the frontend dispatches requests within try-catch blocks or mutation handlers (e.g. TanStack Query). For fast UX, we implement optimistic UI updates by immediately updating local state, while keeping a snapshot of the prior state. If the backend responds with an error or times out after exponential backoff retries, we automatically rollback the local state to the snapshot and display a clear user toast notification.',
    evaluationTips: [
      'Explain optimistic UI update with rollback mechanism',
      'Mention retry strategies and graceful error states'
    ]
  },
  {
    id: 'fs-03',
    role: 'Full Stack Developer',
    category: 'Security & Vulnerability Mitigation',
    difficulty: 'Senior',
    questionText: 'How do you secure a full-stack web application against Cross-Site Scripting (XSS), CSRF, and SQL Injection attacks?',
    descriptionHint: 'Explain sanitization, Content Security Policy, CSRF tokens, parameterized queries/ORMs, and input validation.',
    primaryKeywords: ['xss', 'csrf', 'sql injection', 'sanitization', 'parameterized queries', 'csp', 'cookies', 'security'],
    bonusKeywords: ['orm', 'escape', 'samesite', 'helmet', 'zod', 'prepared statements', 'cors'],
    minRecommendedWords: 55,
    sampleOptimalAnswer:
      'To prevent SQL Injection, I strictly enforce parameterized queries or typed ORMs (Prisma/Drizzle), never concatenating raw user strings into SQL. To defend against XSS, user input is validated with schemas like Zod, escaped during template rendering, and guarded by strict Content Security Policy (CSP) headers. For CSRF protection, we use SameSite cookies, anti-CSRF token verification on state-changing requests, and ensure GET endpoints remain side-effect free.',
    evaluationTips: [
      'Address all three core attacks: SQLi (parameterized queries), XSS (escaping/CSP), CSRF (SameSite/tokens)'
    ]
  },
  {
    id: 'fs-04',
    role: 'Full Stack Developer',
    category: 'Database & Data Modeling',
    difficulty: 'Mid-Level',
    questionText: 'When designing a data schema, how do you decide between a relational database (SQL) and a document database (NoSQL)?',
    descriptionHint: 'Contrast schema rigidity, foreign keys, ACID joins, horizontal scaling, flexible documents, and query patterns.',
    primaryKeywords: ['sql', 'nosql', 'relational', 'document', 'schema', 'joins', 'acid', 'scaling', 'foreign keys'],
    bonusKeywords: ['normalization', 'mongodb', 'postgresql', 'sharding', 'read-heavy', 'consistency'],
    minRecommendedWords: 50,
    sampleOptimalAnswer:
      'Relational databases (like PostgreSQL) are chosen when the domain requires strict schema enforcement, multi-table JOINs, complex relational integrity with foreign keys, and strict ACID transaction guarantees (such as in financial or order systems). Document NoSQL databases (like MongoDB) are preferred when data structures are hierarchical and polymorphic, schema evolves rapidly, or high-volume horizontal sharding is required with localized single-document writes.',
    evaluationTips: [
      'Relate SQL to relational integrity and ACID joins',
      'Relate NoSQL to flexible document models and horizontal scaling'
    ]
  },
  {
    id: 'fs-05',
    role: 'Full Stack Developer',
    category: 'Microservices & Real-Time Communication',
    difficulty: 'Senior',
    questionText: 'Compare WebSockets, Server-Sent Events (SSE), and Long Polling for real-time full-stack features. When should you use each?',
    descriptionHint: 'Discuss bidirectional vs unidirectional channels, overhead, reconnect handling, and use cases (chat vs live updates).',
    primaryKeywords: ['websocket', 'sse', 'server-sent events', 'polling', 'real-time', 'bidirectional', 'unidirectional', 'overhead'],
    bonusKeywords: ['full-duplex', 'http/2', 'heartbeat', 'stock ticker', 'chat', 'protocol upgrade'],
    minRecommendedWords: 50,
    sampleOptimalAnswer:
      'WebSockets establish a persistent, full-duplex bidirectional TCP connection with minimal frame overhead, making them ideal for high-frequency two-way interactions like live chat, multiplayer collaboration, or gaming. Server-Sent Events (SSE) provide a lightweight unidirectional stream over standard HTTP/2, perfect for server-to-client notifications, live scores, or AI token streaming. Long polling is a fallback mechanism where clients repeatedly hold HTTP requests open until new data arrives.',
    evaluationTips: [
      'Distinguish bidirectional (WebSocket) from unidirectional (SSE)',
      'Provide concrete application scenarios for each'
    ]
  }
];

/**
 * Retrieve 3 randomized or sequential questions for a specific job role session.
 */
export function getQuestionsForRole(role: string, count: number = 3): Question[] {
  const roleQuestions = QUESTION_BANK.filter((q) => q.role === role);
  if (roleQuestions.length <= count) {
    return roleQuestions;
  }
  // Shuffle randomly to give varied session experiences
  const shuffled = [...roleQuestions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

/**
 * Find question by unique ID
 */
export function getQuestionById(id: string): Question | undefined {
  return QUESTION_BANK.find((q) => q.id === id);
}
