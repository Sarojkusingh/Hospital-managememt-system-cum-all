import React from 'react';
import { CalendarRange, Activity, ShieldCheck, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ElderCareCard({ title, desc, price, icon: Icon, onBook }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-3xl glass-panel glow-card bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 p-5 flex flex-col justify-between h-full hover:shadow-lg transition-all"
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="flex gap-4 items-start">
          <div className="p-3 bg-secondary/15 rounded-2xl">
            <Icon className="h-6 w-6 text-secondary" />
          </div>
          <div>
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-primary flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5" /> Certified Specialist
            </span>
            <h3 className="font-extrabold text-sm sm:text-base text-gray-900 dark:text-white mt-1">
              {title}
            </h3>
          </div>
        </div>

        {/* Desc */}
        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
          {desc}
        </p>

        {/* Detail specs */}
        <div className="flex justify-between items-center bg-gray-50 dark:bg-slate-800/40 p-3 rounded-2xl text-[11px] text-gray-500">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-gray-400" /> Hourly or Daily
          </span>
          <span className="flex items-center gap-1">
            <CalendarRange className="h-3.5 w-3.5 text-gray-400" /> Recurring Plans
          </span>
        </div>
      </div>

      {/* Pricing & Booking */}
      <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-50 dark:border-gray-800">
        <div>
          <span className="text-[9px] text-gray-400 block uppercase tracking-wider">Service Fee</span>
          <span className="text-sm sm:text-base font-extrabold text-secondary">{price}</span>
        </div>

        <button
          onClick={() => onBook(title)}
          className="py-2 px-3.5 bg-primary text-white text-xs font-bold rounded-xl hover:opacity-90 transition-opacity flex items-center gap-1"
        >
          Book Caregiver
        </button>
      </div>
    </motion.div>
  );
}
