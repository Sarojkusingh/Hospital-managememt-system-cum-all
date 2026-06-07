import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import ElderCareCard from '../components/ElderCareCard';
import { 
  Heart, Users, HeartPulse, Sparkles, Activity, Clock, ShieldAlert,
  ClipboardCheck, TrendingUp, Thermometer, BrainCircuit, Check, Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ElderCareServices() {
  const { 
    vitalsHistory, addVitalLog, reminders, toggleReminder, 
    addFamilyMember, familyMembers 
  } = useContext(AppContext);

  const [activeSubTab, setActiveSubTab] = useState('services'); // services, vitals, reminders
  const [bookSuccess, setBookSuccess] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  // Vital log form inputs
  const [bpSys, setBpSys] = useState('120');
  const [bpDia, setBpDia] = useState('80');
  const [heartRate, setHeartRate] = useState('72');
  const [spo2, setSpo2] = useState('98');
  const [temp, setTemp] = useState('98.4');

  const handleBookService = (title) => {
    setSelectedService(title);
    setBookSuccess(true);
    setTimeout(() => setBookSuccess(false), 3000);
  };

  const handleAddVitals = (e) => {
    e.preventDefault();
    addVitalLog({
      heartRate,
      bloodPressure: `${bpSys}/${bpDia}`,
      oxygen: spo2,
      temp
    });
    // Reset values
    setBpSys('120');
    setBpDia('80');
    setHeartRate('72');
    setSpo2('98');
    setTemp('98.4');
  };

  const careServices = [
    { title: 'Home Nursing Support', desc: 'Post-hospitalization recovery, IV therapy, wound dressing, and clinical care supervised by registered nurses.', price: '$35 / hour', icon: Users },
    { title: 'Geriatric Caregiver', desc: 'Assistance with daily living activities, meal prep, cognitive exercises, and companion care tailored for seniors.', price: '$20 / hour', icon: Heart },
    { title: 'Physiotherapy at Home', desc: 'Restoring mobility, pain mitigation regimens, and muscle strengthening for arthritis and rehabilitation.', price: '$45 / session', icon: HeartPulse }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* 1. Header Hero section */}
      <section className="bg-gradient-to-tr from-teal-550/15 via-primary/5 to-teal-550/10 border border-teal-500/20 rounded-[36px] p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-550 text-white text-[10px] font-extrabold rounded-full uppercase tracking-wider bg-teal-500">
            <Sparkles className="h-4 w-4" /> Senior Citizen Support
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 dark:text-white leading-tight">
            Elder Care Ecosystem
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-lg leading-relaxed">
            Specialized caregiver directories, at-home physiotherapy, medicine reminders, and connected clinical telemetry tracking for elder family members.
          </p>
          
          <div className="flex gap-2.5 pt-1">
            {['services', 'vitals', 'reminders'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveSubTab(tab)}
                className={`px-4 py-2 border rounded-xl text-xs font-bold transition-all cursor-pointer ${activeSubTab === tab ? 'bg-teal-500 text-white border-teal-500' : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-gray-800 text-gray-500'}`}
              >
                {tab === 'services' ? 'Services Catalog' : tab === 'vitals' ? 'Vitals Telemetry' : 'Medication Alarms'}
              </button>
            ))}
          </div>
        </div>
        
        <div className="text-8xl select-none hidden md:block">
          👵👴
        </div>
      </section>

      {/* Booking success overlay alert */}
      <AnimatePresence>
        {bookSuccess && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-emerald-500 text-white font-bold text-xs py-3 px-6 rounded-2xl shadow-xl flex items-center gap-2"
          >
            <Check className="h-4 w-4" /> {selectedService} request submitted successfully!
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Main Content Panels */}
      <AnimatePresence mode="wait">
        
        {/* Services Tab */}
        {activeSubTab === 'services' && (
          <motion.div
            key="services"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {careServices.map((srv, idx) => (
                <ElderCareCard
                  key={idx}
                  title={srv.title}
                  desc={srv.desc}
                  price={srv.price}
                  icon={srv.icon}
                  onBook={handleBookService}
                />
              ))}
            </div>

            {/* Senior Care plans promotion */}
            <div className="rounded-[36px] bg-gradient-to-r from-teal-900 to-emerald-950 text-white p-8 border border-white/5 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl"></div>
              <div className="max-w-xl space-y-4">
                <span className="text-[9px] font-extrabold uppercase bg-emerald-500 py-0.5 px-2 rounded">Premium Wellness</span>
                <h3 className="text-xl sm:text-2xl font-extrabold">All-Inclusive Senior Citizen Care Plans</h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Enroll in monthly premium caregiver bundles including daily health check visits, weekly physiotherapy recovery loops, and instant ICU transport backups.
                </p>
                <button 
                  onClick={() => handleBookService('Premium Senior Care Plan')}
                  className="py-2.5 px-4 bg-white text-teal-950 text-xs font-bold rounded-xl hover:opacity-95"
                >
                  Request Consultation Call
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Vitals Telemetry Tab */}
        {activeSubTab === 'vitals' && (
          <motion.div
            key="vitals"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Vitals chart and logs list */}
            <div className="lg:col-span-8 space-y-6">
              <div className="rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 space-y-6 shadow-sm">
                <div className="flex justify-between items-center pb-3 border-b border-gray-50 dark:border-gray-850">
                  <div className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-teal-500" />
                    <div>
                      <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">Mary Connor's Vitals</h3>
                      <p className="text-[10px] text-gray-400">Live clinical trends tracker.</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-extrabold text-teal-500 uppercase px-2.5 py-0.5 bg-teal-500/10 rounded-md">CONNECTED</span>
                </div>

                {/* Custom SVG line Chart */}
                <div className="h-48 bg-slate-50 dark:bg-slate-950/70 rounded-2xl border border-gray-200 dark:border-gray-800 flex items-center justify-center p-4 relative overflow-hidden">
                  <svg className="w-full h-full" viewBox="0 0 500 150">
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    {/* Grid lines */}
                    <line x1="0" y1="25" x2="500" y2="25" stroke="rgba(128,128,128,0.1)" strokeDasharray="5,5" />
                    <line x1="0" y1="75" x2="500" y2="75" stroke="rgba(128,128,128,0.1)" strokeDasharray="5,5" />
                    <line x1="0" y1="125" x2="500" y2="125" stroke="rgba(128,128,128,0.1)" strokeDasharray="5,5" />

                    {/* Chart path */}
                    <path
                      d={`M 0,${150 - vitalsHistory[0].heartRate} L 80,${150 - vitalsHistory[1].heartRate} L 160,${150 - vitalsHistory[2].heartRate} L 240,${150 - vitalsHistory[3].heartRate} L 320,${150 - vitalsHistory[4].heartRate} L 400,${150 - vitalsHistory[5].heartRate} L 480,${150 - vitalsHistory[6].heartRate}`}
                      fill="none"
                      stroke="#14b8a6"
                      strokeWidth="3"
                    />

                    {/* Gradient Area under curve */}
                    <path
                      d={`M 0,${150 - vitalsHistory[0].heartRate} L 80,${150 - vitalsHistory[1].heartRate} L 160,${150 - vitalsHistory[2].heartRate} L 240,${150 - vitalsHistory[3].heartRate} L 320,${150 - vitalsHistory[4].heartRate} L 400,${150 - vitalsHistory[5].heartRate} L 480,${150 - vitalsHistory[6].heartRate} L 480,150 L 0,150 Z`}
                      fill="url(#chartGrad)"
                    />

                    {/* Dots */}
                    {vitalsHistory.map((pt, idx) => (
                      <circle
                        key={idx}
                        cx={idx * 80}
                        cy={150 - pt.heartRate}
                        r="4.5"
                        fill="#090d16"
                        stroke="#14b8a6"
                        strokeWidth="2.5"
                      />
                    ))}
                  </svg>
                  <span className="absolute bottom-2 right-4 text-[9px] text-gray-400 font-bold uppercase tracking-wider flex items-center gap-1">
                    <TrendingUp className="h-3.5 w-3.5 text-teal-500 animate-pulse" /> Heart rate history (BPM)
                  </span>
                </div>

                {/* Vitals summary cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { label: 'Heart Rate', val: `${vitalsHistory[vitalsHistory.length - 1].heartRate} bpm`, color: 'text-emerald-500 bg-emerald-500/5 border-emerald-500/20' },
                    { label: 'Blood Pressure', val: vitalsHistory[vitalsHistory.length - 1].bloodPressure, color: 'text-sky-500 bg-sky-500/5 border-sky-500/20' },
                    { label: 'SpO2 Oxygen', val: `${vitalsHistory[vitalsHistory.length - 1].oxygen}%`, color: 'text-primary bg-primary/5 border-primary/20' },
                    { label: 'Body Temp', val: `${vitalsHistory[vitalsHistory.length - 1].temp}°F`, color: 'text-teal-600 bg-teal-500/5 border-teal-500/20' }
                  ].map((vit, idx) => (
                    <div key={idx} className={`p-4 rounded-2xl border text-center ${vit.color}`}>
                      <span className="text-[10px] text-gray-400 block font-semibold">{vit.label}</span>
                      <span className="text-sm sm:text-base font-black block mt-1">{vit.val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Vitals input form */}
            <aside className="lg:col-span-4">
              <div className="rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 space-y-4">
                <h4 className="font-extrabold text-sm text-gray-900 dark:text-white pb-2.5 border-b border-gray-50 dark:border-gray-850">
                  Log Vitals Telemetry
                </h4>
                
                <form onSubmit={handleAddVitals} className="space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-gray-400">BP Systolic</label>
                      <input 
                        type="number" 
                        value={bpSys}
                        onChange={(e) => setBpSys(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 outline-none text-xs" 
                        required 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-gray-400">BP Diastolic</label>
                      <input 
                        type="number" 
                        value={bpDia} 
                        onChange={(e) => setBpDia(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 outline-none text-xs" 
                        required 
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-gray-400">Heart Rate (BPM)</label>
                    <input 
                      type="number" 
                      value={heartRate} 
                      onChange={(e) => setHeartRate(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 outline-none text-xs" 
                      required 
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-gray-400">SpO2 (%)</label>
                      <input 
                        type="number" 
                        value={spo2} 
                        onChange={(e) => setSpo2(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 outline-none text-xs" 
                        required 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-gray-400">Temp (°F)</label>
                      <input 
                        type="text" 
                        value={temp} 
                        onChange={(e) => setTemp(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 outline-none text-xs" 
                        required 
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-teal-500 text-white text-xs font-bold rounded-xl shadow-md hover:opacity-90"
                  >
                    Commit Vitals Log
                  </button>
                </form>
              </div>
            </aside>
          </motion.div>
        )}

        {/* Medication Alarms Tab */}
        {activeSubTab === 'reminders' && (
          <motion.div
            key="reminders"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="max-w-2xl mx-auto rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 space-y-6"
          >
            <div className="flex justify-between items-center pb-3 border-b border-gray-50 dark:border-gray-850">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-teal-500 animate-spin-slow" />
                <div>
                  <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">Active Medication Reminders</h3>
                  <p className="text-[10px] text-gray-400">Daily pharmaceutical compliance logs.</p>
                </div>
              </div>
              <span className="text-[9px] font-extrabold text-gray-400">4 alarms</span>
            </div>

            <div className="space-y-3.5">
              {reminders.map(rem => (
                <div 
                  key={rem.id} 
                  className={`p-4 rounded-2xl border flex justify-between items-center transition-all ${rem.taken ? 'bg-teal-500/5 border-teal-500/20' : 'bg-gray-50 dark:bg-slate-800/40 border-gray-100 dark:border-gray-800/40'}`}
                >
                  <div className="space-y-1">
                    <span className="text-[9px] font-extrabold uppercase text-primary tracking-wider">{rem.member}</span>
                    <h4 className="font-extrabold text-xs text-gray-900 dark:text-white leading-none">{rem.medicine}</h4>
                    <span className="text-[10px] text-gray-400 flex items-center gap-1"><Clock className="h-3 w-3" /> Scheduled for {rem.time}</span>
                  </div>
                  
                  <button
                    onClick={() => toggleReminder(rem.id)}
                    className={`h-9 w-9 rounded-full border flex items-center justify-center transition-all cursor-pointer ${rem.taken ? 'bg-teal-500 border-teal-500 text-white' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 hover:bg-gray-100 dark:hover:bg-gray-850 text-gray-400'}`}
                  >
                    <Check className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2 bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-100 dark:border-yellow-900/30 p-3 rounded-2xl text-[9px] text-yellow-800 dark:text-yellow-400 leading-normal">
              <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
              <span>Dose compliance alerts are synced with family account push systems. Double check with clinicians if dosage instructions change.</span>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
