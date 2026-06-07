import React from 'react';
import { Filter, RotateCcw, Star, DollarSign, Languages } from 'lucide-react';

export default function FilterPanel({ 
  filters, 
  setFilters, 
  specialties = [], 
  languages = [] 
}) {
  const handleSpecialtyToggle = (spec) => {
    setFilters(prev => {
      const active = prev.specialty.includes(spec)
        ? prev.specialty.filter(s => s !== spec)
        : [...prev.specialty, spec];
      return { ...prev, specialty: active };
    });
  };

  const handleLanguageToggle = (lang) => {
    setFilters(prev => {
      const active = prev.languages.includes(lang)
        ? prev.languages.filter(l => l !== lang)
        : [...prev.languages, lang];
      return { ...prev, languages: active };
    });
  };

  const resetFilters = () => {
    setFilters({
      specialty: [],
      maxFee: 200,
      minRating: 0,
      languages: []
    });
  };

  return (
    <div className="rounded-3xl glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-5 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center pb-3 border-b border-gray-50 dark:border-gray-800/65">
        <div className="flex items-center gap-2 font-bold text-sm">
          <Filter className="h-4 w-4 text-primary" /> Filter Options
        </div>
        <button 
          onClick={resetFilters}
          className="text-xs text-gray-400 hover:text-primary transition-colors flex items-center gap-1"
        >
          <RotateCcw className="h-3 w-3" /> Reset All
        </button>
      </div>

      {/* Specialties filter */}
      <div className="space-y-2.5">
        <label className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Specialty Area</label>
        <div className="flex flex-wrap gap-1.5">
          {specialties.map(spec => {
            const isSelected = filters.specialty.includes(spec);
            return (
              <button
                key={spec}
                onClick={() => handleSpecialtyToggle(spec)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${isSelected ? 'bg-primary text-white border border-primary' : 'bg-gray-50 dark:bg-slate-800/40 border border-gray-100 dark:border-gray-800 text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
              >
                {spec}
              </button>
            );
          })}
        </div>
      </div>

      {/* Consult Fee slider */}
      <div className="space-y-2.5">
        <div className="flex justify-between items-center">
          <label className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Consultation Fee</label>
          <span className="text-xs font-bold text-secondary flex items-center"><DollarSign className="h-3 w-3" />Max: ${filters.maxFee}</span>
        </div>
        <input 
          type="range" 
          min="50" 
          max="200" 
          step="10"
          value={filters.maxFee}
          onChange={(e) => setFilters(prev => ({ ...prev, maxFee: parseInt(e.target.value) }))}
          className="w-full h-1 bg-gray-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary"
        />
        <div className="flex justify-between text-[10px] text-gray-400">
          <span>$50</span>
          <span>$200</span>
        </div>
      </div>

      {/* Minimum Rating */}
      <div className="space-y-2.5">
        <label className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Minimum Rating</label>
        <div className="grid grid-cols-5 gap-1.5">
          {[0, 4.5, 4.7, 4.8, 4.9].map(rating => {
            const isSelected = filters.minRating === rating;
            return (
              <button
                key={rating}
                onClick={() => setFilters(prev => ({ ...prev, minRating: rating }))}
                className={`py-1.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-0.5 transition-all ${isSelected ? 'border-primary bg-primary/10 text-primary font-bold' : 'border-gray-200 dark:border-gray-800 text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800/50'}`}
              >
                {rating === 0 ? 'All' : (
                  <>
                    {rating} <Star className="h-3 w-3 fill-primary stroke-primary" />
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Languages */}
      <div className="space-y-2.5">
        <label className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 flex items-center gap-1"><Languages className="h-3.5 w-3.5 text-gray-400" />Languages spoken</label>
        <div className="flex flex-wrap gap-1.5">
          {languages.map(lang => {
            const isSelected = filters.languages.includes(lang);
            return (
              <button
                key={lang}
                onClick={() => handleLanguageToggle(lang)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${isSelected ? 'bg-secondary text-white border border-secondary' : 'bg-gray-50 dark:bg-slate-800/40 border border-gray-100 dark:border-gray-800 text-gray-500'}`}
              >
                {lang}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
