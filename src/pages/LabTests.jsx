import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import LabTestCard from '../components/LabTestCard';
import { 
  ClipboardCheck, Clock, MapPin, User, Calendar, 
  Sparkles, CheckCircle2, ShieldCheck 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LabTests() {
  const { labPackagesList, labBookings, bookLabTest } = useContext(AppContext);
  const [selectedPkg, setSelectedPkg] = useState(null);
  const [date, setDate] = useState('2026-06-09');
  const [timeSlot, setTimeSlot] = useState('08:00 AM - 10:00 AM');
  const [showScheduleForm, setShowScheduleForm] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleBookClick = (pkg) => {
    setSelectedPkg(pkg);
    setShowScheduleForm(true);
  };

  const handleConfirmSchedule = (e) => {
    e.preventDefault();
    if (!selectedPkg) return;
    bookLabTest(selectedPkg.id, date, timeSlot);
    setShowScheduleForm(false);
    setBookingSuccess(true);
    setTimeout(() => setBookingSuccess(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* 1. Promotional Header */}
      <section className="bg-gradient-to-tr from-amber-550/15 via-slate-900/5 to-amber-550/10 border border-amber-500/20 rounded-[36px] p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6 bg-amber-500/10">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-550 text-white text-[10px] font-extrabold rounded-full uppercase tracking-wider bg-amber-550/90 bg-amber-600">
            <Sparkles className="h-4 w-4" /> Home Sample Collection
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 dark:text-white leading-tight">
            Diagnostic & Lab Packages
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-lg leading-relaxed">
            Schedule comprehensive clinical diagnostic tests. A certified home phlebotomist arrives at your preferred time slot. Reports uploaded digitally within 12-24 hours.
          </p>
        </div>
        
        <div className="text-8xl select-none hidden md:block">
          🔬🩸
        </div>
      </section>

      {/* Booking success overlay alert */}
      <AnimatePresence>
        {bookingSuccess && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-emerald-500 text-white font-bold text-xs py-3 px-6 rounded-2xl shadow-xl flex items-center gap-2"
          >
            <CheckCircle2 className="h-4 w-4" /> Diagnostic booking confirmed! Home sample collectors dispatched.
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Main content grids */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left catalog */}
        <div className="lg:col-span-8 space-y-4">
          <div>
            <h2 className="text-xl font-black text-gray-900 dark:text-white">Pathology & Wellness Profiles</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">Available panels certified under local laboratory guidelines.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {labPackagesList.map(pkg => (
              <LabTestCard key={pkg.id} pkg={pkg} onBook={handleBookClick} />
            ))}
          </div>
        </div>

        {/* Right Dashboard Active lists */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 space-y-5">
            <h3 className="font-extrabold text-sm text-gray-990 dark:text-white pb-3 border-b border-gray-50 dark:border-gray-850 flex items-center gap-2">
              <ClipboardCheck className="h-5 w-5 text-amber-600 animate-pulse" /> Active Test Schedules
            </h3>

            <div className="space-y-3">
              {labBookings.length === 0 ? (
                <div className="py-8 text-center text-xs text-gray-400">
                  No active laboratory tests currently scheduled.
                </div>
              ) : (
                labBookings.map(b => (
                  <div key={b.id} className="p-4 bg-gray-50 dark:bg-slate-800/40 rounded-2xl border border-gray-100 dark:border-gray-800/45 space-y-2">
                    <span className="text-[9px] font-extrabold text-amber-600 uppercase tracking-widest flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 py-0.5 px-2 rounded-md">
                      ● {b.status}
                    </span>
                    <h4 className="font-extrabold text-xs text-gray-950 dark:text-white leading-tight">{b.packageName}</h4>
                    <div className="space-y-1 text-[10px] text-gray-500 pt-1.5 border-t border-gray-100 dark:border-gray-800">
                      <p><Calendar className="h-3.5 w-3.5 inline mr-1" /> Scheduled: {b.date}</p>
                      <p><Clock className="h-3.5 w-3.5 inline mr-1" /> Slot: {b.timeSlot}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </aside>

      </div>

      {/* Scheduling form overlay modal */}
      <AnimatePresence>
        {showScheduleForm && selectedPkg && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 relative"
            >
              <button 
                onClick={() => setShowScheduleForm(false)}
                className="absolute top-4 right-4 p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400"
              >
                ✕
              </button>

              <form onSubmit={handleConfirmSchedule} className="space-y-5">
                <div className="text-center space-y-1">
                  <span className="text-[9px] font-extrabold uppercase text-gray-400 block">Schedule Collection</span>
                  <h3 className="font-extrabold text-base text-gray-950 dark:text-white">{selectedPkg.name}</h3>
                  <span className="text-xs text-secondary font-bold">${selectedPkg.price}</span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="space-y-1">
                    <label className="text-gray-400">Choose Collection Date</label>
                    <input 
                      type="date" 
                      value={date} 
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 outline-none" 
                      required 
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-gray-400">Preferable Time Window</label>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 outline-none"
                    >
                      <option value="06:00 AM - 08:00 AM">06:00 AM - 08:00 AM (Early collector)</option>
                      <option value="08:00 AM - 10:00 AM">08:00 AM - 10:00 AM (Standard morning)</option>
                      <option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM (Late morning)</option>
                      <option value="02:00 PM - 04:00 PM">02:00 PM - 04:00 PM (Afternoon collector)</option>
                    </select>
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-800/40 p-3 rounded-2xl flex gap-2 text-[9px] text-gray-500 leading-normal">
                  <ShieldCheck className="h-4.5 w-4.5 text-secondary shrink-0 mt-0.5" />
                  <span>Phlebotomists are fully vaccinated and adhere to sanitization protocols. Fasting may be required based on biomarker specs.</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-primary text-white text-xs font-bold rounded-xl shadow-md hover:opacity-90"
                >
                  Book Home Sample Collection (${selectedPkg.price})
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
