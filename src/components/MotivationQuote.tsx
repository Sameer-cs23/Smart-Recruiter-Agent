/**
 * Smart Recruiter Agent - Daily Motivation Quote Card
 * 
 * Displays randomized motivational quotes tailored for engineering interview preparation
 * with an interactive refresh button.
 */

import React, { useState } from 'react';
import { Quote, RefreshCw, Sparkles } from 'lucide-react';
import { getRandomQuote, MOTIVATION_QUOTES } from '../data/motivationQuotes';
import { MotivationQuote as QuoteType } from '../types';

export const MotivationQuote: React.FC = () => {
  const [quoteData, setQuoteData] = useState<QuoteType>(() => getRandomQuote());
  const [isRotating, setIsRotating] = useState(false);

  const handleNextQuote = () => {
    setIsRotating(true);
    let next = getRandomQuote();
    while (next.id === quoteData.id && MOTIVATION_QUOTES.length > 1) {
      next = getRandomQuote();
    }
    setTimeout(() => {
      setQuoteData(next);
      setIsRotating(false);
    }, 200);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-950/60 via-slate-900 to-indigo-950/60 border border-purple-800/40 p-5 sm:p-6 shadow-xl backdrop-blur-sm">
      {/* Subtle background glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-600/10 rounded-full blur-2xl pointer-events-none" />
      
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-purple-600/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
            <Quote className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-300">
              Daily Interview Mindset
            </h4>
            <span className="text-[10px] text-slate-400">Theme: {quoteData.category}</span>
          </div>
        </div>

        <button
          onClick={handleNextQuote}
          disabled={isRotating}
          title="Load another inspirational quote"
          className="p-1.5 rounded-lg text-slate-400 hover:text-purple-300 hover:bg-purple-900/30 transition-all cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${isRotating ? 'animate-spin text-purple-400' : ''}`} />
        </button>
      </div>

      <blockquote className="text-sm sm:text-base font-medium text-slate-200 italic leading-relaxed mb-3">
        "{quoteData.quote}"
      </blockquote>

      <div className="flex items-center justify-between pt-2 border-t border-purple-900/30">
        <div className="flex items-center space-x-1.5 text-xs text-purple-300 font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>{quoteData.author}</span>
        </div>
        <span className="text-[11px] text-slate-400 font-mono">
          Quote #{quoteData.id} of {MOTIVATION_QUOTES.length}
        </span>
      </div>
    </div>
  );
};
