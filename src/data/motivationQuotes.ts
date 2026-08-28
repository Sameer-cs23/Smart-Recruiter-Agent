/**
 * Daily Motivation Quotes Dataset
 * Curated for engineering candidates during technical interview preparation.
 */

import { MotivationQuote } from '../types';

export const MOTIVATION_QUOTES: MotivationQuote[] = [
  {
    id: 1,
    quote: "The secret of getting ahead is getting started. Break your complex tasks into small manageable pieces and begin on the first one.",
    author: "Mark Twain",
    category: "Consistency"
  },
  {
    id: 2,
    quote: "Talk is cheap. Show me the code.",
    author: "Linus Torvalds",
    category: "Technical Mindset"
  },
  {
    id: 3,
    quote: "First, solve the problem. Then, write the code.",
    author: "John Johnson",
    category: "Problem Solving"
  },
  {
    id: 4,
    quote: "It's not that I'm so smart, it's just that I stay with problems longer.",
    author: "Albert Einstein",
    category: "Perseverance"
  },
  {
    id: 5,
    quote: "Simplicity is prerequisite for reliability.",
    author: "Edsger W. Dijkstra",
    category: "Architecture"
  },
  {
    id: 6,
    quote: "Great software isn't written in a single night. It is refactored with practice, patience, and deliberate clarity.",
    author: "Tech Recruiter Wisdom",
    category: "Preparation"
  },
  {
    id: 7,
    quote: "Experience is the name everyone gives to their mistakes. Learn from every practice session.",
    author: "Oscar Wilde",
    category: "Growth"
  }
];

export function getRandomQuote(): MotivationQuote {
  const index = Math.floor(Math.random() * MOTIVATION_QUOTES.length);
  return MOTIVATION_QUOTES[index];
}
