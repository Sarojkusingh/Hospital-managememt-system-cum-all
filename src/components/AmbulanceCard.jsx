import React from 'react';
import { ShieldAlert, Navigation, CircleDot, PlusCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AmbulanceCard({ type, onBook }) {
  const getDetails = () => {
    switch (type) {
      case 'Basic Ambulance':
        return {
          emoji: '🚑',
          price: '$2.50 / km',
          eta: '10 mins',
          features: ['Oxygen Support', 'Basic First Aid', 'Stretcher Board', 'EMT Onboard'],
          color: 'border-primary/20 dark:border-primary/30',
          badgeColor: 'bg-primary/10 text-primary'
        };
      case 'ICU Ambulance':
        return {
          emoji: '🚐',
          price: '$4.50 / km',
          eta: '8 mins',
          features: ['Mechanical Ventilator', 'ECG Monitor', 'Oxygen Cylinder', 'Critical Care Paramedic'],
          color: 'border-secondary/20 dark:border-secondary/30',
          badgeColor: 'bg-secondary/10 text-secondary'
        };
      case 'Cardiac Ambulance':
        return {
          emoji: '🚨',
          price: '$6.00 / km',
          eta: '5-7 mins',
          features: ['Defibrillator (AED)', 'Cardiac Telemetry', 'Advanced Trauma Kit', 'Cardiac Specialist Nurse'],
          color: 'border-emergency/20 dark:border-emergency/30',
          badgeColor: 'bg-emergency/10 text-emergency'
        };
      case 'Neonatal Ambulance':
        return {
          emoji: '🏥',
          price: '$5.00 / km',
          eta: '9 mins',
          features: ['Infant Incubator', 'Pediatric Ventilator', 'Specialized Warmers', 'Neonatal Nurse Practitioner'],
          color: 'border-teal-500/20 dark:border-teal-500/30',
          badgeColor: 'bg-teal-500/10 text-teal-600 dark:text-teal-400'
        };
      default:
        return {
          emoji: '🚑',
          price: '$2.00 / km',
          eta: '10 mins',
          features: ['Basic Kit'],
          color: 'border-gray-200 dark:border-gray-800',
          badgeColor: 'bg-gray-150 text-gray-700'
        };
    }
  };

  const details = getDetails();

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`rounded-3xl glass-panel glow-card bg-white dark:bg-slate-900 border p-5 flex flex-col justify-between h-full hover:shadow-lg transition-all ${details.color}`}
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-3">
            <span className="text-3xl sm:text-4xl animate-bounce">{details.emoji}</span>
            <div>
              <span className={`text-[9px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-md ${details.badgeColor}`}>
                Emergency Ready
              </span>
              <h3 className="font-extrabold text-sm sm:text-base text-gray-900 dark:text-white mt-1">
                {type}
              </h3>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-gray-400 block uppercase tracking-wider">Fare Rate</span>
            <span className="text-sm font-bold text-gray-900 dark:text-white">{details.price}</span>
          </div>
        </div>

        {/* ETA */}
        <div className="flex items-center gap-1.5 text-xs font-semibold text-emergency">
          <Navigation className="h-4 w-4 animate-pulse fill-emergency/10" />
          <span>Estimated arrival: {details.eta}</span>
        </div>

        {/* Feature List */}
        <div className="space-y-1.5 pt-3 border-t border-gray-100 dark:border-gray-800">
          <label className="text-[9px] font-extrabold uppercase tracking-wider text-gray-400 block">Equipment Checklist</label>
          <div className="grid grid-cols-2 gap-1.5">
            {details.features.map((f, i) => (
              <div key={i} className="flex items-center gap-1.5 text-[10px] text-gray-500 dark:text-gray-400">
                <CircleDot className="h-3 w-3 text-secondary shrink-0" />
                <span className="truncate">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Button */}
      <button
        onClick={() => onBook(type)}
        className="w-full mt-5 py-3 bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-gray-100 text-white dark:text-slate-900 text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1 shadow-sm"
      >
        <PlusCircle className="h-4 w-4" /> Book {type}
      </button>
    </motion.div>
  );
}
