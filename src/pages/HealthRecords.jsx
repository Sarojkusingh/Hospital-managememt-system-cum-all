import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import HealthRecordCard from '../components/HealthRecordCard';
import HealthTimeline from '../components/HealthTimeline';
import { 
  FileSpreadsheet, ShieldAlert, Award, Calendar, 
  ArrowDownToLine, Share2, UserCheck, Plus, CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function HealthRecords() {
  const { user, healthRecords } = useContext(AppContext);
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Lab Report', 'Consultation', 'Radiology'];

  const filteredRecords = healthRecords.filter(rec => {
    return activeFilter === 'All' || rec.category === activeFilter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* 1. EHR Dashboard Header with Patient summary cards */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Patient EHR metadata summaries card */}
        <div className="lg:col-span-4 rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 space-y-6">
          <div className="flex gap-4 items-center">
            <img src={user.avatar} className="h-16 w-16 rounded-2xl object-cover border-2 border-primary/20" alt="avatar" />
            <div>
              <h2 className="font-extrabold text-sm sm:text-base text-gray-900 dark:text-white leading-none">{user.name}</h2>
              <span className="text-[10px] text-primary font-bold mt-1 block">ID: {user.medicalId}</span>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-850">
            <div className="flex justify-between text-xs pb-2.5 border-b border-gray-50 dark:border-gray-850">
              <span className="text-gray-400">Blood Group:</span>
              <span className="font-bold text-gray-900 dark:text-white">{user.bloodGroup}</span>
            </div>
            <div className="flex justify-between text-xs pb-2.5 border-b border-gray-50 dark:border-gray-850">
              <span className="text-gray-400">Patient Age:</span>
              <span className="font-bold text-gray-900 dark:text-white">{user.age} Years</span>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] text-gray-400 font-extrabold uppercase tracking-wider block">Drug/Allergy Alerts</span>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {user.allergies.map(alg => (
                  <span key={alg} className="text-[9px] font-bold py-1 px-2.5 bg-emergency/10 border border-emergency/25 rounded-lg text-emergency">
                    ⚠️ {alg}
                  </span>
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] text-gray-400 font-extrabold uppercase tracking-wider block">Chronic Pathology logs</span>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {user.chronicDiseases.map(dis => (
                  <span key={dis} className="text-[9px] font-bold py-1 px-2.5 bg-yellow-500/10 border border-yellow-500/20 text-yellow-600 dark:text-yellow-400 rounded-lg">
                    {dis}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Timeline view */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 sm:p-8 space-y-6">
            <div className="flex justify-between items-center pb-3 border-b border-gray-50 dark:border-gray-850">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="h-5 w-5 text-primary animate-pulse" />
                <div>
                  <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">Medical Timeline (EHR)</h3>
                  <p className="text-[10px] text-gray-400">HIPAA compliant electronic records timeline.</p>
                </div>
              </div>
            </div>

            <HealthTimeline records={healthRecords} />
          </div>
        </div>

      </section>

      {/* 2. Document records list & Filters */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <h2 className="text-xl font-black text-gray-900 dark:text-white">Digital Health Repository</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">Filter and audit medical prescription slips and lab tests.</p>
          </div>
          
          {/* Filters */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none w-full sm:w-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${activeFilter === cat ? 'bg-primary text-white shadow-sm' : 'bg-gray-50 dark:bg-slate-800/40 border border-gray-100 dark:border-gray-800 text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Record Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredRecords.map(record => (
            <HealthRecordCard key={record.id} record={record} />
          ))}
        </div>
      </section>

      {/* 3. Vaccination Schedule tracking */}
      <section className="rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 sm:p-8 space-y-6 max-w-4xl">
        <h3 className="font-extrabold text-sm sm:text-base text-gray-900 dark:text-white flex items-center gap-2">
          <UserCheck className="h-5 w-5 text-secondary animate-bounce" /> Immunization & Vaccination Logs
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {user.vaccinations.map((vac, idx) => (
            <div key={idx} className="p-4 bg-gray-50 dark:bg-slate-850 rounded-2xl border border-gray-100 dark:border-gray-800/80 space-y-2">
              <span className="text-[9px] font-extrabold text-secondary uppercase tracking-widest flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-secondary" /> {vac.status}
              </span>
              <h4 className="font-bold text-xs text-gray-950 dark:text-white leading-tight">{vac.name}</h4>
              <span className="text-[10px] text-gray-400 flex items-center gap-1 mt-1"><Calendar className="h-3 w-3" /> Administered: {vac.date}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
