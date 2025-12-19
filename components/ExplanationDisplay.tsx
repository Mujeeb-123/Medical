
import React from 'react';
import { SymptomExplanation, Theme } from '../types';

interface ExplanationDisplayProps {
  explanation: SymptomExplanation;
  theme: Theme;
}

const ExplanationDisplay: React.FC<ExplanationDisplayProps> = ({ explanation, theme }) => {
  const isDark = theme === 'midnight';
  const isSerenity = theme === 'serenity';

  const themeColors = {
    card: isDark ? 'bg-slate-800/80 border-slate-700 text-slate-100 shadow-indigo-900/20' : 
           isSerenity ? 'bg-white/80 border-emerald-100 text-emerald-900 shadow-emerald-900/5' : 
           'bg-white/90 border-slate-200 text-slate-900 shadow-slate-200/50',
    accent: isDark ? 'text-indigo-400' : isSerenity ? 'text-emerald-600' : 'text-blue-600',
    subtext: isDark ? 'text-slate-400' : isSerenity ? 'text-emerald-700/70' : 'text-slate-500',
    headerBg: isDark ? 'bg-slate-900/40' : isSerenity ? 'bg-emerald-50/50' : 'bg-slate-50/50',
    listItem: isDark ? 'bg-slate-700/50 border-slate-600' : isSerenity ? 'bg-emerald-50/70 border-emerald-100' : 'bg-slate-50 border-slate-100',
    iconBg: isDark ? 'bg-indigo-500/10 text-indigo-400' : isSerenity ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-50 text-blue-600'
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {explanation.isEmergency && (
        <div className={`border-2 rounded-3xl p-6 flex gap-5 items-start shadow-lg animate-bounce-subtle ${
          isDark ? 'bg-red-950/30 border-red-900/50 text-red-200' : 'bg-red-50 border-red-200 text-red-900'
        }`}>
          <div className="bg-red-600 p-3 rounded-2xl text-white shadow-lg shadow-red-600/20">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div>
            <h3 className="font-bold text-xl mb-1">Immediate Care Required</h3>
            <p className="opacity-90 leading-relaxed text-lg">
              Based on these symptoms, please seek emergency medical attention immediately.
            </p>
          </div>
        </div>
      )}

      <div className={`border rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-500 glass ${themeColors.card}`}>
        {/* Acknowledgement Header */}
        <div className={`p-10 border-b transition-colors duration-500 ${themeColors.headerBg} ${isDark ? 'border-slate-700' : 'border-slate-100'}`}>
          <p className={`${themeColors.accent} font-bold text-xs uppercase tracking-[0.2em] mb-3`}>AI Interpretation</p>
          <p className="text-2xl font-serif italic leading-relaxed opacity-90">"{explanation.acknowledgement}"</p>
        </div>

        <div className="p-10 space-y-14">
          {/* Overview */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-500 ${themeColors.iconBg}`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              </span>
              <h3 className="text-2xl font-bold font-serif">Understanding the Symptoms</h3>
            </div>
            <p className={`text-lg leading-relaxed ${themeColors.subtext}`}>
              {explanation.symptomOverview}
            </p>
          </section>

          {/* Side by Side sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <section>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-orange-500">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
                </span>
                <h4 className="font-bold text-lg uppercase tracking-wider">Lifestyle Factors</h4>
              </div>
              <ul className="space-y-4">
                {explanation.contributingFactors.map((factor, i) => (
                  <li key={i} className={`p-4 rounded-2xl border transition-all duration-300 hover:translate-x-1 ${themeColors.listItem}`}>
                    <p className="text-sm font-medium leading-relaxed">{factor}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-green-500">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                </span>
                <h4 className="font-bold text-lg uppercase tracking-wider">Gentle Care</h4>
              </div>
              <ul className="space-y-4">
                {explanation.selfCare.map((item, i) => (
                  <li key={i} className={`p-4 rounded-2xl border transition-all duration-300 hover:translate-x-1 ${themeColors.listItem}`}>
                    <p className="text-sm font-medium leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Seek Help Grid */}
          <section className={`rounded-[2rem] p-8 border ${isDark ? 'bg-amber-900/10 border-amber-900/30' : 'bg-amber-50/50 border-amber-100'}`}>
            <div className="flex items-center gap-3 mb-8">
              <span className="text-amber-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </span>
              <h4 className="font-bold text-xl">Watch for these signs</h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {explanation.whenToSeekHelp.map((sign, i) => (
                <div key={i} className={`p-4 rounded-xl flex items-center gap-3 font-semibold text-sm shadow-sm transition-all duration-300 ${isDark ? 'bg-slate-900 text-slate-300 border-slate-800' : 'bg-white text-slate-700 border-slate-100'}`}>
                   <div className="w-2 h-2 rounded-full bg-amber-500 shadow-lg shadow-amber-500/50"></div>
                   {sign}
                </div>
              ))}
            </div>
          </section>

          {/* Reassurance */}
          <div className="text-center pt-8 border-t border-slate-100/10">
             <p className={`text-xl font-serif italic mb-6 leading-relaxed ${themeColors.subtext}`}>
                {explanation.reassurance}
             </p>
             <div className={`inline-flex items-center gap-3 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] border shadow-sm ${
               isDark ? 'bg-indigo-900/20 text-indigo-400 border-indigo-900/30' : 
               isSerenity ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 
               'bg-blue-50 text-blue-700 border-blue-100'
             }`}>
                You are supported
             </div>
          </div>
        </div>

        {/* Disclaimer Footer */}
        <div className={`p-8 text-[10px] text-center font-bold tracking-widest uppercase opacity-40 transition-colors duration-500 ${isDark ? 'bg-slate-950 text-slate-500' : 'bg-slate-900 text-white'}`}>
          {explanation.disclaimer}
        </div>
      </div>
    </div>
  );
};

export default ExplanationDisplay;
