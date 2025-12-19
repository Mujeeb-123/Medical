
import React, { useState } from 'react';
import { Theme } from '../types';

interface SymptomInputProps {
  onSubmit: (symptoms: string) => void;
  isLoading: boolean;
  theme: Theme;
}

const SymptomInput: React.FC<SymptomInputProps> = ({ onSubmit, isLoading, theme }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSubmit(input);
    }
  };

  const getThemeClasses = () => {
    switch (theme) {
      case 'midnight':
        return {
          textarea: 'bg-slate-800/50 border-slate-700 text-white placeholder-slate-500 focus:ring-indigo-500/20 focus:border-indigo-500',
          button: 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-900/40',
          text: 'text-slate-400'
        };
      case 'serenity':
        return {
          textarea: 'bg-white border-emerald-100 text-emerald-900 placeholder-emerald-300 focus:ring-emerald-500/10 focus:border-emerald-500',
          button: 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200',
          text: 'text-emerald-700/60'
        };
      default:
        return {
          textarea: 'bg-white border-slate-200 text-slate-800 placeholder-slate-400 focus:ring-blue-500/10 focus:border-blue-500',
          button: 'bg-blue-600 hover:bg-blue-700 shadow-blue-200',
          text: 'text-slate-500'
        };
    }
  };

  const classes = getThemeClasses();

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative group">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="How are you feeling? (e.g., 'I have a sore throat and a mild headache since yesterday')"
          className={`w-full min-h-[160px] p-6 text-lg rounded-3xl shadow-lg transition-all outline-none resize-none border-2 glass ${classes.textarea}`}
          disabled={isLoading}
        />
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className={`text-sm flex items-center gap-2 font-medium ${classes.text}`}>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
            Describe in your own words.
          </p>
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className={`px-10 py-4 rounded-2xl font-bold text-white transition-all flex items-center gap-2 shadow-xl active:scale-95 disabled:opacity-50 disabled:shadow-none disabled:active:scale-100 ${classes.button}`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : (
              'Start Explainer'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SymptomInput;
