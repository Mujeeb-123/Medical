
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SymptomInput from './components/SymptomInput';
import ExplanationDisplay from './components/ExplanationDisplay';
import { GeminiService } from './services/geminiService';
import { SymptomExplanation, HistoryItem, Theme } from './types';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentExplanation, setCurrentExplanation] = useState<SymptomExplanation | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [theme, setTheme] = useState<Theme>('clinical');

  const gemini = new GeminiService();

  useEffect(() => {
    // Sync body class for global theme styles
    document.body.className = theme === 'midnight' ? 'bg-slate-950' : theme === 'serenity' ? 'bg-[#f4f9f4]' : 'bg-[#f8fafc]';
  }, [theme]);

  const handleSymptomSubmit = async (symptoms: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await gemini.explainSymptoms(symptoms);
      setCurrentExplanation(result);
      
      const newHistoryItem: HistoryItem = {
        id: Date.now().toString(),
        query: symptoms,
        explanation: result,
        timestamp: Date.now()
      };
      
      setHistory(prev => [newHistoryItem, ...prev].slice(0, 5));
    } catch (err) {
      setError("We encountered an issue connecting to our care system. Please try again in a moment.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setCurrentExplanation(null);
    setError(null);
  };

  const getBlobColors = () => {
    switch (theme) {
      case 'midnight': return ['bg-indigo-600', 'bg-purple-900'];
      case 'serenity': return ['bg-emerald-200', 'bg-teal-100'];
      default: return ['bg-blue-200', 'bg-indigo-100'];
    }
  };

  const blobs = getBlobColors();

  return (
    <div className={`min-h-screen transition-all duration-700 relative pb-32`}>
      {/* Dynamic Theme Blobs */}
      <div className={`blob w-[500px] h-[500px] -top-20 -left-20 ${blobs[0]} opacity-20 transition-colors duration-1000`} />
      <div className={`blob w-[600px] h-[600px] top-1/2 -right-40 ${blobs[1]} opacity-20 transition-colors duration-1000`} style={{ animationDelay: '-5s' }} />

      <Header theme={theme} onThemeChange={setTheme} />
      
      <main className="px-6 relative z-10">
        <div className="max-w-5xl mx-auto pt-10">
          
          {!currentExplanation && !loading && (
            <div className="text-center py-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <h2 className={`text-5xl font-bold font-serif mb-6 transition-colors duration-500 ${theme === 'midnight' ? 'text-white' : 'text-slate-900'}`}>
                Tell us how you're feeling.
              </h2>
              <p className={`text-xl max-w-xl mx-auto mb-12 transition-colors duration-500 font-medium ${theme === 'midnight' ? 'text-slate-400' : 'text-slate-500'}`}>
                Describe your symptoms in your own words. We'll provide a calm, educational overview to help you understand your health.
              </p>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="relative w-24 h-24 mb-10">
                <div className={`absolute inset-0 rounded-full border-t-4 animate-spin ${theme === 'midnight' ? 'border-indigo-500' : theme === 'serenity' ? 'border-emerald-500' : 'border-blue-600'}`} />
                <div className={`absolute inset-4 rounded-full border-b-4 animate-spin-reverse ${theme === 'midnight' ? 'border-purple-500' : theme === 'serenity' ? 'border-teal-500' : 'border-indigo-400'}`} style={{ animationDuration: '3s' }} />
              </div>
              <h3 className={`text-3xl font-serif font-bold mb-3 transition-colors duration-500 ${theme === 'midnight' ? 'text-white' : 'text-slate-900'}`}>Reflecting on your symptoms...</h3>
              <p className={`italic transition-colors duration-500 ${theme === 'midnight' ? 'text-slate-400' : 'text-slate-500'}`}>Seeking a gentle perspective.</p>
            </div>
          )}

          {error && (
            <div className={`max-w-md mx-auto p-8 rounded-[2rem] text-center mb-12 border-2 ${theme === 'midnight' ? 'bg-red-950/20 border-red-900/50 text-red-300' : 'bg-red-50 border-red-100 text-red-600'}`}>
              <p className="font-bold mb-6 text-lg">{error}</p>
              <button 
                onClick={handleReset}
                className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
                  theme === 'midnight' ? 'bg-red-900/40 hover:bg-red-900/60' : 'bg-red-100 hover:bg-red-200'
                }`}
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !currentExplanation && (
            <div className="mb-20">
               <SymptomInput onSubmit={handleSymptomSubmit} isLoading={loading} theme={theme} />
            </div>
          )}

          {!loading && currentExplanation && (
            <div className="pb-20">
              <ExplanationDisplay explanation={currentExplanation} theme={theme} />
              <div className="mt-16 text-center">
                <button
                  onClick={handleReset}
                  className={`px-8 py-4 font-bold rounded-2xl transition-all shadow-lg hover:shadow-xl active:scale-95 inline-flex items-center gap-3 glass border ${
                    theme === 'midnight' 
                    ? 'bg-slate-800 text-white border-slate-700 hover:bg-slate-700' 
                    : theme === 'serenity'
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-100 hover:bg-emerald-100'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                  Analyze different symptoms
                </button>
              </div>
            </div>
          )}

          {/* Recent Section */}
          {!loading && history.length > 0 && !currentExplanation && (
             <div className="animate-in fade-in duration-1000 delay-500">
               <div className="flex items-center justify-between mb-8">
                 <h3 className={`text-xs font-bold uppercase tracking-[0.3em] ${theme === 'midnight' ? 'text-slate-500' : 'text-slate-400'}`}>Recent Reflections</h3>
                 <button 
                   onClick={() => setHistory([])}
                   className={`text-xs font-bold underline underline-offset-4 opacity-50 hover:opacity-100 transition-opacity ${theme === 'midnight' ? 'text-slate-400' : 'text-slate-500'}`}
                 >
                   Clear History
                 </button>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {history.map((item) => (
                   <button
                    key={item.id}
                    onClick={() => setCurrentExplanation(item.explanation)}
                    className={`w-full text-left p-6 transition-all group rounded-3xl border-2 glass shadow-sm hover:shadow-md ${
                      theme === 'midnight' 
                      ? 'bg-slate-800/40 border-slate-700/50 hover:border-indigo-500 text-white' 
                      : theme === 'serenity'
                      ? 'bg-emerald-50/50 border-emerald-100/50 hover:border-emerald-400 text-emerald-900'
                      : 'bg-white border-slate-200 hover:border-blue-400 text-slate-800'
                    }`}
                   >
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                           <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                             theme === 'midnight' ? 'bg-slate-900' : theme === 'serenity' ? 'bg-emerald-100' : 'bg-slate-100'
                           }`}>
                              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/></svg>
                           </div>
                           <span className="font-bold line-clamp-1 italic">"{item.query}"</span>
                        </div>
                        <svg className="opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                     </div>
                   </button>
                 ))}
               </div>
             </div>
          )}

        </div>
      </main>

      {/* Floating Global Disclaimer */}
      {!currentExplanation && (
        <footer className="fixed bottom-8 left-0 right-0 px-6 z-40 pointer-events-none">
          <div className={`max-w-3xl mx-auto glass border p-5 rounded-[2rem] shadow-2xl transition-all duration-500 pointer-events-auto ${
            theme === 'midnight' ? 'bg-slate-900/80 border-slate-800 text-slate-400 shadow-indigo-900/40' : 
            theme === 'serenity' ? 'bg-white/80 border-emerald-100 text-emerald-800 shadow-emerald-900/5' : 
            'bg-white/80 border-slate-200 text-slate-500 shadow-slate-200/50'
          }`}>
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-xl shrink-0 ${theme === 'midnight' ? 'bg-amber-900/20 text-amber-500' : 'bg-amber-50 text-amber-600'}`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <p className="text-[11px] font-semibold leading-relaxed tracking-wide">
                <span className={`uppercase tracking-widest ${theme === 'midnight' ? 'text-indigo-400' : 'text-slate-800'}`}>Educational Guidance:</span> This assistant does not diagnose or treat. For emergencies, contact local authorities immediately.
              </p>
            </div>
          </div>
        </footer>
      )}

      <style>{`
        @keyframes spin-reverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        .animate-spin-reverse {
          animation: spin-reverse linear infinite;
        }
        .animate-bounce-subtle {
          animation: bounce-subtle 3s infinite ease-in-out;
        }
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
      `}</style>
    </div>
  );
};

export default App;
