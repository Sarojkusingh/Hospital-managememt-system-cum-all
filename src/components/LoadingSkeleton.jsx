import React from 'react';

export default function LoadingSkeleton({ type = 'card', count = 3 }) {
  const renderItems = () => {
    const arr = Array.from({ length: count });
    
    if (type === 'card') {
      return arr.map((_, i) => (
        <div key={i} className="rounded-3xl border border-gray-100 dark:border-gray-800 p-5 bg-white dark:bg-slate-900/60 space-y-4 animate-pulse">
          <div className="flex gap-4">
            <div className="h-16 w-16 bg-gray-200 dark:bg-slate-800 rounded-2xl shrink-0" />
            <div className="space-y-2 flex-1 pt-1.5">
              <div className="h-4 w-1/3 bg-gray-200 dark:bg-slate-800 rounded" />
              <div className="h-3 w-1/2 bg-gray-200 dark:bg-slate-800 rounded" />
            </div>
          </div>
          <div className="space-y-2 pt-2">
            <div className="h-3.5 w-full bg-gray-200 dark:bg-slate-800 rounded" />
            <div className="h-3.5 w-5/6 bg-gray-200 dark:bg-slate-800 rounded" />
          </div>
          <div className="flex justify-between items-center pt-4 mt-2">
            <div className="h-5 w-16 bg-gray-200 dark:bg-slate-800 rounded" />
            <div className="h-8 w-28 bg-gray-200 dark:bg-slate-800 rounded-xl" />
          </div>
        </div>
      ));
    }
    
    if (type === 'list') {
      return arr.map((_, i) => (
        <div key={i} className="flex gap-4 items-center py-3 border-b border-gray-100 dark:border-gray-800 last:border-0 animate-pulse">
          <div className="h-10 w-10 bg-gray-200 dark:bg-slate-800 rounded-full shrink-0" />
          <div className="space-y-1.5 flex-1">
            <div className="h-3.5 w-1/4 bg-gray-200 dark:bg-slate-800 rounded" />
            <div className="h-3 w-1/2 bg-gray-200 dark:bg-slate-800 rounded" />
          </div>
          <div className="h-6 w-12 bg-gray-200 dark:bg-slate-800 rounded" />
        </div>
      ));
    }

    return null;
  };

  return (
    <div className={type === 'card' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-1'}>
      {renderItems()}
    </div>
  );
}
