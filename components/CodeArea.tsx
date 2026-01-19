
import React from 'react';

interface CodeAreaProps {
  value: string;
  onChange: (val: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const CodeArea: React.FC<CodeAreaProps> = ({ value, onChange, onSubmit, isLoading }) => {
  return (
    <div className="flex flex-col h-full bg-slate-900 rounded-xl overflow-hidden shadow-2xl border border-slate-800">
      <div className="bg-slate-800 px-4 py-2 flex items-center justify-between border-bottom border-slate-700">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <span className="text-slate-400 text-xs font-medium uppercase tracking-widest">Exercise.swift</span>
      </div>
      <textarea
        className="flex-grow p-4 bg-transparent text-blue-300 code-font text-sm focus:outline-none resize-none selection:bg-blue-500/30"
        spellCheck={false}
        placeholder="// Scrivi qui la tua soluzione..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className="p-4 bg-slate-800/50 flex justify-end">
        <button
          onClick={onSubmit}
          disabled={isLoading || !value.trim()}
          className={`px-6 py-2 rounded-lg font-semibold text-sm transition-all ${
            isLoading || !value.trim()
              ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
              : 'bg-blue-500 text-white hover:bg-blue-400 active:scale-95'
          }`}
        >
          {isLoading ? 'Analisi...' : 'Invia Risposta'}
        </button>
      </div>
    </div>
  );
};

export default CodeArea;
