import React from 'react';
import { Category } from '../types';

interface CategoryNavProps {
  currentCategory: Category;
  onSelect: (cat: Category) => void;
  disabled: boolean;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({ currentCategory, onSelect, disabled }) => {
  return (
    <div className="absolute top-0 left-0 right-0 z-50 bg-gradient-to-b from-slate-900/95 to-slate-900/0 pt-4 pb-6 px-4">
        {/* Logo Area */}
        <div className="flex justify-between items-center mb-4 px-1">
            <h1 className="text-xl font-black italic tracking-tighter text-white">
                Briefly<span className="text-blue-500">.</span>
            </h1>
            <div className="text-[10px] text-slate-400 border border-slate-700 rounded px-2 py-0.5">
                BETA
            </div>
        </div>

        {/* Scrollable List */}
        <div className="flex space-x-3 overflow-x-auto no-scrollbar pb-1">
            {Object.values(Category).map((cat) => (
            <button
                key={cat}
                onClick={() => onSelect(cat)}
                disabled={disabled}
                className={`
                whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300
                ${currentCategory === cat 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50 scale-105' 
                    : 'bg-slate-800/80 text-slate-400 hover:bg-slate-700 hover:text-white border border-slate-700/50'}
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                `}
            >
                {cat}
            </button>
            ))}
        </div>
    </div>
  );
};