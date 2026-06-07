import React from 'react';
import { ShieldCheck, Layers, ClipboardCheck, Clock, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LabTestCard({ pkg, onBook }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-3xl glass-panel glow-card bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 p-5 flex flex-col justify-between h-full hover:shadow-lg transition-all"
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="flex justify-between items-start">
          <span className="text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 bg-secondary/15 text-secondary border border-secondary/20 rounded-md">
            Best Value
          </span>
          <div className="flex items-center gap-1.5 text-xs text-primary font-semibold">
            <Clock className="h-4 w-4" /> Reports in {pkg.time}
          </div>
        </div>

        {/* Title */}
        <div className="space-y-1">
          <h3 className="font-extrabold text-sm sm:text-base text-gray-900 dark:text-white leading-tight">
            {pkg.name}
          </h3>
          <div className="flex items-center gap-1.5 text-[11px] text-gray-500 font-medium">
            <Layers className="h-3.5 w-3.5" />
            <span>Includes {pkg.testsCount} Bio-markers / Tests</span>
          </div>
        </div>

        {/* Checked Parameters */}
        <div className="space-y-1.5 pt-3 border-t border-gray-50 dark:border-gray-800/50">
          <span className="text-[9px] font-extrabold uppercase tracking-wider text-gray-400 block">Covered Biomarkers</span>
          <div className="space-y-1">
            {pkg.included.slice(0, 4).map((item, index) => (
              <div key={index} className="flex items-center gap-1.5 text-[10px] text-gray-500 dark:text-gray-400">
                <CheckCircle className="h-3 w-3 text-secondary shrink-0" />
                <span className="truncate">{item}</span>
              </div>
            ))}
            {pkg.included.length > 4 && (
              <span className="text-[9px] font-bold text-primary block mt-0.5">+{pkg.included.length - 4} more parameters</span>
            )}
          </div>
        </div>
      </div>

      {/* Footer: Price & Booking */}
      <div className="flex items-center justify-between pt-4 mt-5 border-t border-gray-150 dark:border-gray-800">
        <div>
          <span className="text-[9px] text-gray-400 block uppercase tracking-wider">Total Charge</span>
          <span className="text-base font-extrabold text-secondary">${pkg.price}</span>
        </div>

        <button
          onClick={() => onBook(pkg)}
          className="py-2.5 px-4 bg-primary text-white text-xs font-bold rounded-xl shadow-[0_3px_10px_rgba(37,99,235,0.15)] hover:opacity-90 transition-opacity flex items-center gap-1"
        >
          <ClipboardCheck className="h-3.5 w-3.5" /> Schedule Test
        </button>
      </div>
    </motion.div>
  );
}
