import React from 'react';
import { Calendar, Heart, FileText, Activity, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HealthTimeline({ records }) {
  const getIcon = (cat) => {
    switch (cat) {
      case 'Lab Report':
        return <FileText className="h-4 w-4 text-secondary" />;
      case 'Consultation':
        return <Heart className="h-4 w-4 text-primary" />;
      case 'Radiology':
        return <Activity className="h-4 w-4 text-emergency" />;
      default:
        return <ShieldCheck className="h-4 w-4 text-teal-600" />;
    }
  };

  return (
    <div className="relative pl-6 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-0.5 before:bg-gray-100 dark:before:bg-slate-800">
      {records.map((rec, idx) => (
        <motion.div 
          key={rec.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="relative group"
        >
          {/* Timeline Dot icon */}
          <div className="absolute -left-[27px] top-1.5 h-6 w-6 rounded-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 flex items-center justify-center shadow-sm group-hover:border-primary/50 transition-colors">
            {getIcon(rec.category)}
          </div>

          {/* Record body card */}
          <div className="rounded-2xl glass-panel bg-white dark:bg-slate-900/60 border border-gray-100 dark:border-gray-800/80 p-4 hover:border-gray-200 dark:hover:border-gray-800 hover:shadow-sm transition-all">
            <div className="flex justify-between items-start flex-wrap gap-2">
              <div>
                <span className="text-[9px] text-gray-400 font-medium flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {rec.date}
                </span>
                <h4 className="font-extrabold text-xs sm:text-sm text-gray-900 dark:text-white mt-1">
                  {rec.title}
                </h4>
                <p className="text-[10px] text-gray-500 mt-0.5">Consulted: {rec.doctor}</p>
              </div>
              <span className="text-[8px] font-extrabold uppercase tracking-widest px-2 py-0.5 bg-gray-50 dark:bg-slate-800/50 border border-gray-100 dark:border-gray-800 text-gray-500 rounded-md">
                {rec.category}
              </span>
            </div>
            
            <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mt-2.5 leading-relaxed bg-gray-50 dark:bg-slate-950/20 p-2.5 rounded-xl border border-gray-100 dark:border-gray-850">
              {rec.notes}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
