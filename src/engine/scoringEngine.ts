/**
 * Smart Recruiter Agent - Heuristic AI Scoring Engine
 * 
 * Final Year Project (FYP-I) Prototype Module
 * 
 * Algorithm Specification (0 - 100 Points Total):
 * 1. Keyword Matching (40% Weight): Match rate against question-specific primary technical terms.
 * 2. Answer Length & Depth (30% Weight): Evaluates response completeness against target word thresholds.
 * 3. Sentence Structure & Grammar Flow (20% Weight): Analyzes sentence counts, capitalization, and logical connectives.
 * 4. Technical Bonus Lexicon (10% Weight): Rewards advanced architectural and performance terminology.
 * 
 * =========================================================================
 * FYP-II SCOPE & ARCHITECTURAL ROADMAP (Documented for FYP Evaluation):
 * In Phase-II of the Final Year Project, this rule-based heuristic evaluator
 * will be upgraded with:
 * - Real Large Language Model (LLM) evaluations via Google Gemini 2.0 Flash API.
 * - Semantic Text Embeddings (e.g., text-embedding-004) for conceptual cosine similarity.
 * - Real-time Voice Audio Processing (WebRTC + Whisper/Gemini Live STT).
 * - Resume PDF Parsing + contextual interview question synthesis.
 * - Automated Behavioral Sentiment & Eye-tracking proctoring.
 * =========================================================================
 */

import { Question, AnswerEvaluation, DimensionScores } from '../types';

/**
 * Connective & logical reasoning terms indicating coherent technical explanations
 */
const LOGICAL_CONNECTIVES = [
  'because',
  'therefore',
  'however',
  'furthermore',
  'specifically',
  'for example',
  'such as',
  'in order to',
  'consequently',
  'on the other hand',
  'trade-off',
  'additionally',
  'alternatively',
  'as a result'
];

/**
 * Universal high-impact technical terms across software engineering
 */
const GENERAL_HIGH_IMPACT_LEXICON = [
  'complexity',
  'latency',
  'throughput',
  'scalability',
  'concurrency',
  'idempotent',
  'maintainability',
  'optimization',
  'architecture',
  'asynchronous',
  'deterministic',
  'resilience'
];

/**
 * Normalizes text for robust multi-word keyword matching
 */
function cleanText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Core Rule-Based Evaluation Engine Function
 */
export function evaluateCandidateAnswer(
  userAnswer: string,
  question: Question
): AnswerEvaluation {
  const trimmed = (userAnswer || '').trim();
  const normalized = cleanText(trimmed);

  // 1. Metric: Words & Sentences
  const words = trimmed.length > 0 ? trimmed.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const charCount = trimmed.length;

  // Split into sentences (period, question mark, exclamation, or newline)
  const rawSentences = trimmed
    .split(/[.!?\n]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 5);
  const sentenceCount = rawSentences.length;

  // ----------------------------------------------------------------------
  // STEP 1: KEYWORD MATCHING (40 Points Max)
  // ----------------------------------------------------------------------
  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  question.primaryKeywords.forEach((kw) => {
    const cleanKw = cleanText(kw);
    // Boundary or substring check in normalized answer
    const regex = new RegExp(`\\b${cleanKw.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`, 'i');
    if (regex.test(normalized) || normalized.includes(cleanKw)) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  });

  const totalPrimary = question.primaryKeywords.length || 1;
  const keywordRatio = Math.min(1, matchedKeywords.length / totalPrimary);
  const rawKeywordScore = keywordRatio * 40;
  const keywordScore = Math.round(rawKeywordScore * 10) / 10;

  // ----------------------------------------------------------------------
  // STEP 2: ANSWER LENGTH & DEPTH (30 Points Max)
  // ----------------------------------------------------------------------
  const targetMinWords = question.minRecommendedWords || 45;
  let rawLengthScore = 0;

  if (wordCount === 0) {
    rawLengthScore = 0;
  } else if (wordCount < 10) {
    // Severe penalty for 1-sentence or 3-word placeholder answers
    rawLengthScore = (wordCount / 10) * 8;
  } else if (wordCount < targetMinWords) {
    // Proportional ramping
    const progress = wordCount / targetMinWords;
    rawLengthScore = 8 + progress * 22; // 8 to 30
  } else {
    // Full length score, mild penalty if answers exceed 350 words of rambling
    if (wordCount > 350) {
      rawLengthScore = 27; // slight conciseness penalty
    } else {
      rawLengthScore = 30;
    }
  }
  const lengthScore = Math.round(rawLengthScore * 10) / 10;

  // ----------------------------------------------------------------------
  // STEP 3: SENTENCE STRUCTURE & FLOW (20 Points Max)
  // ----------------------------------------------------------------------
  let rawStructureScore = 0;

  if (wordCount > 5) {
    // Baseline structure for attempting complete thoughts
    let structurePoints = 4;

    // Multi-sentence credit (2+ sentences = +6 pts, 3+ sentences = +8 pts)
    if (sentenceCount >= 3) {
      structurePoints += 8;
    } else if (sentenceCount >= 2) {
      structurePoints += 6;
    } else if (sentenceCount === 1 && wordCount > 20) {
      structurePoints += 3;
    }

    // Capitalization & punctuation checks
    const properlyCapitalized = rawSentences.filter((s) => /^[A-Z0-9"']/.test(s)).length;
    if (properlyCapitalized >= Math.min(2, sentenceCount)) {
      structurePoints += 3;
    }

    // Logical connectives check
    const matchedConnectives = LOGICAL_CONNECTIVES.filter((c) => normalized.includes(c));
    if (matchedConnectives.length >= 2) {
      structurePoints += 5;
    } else if (matchedConnectives.length === 1) {
      structurePoints += 3;
    }

    rawStructureScore = Math.min(20, structurePoints);
  }
  const structureScore = Math.round(rawStructureScore * 10) / 10;

  // ----------------------------------------------------------------------
  // STEP 4: BONUS VOCABULARY & ADVANCED TERMS (10 Points Max)
  // ----------------------------------------------------------------------
  const matchedBonusWords: string[] = [];
  const bonusPool = [...(question.bonusKeywords || []), ...GENERAL_HIGH_IMPACT_LEXICON];

  bonusPool.forEach((bw) => {
    const cleanBw = cleanText(bw);
    if (
      !matchedKeywords.map(cleanText).includes(cleanBw) &&
      !matchedBonusWords.map(cleanText).includes(cleanBw)
    ) {
      const regex = new RegExp(`\\b${cleanBw}\\b`, 'i');
      if (regex.test(normalized) || normalized.includes(cleanBw)) {
        matchedBonusWords.push(bw);
      }
    }
  });

  const bonusPointsPerWord = 3.5;
  const rawBonusScore = Math.min(10, matchedBonusWords.length * bonusPointsPerWord);
  const bonusScore = Math.round(rawBonusScore * 10) / 10;

  // ----------------------------------------------------------------------
  // TOTAL SCORE COMPUTATION (0 - 100)
  // ----------------------------------------------------------------------
  const overallScore = Math.min(
    100,
    Math.max(0, Math.round(keywordScore + lengthScore + structureScore + bonusScore))
  );

  // ----------------------------------------------------------------------
  // RADAR / DIMENSIONAL BREAKDOWN (Scaled 0 - 100 for visual charts)
  // ----------------------------------------------------------------------
  const dimensions: DimensionScores = {
    keywordAccuracy: Math.round((keywordScore / 40) * 100),
    structuralDepth: Math.round((lengthScore / 30) * 100),
    sentenceFlow: Math.round((structureScore / 20) * 100),
    technicalVocab: Math.min(100, Math.round((bonusScore / 10) * 100 + (matchedKeywords.length > 0 ? 15 : 0))),
    conciseness: wordCount === 0 ? 0 : wordCount >= 30 && wordCount <= 220 ? 95 : wordCount > 220 ? 75 : 60
  };

  // ----------------------------------------------------------------------
  // QUALITATIVE FEEDBACK GENERATION
  // ----------------------------------------------------------------------
  const strengths: string[] = [];
  const improvements: string[] = [];
  let feedbackText = '';

  // Strengths
  if (matchedKeywords.length >= Math.ceil(totalPrimary * 0.6)) {
    strengths.push(`Identified key domain concepts: ${matchedKeywords.slice(0, 4).join(', ')}`);
  }
  if (wordCount >= targetMinWords) {
    strengths.push(`Thorough explanation meeting the depth threshold (${wordCount} words)`);
  }
  if (matchedBonusWords.length > 0) {
    strengths.push(`Advanced terminology leveraged: ${matchedBonusWords.slice(0, 3).join(', ')}`);
  }
  if (sentenceCount >= 2 && structureScore >= 14) {
    strengths.push('Clear sentence structure with logical cause-and-effect reasoning');
  }

  // Improvements
  if (missingKeywords.length > 0) {
    improvements.push(`Missed crucial keywords: ${missingKeywords.slice(0, 3).join(', ')}`);
  }
  if (wordCount < targetMinWords) {
    improvements.push(`Provide more explanatory context (target at least ${targetMinWords} words; current: ${wordCount})`);
  }
  if (matchedBonusWords.length === 0) {
    improvements.push('Incorporate advanced architectural terminology and mention trade-offs');
  }
  if (sentenceCount < 2) {
    improvements.push('Format your response into structured multi-sentence paragraphs');
  }

  // Overall qualitative message
  if (overallScore >= 85) {
    feedbackText =
      'Exemplary response! You demonstrated strong technical mastery, covering essential mechanisms while maintaining crisp conceptual clarity.';
  } else if (overallScore >= 70) {
    feedbackText =
      'Strong technical answer. You articulated the core solution well. To elevate your rating to senior level, explicitly detail edge cases or performance trade-offs.';
  } else if (overallScore >= 50) {
    feedbackText =
      'Moderate response. You touched upon basic elements but lacked specific domain keywords and depth. Practice elaborating on internal mechanisms.';
  } else if (overallScore > 0) {
    feedbackText =
      'Needs substantial improvement. The response is either too brief or misses fundamental terminology. Review the recommended keywords and sample answer.';
  } else {
    feedbackText = 'No response provided. Answer was left blank during the interview session.';
  }

  return {
    overallScore,
    keywordScore,
    lengthScore,
    structureScore,
    bonusScore,
    matchedKeywords,
    missingKeywords,
    matchedBonusWords,
    wordCount,
    charCount,
    sentenceCount,
    feedbackText,
    strengths: strengths.length > 0 ? strengths : ['Attempted response under timed session conditions'],
    improvements: improvements.length > 0 ? improvements : ['Maintain this level of consistency across all questions'],
    dimensions
  };
}

/**
 * Compute aggregate statistics across an array of question evaluations
 */
export function computeSessionAggregate(evaluations: AnswerEvaluation[]): {
  overallScore: number;
  averageKeywordScore: number;
  averageLengthScore: number;
  averageStructureScore: number;
  averageBonusScore: number;
  averageDimensions: DimensionScores;
} {
  if (evaluations.length === 0) {
    return {
      overallScore: 0,
      averageKeywordScore: 0,
      averageLengthScore: 0,
      averageStructureScore: 0,
      averageBonusScore: 0,
      averageDimensions: {
        keywordAccuracy: 0,
        structuralDepth: 0,
        sentenceFlow: 0,
        technicalVocab: 0,
        conciseness: 0
      }
    };
  }

  const count = evaluations.length;
  const sumOverall = evaluations.reduce((acc, e) => acc + e.overallScore, 0);
  const sumKeyword = evaluations.reduce((acc, e) => acc + e.keywordScore, 0);
  const sumLength = evaluations.reduce((acc, e) => acc + e.lengthScore, 0);
  const sumStructure = evaluations.reduce((acc, e) => acc + e.structureScore, 0);
  const sumBonus = evaluations.reduce((acc, e) => acc + e.bonusScore, 0);

  const dimKeys: (keyof DimensionScores)[] = [
    'keywordAccuracy',
    'structuralDepth',
    'sentenceFlow',
    'technicalVocab',
    'conciseness'
  ];

  const avgDims: DimensionScores = {
    keywordAccuracy: Math.round(evaluations.reduce((acc, e) => acc + e.dimensions.keywordAccuracy, 0) / count),
    structuralDepth: Math.round(evaluations.reduce((acc, e) => acc + e.dimensions.structuralDepth, 0) / count),
    sentenceFlow: Math.round(evaluations.reduce((acc, e) => acc + e.dimensions.sentenceFlow, 0) / count),
    technicalVocab: Math.round(evaluations.reduce((acc, e) => acc + e.dimensions.technicalVocab, 0) / count),
    conciseness: Math.round(evaluations.reduce((acc, e) => acc + e.dimensions.conciseness, 0) / count)
  };

  return {
    overallScore: Math.round(sumOverall / count),
    averageKeywordScore: Math.round((sumKeyword / count) * 10) / 10,
    averageLengthScore: Math.round((sumLength / count) * 10) / 10,
    averageStructureScore: Math.round((sumStructure / count) * 10) / 10,
    averageBonusScore: Math.round((sumBonus / count) * 10) / 10,
    averageDimensions: avgDims
  };
}
