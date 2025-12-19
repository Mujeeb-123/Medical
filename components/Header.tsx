
import React from 'react';
import { Theme } from '../types';

interface HeaderProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
}

const Header: React.FC<HeaderProps> = ({ theme, onThemeChange }) => {
  const themes: { id: Theme; label: string; icon: string }[] = [
    { id: 'clinical', label: 'Clinical', icon: 'M12 2v20M2 12h20' },
    { id: 'serenity', label: 'Serenity', icon: 'M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-4.66-3.56-8.5-8.11-8.94' },
    { id: 'midnight', label: 'Midnight', icon: 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' },
  ];

  return (
    <header className={`sticky top-0 z-50 py-4 px-6 border-b transition-colors duration-500 glass ${
      theme === 'midnight' 
      ? 'bg-slate-900/60 border-slate-800' 
      : theme === 'serenity'
      ? 'bg-emerald-50/60 border-emerald-100'
      : 'bg-white/60 border-slate-200'
    }`}>
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transition-all duration-500 ${
            theme === 'midnight' ? 'bg-indigo-500 shadow-indigo-500/20' : 
            theme === 'serenity' ? 'bg-emerald-600 shadow-emerald-600/20' :
            'bg-blue-600 shadow-blue-600/20'
          }`}>
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M2 12h20"/></svg>
          </div>
          <div>
            <h1 className={`text-xl font-bold tracking-tight transition-colors duration-500 ${theme === 'midnight' ? 'text-white' : 'text-slate-900'}`}>
              HealTalk
            </h1>
            <p className={`text-[10px] font-bold uppercase tracking-widest ${theme === 'midnight' ? 'text-slate-400' : 'text-slate-500'}`}>
              AI Explainer
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 p-1 bg-black/5 rounded-full backdrop-blur-sm">
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => onThemeChange(t.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 flex items-center gap-1.5 ${
                theme === t.id 
                ? (t.id === 'midnight' ? 'bg-slate-800 text-white shadow-sm' : t.id === 'serenity' ? 'bg-emerald-600 text-white' : 'bg-white text-blue-600 shadow-sm')
                : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d={t.icon}/>
              </svg>
              <span className="hidden sm:inline">{t.label}</span>
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
