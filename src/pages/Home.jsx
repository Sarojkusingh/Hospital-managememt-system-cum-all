import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { 
  Heart, Activity, ShieldCheck, Star, Users, MapPin, 
  ArrowRight, ShieldAlert, Zap, Calendar, ClipboardCheck, 
  PhoneCall, Stethoscope, Pill, Ambulance, FileSpreadsheet,
  HeartPulse, GraduationCap
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const { user, doctorsList } = useContext(AppContext);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const modules = [
    { name: 'Find Doctors', path: '/find-doctors', icon: Stethoscope, desc: 'Consult certified specialists online/offline', color: 'text-primary bg-primary/10 border-primary/20 hover:border-primary/45' },
    { name: '10-Min Medicines', path: '/medicine-delivery', icon: Pill, desc: 'Get prescribed medication in 10 minutes', color: 'text-secondary bg-secondary/10 border-secondary/20 hover:border-secondary/45' },
    { name: 'SOS Ambulance', path: '/ambulance-booking', icon: Ambulance, desc: 'Immediate trauma & ICU dispatch tracker', color: 'text-emergency bg-emergency/10 border-emergency/20 hover:border-emergency/45' },
    { name: 'Elder Care Plans', path: '/elder-care', icon: HeartPulse, desc: 'Home nurse & caregiver support services', color: 'text-teal-600 bg-teal-500/10 border-teal-500/20 hover:border-teal-500/45' },
    { name: 'Diagnostics & Labs', path: '/lab-tests', icon: ClipboardCheck, desc: 'Book tests with home sample collection', color: 'text-amber-600 bg-amber-500/10 border-amber-500/20 hover:border-amber-500/45' },
    { name: 'Health Records (EHR)', path: '/health-records', icon: FileSpreadsheet, desc: 'Secure medical charts, labs & schedules', color: 'text-indigo-600 bg-indigo-500/10 border-indigo-500/20 hover:border-indigo-500/45' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-16 pb-20 pt-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* 1. Hero Spotlight */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4 lg:pt-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs text-primary font-bold animate-float">
            <ShieldCheck className="h-4 w-4" /> Comprehensive Healthcare Super-App
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-950 dark:text-white leading-[1.08] tracking-tight">
            Integrated Clinical Ecosystem <br />
            <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-shimmer">
              Right at Your Fingerprints
            </span>
          </h1>

          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 max-w-xl leading-relaxed">
            Consolidating certified doctor consultations, a 10-minute pharmaceutical delivery network, emergency ambulance GPS dispatches, diagnostics, and family health charts into one single seamless ecosystem.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link 
              to="/find-doctors" 
              className="py-3.5 px-6 bg-primary text-white text-xs sm:text-sm font-bold rounded-2xl shadow-[0_4px_15px_rgba(37,99,235,0.25)] hover:opacity-90 transition-all flex items-center gap-1.5"
            >
              Consult a Specialist <ArrowRight className="h-4 w-4" />
            </Link>
            <Link 
              to="/medicine-delivery" 
              className="py-3.5 px-6 bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs sm:text-sm font-bold rounded-2xl border border-gray-200 dark:border-gray-800 hover:bg-slate-800 dark:hover:bg-gray-50 transition-colors"
            >
              Order Medicines (10m)
            </Link>
          </div>
        </div>

        {/* Hero Banner Grid Visual */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4 relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-secondary/5 -z-10 rounded-full blur-3xl"></div>
          
          <div className="space-y-4">
            <div className="p-5 bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-sm text-center">
              <span className="text-3xl">🚑</span>
              <h4 className="font-extrabold text-xs mt-2.5">Ambulance SOS</h4>
              <p className="text-[10px] text-gray-400 mt-1">Smart GPS routing</p>
            </div>
            
            <div className="p-5 bg-gradient-to-br from-primary to-primary-dark text-white rounded-3xl shadow-md">
              <span className="text-2xl">👩‍⚕️</span>
              <h4 className="font-extrabold text-xs mt-2.5">6+ Specialists</h4>
              <p className="text-[10px] text-white/80 mt-1">24/7 Virtual clinic</p>
            </div>
          </div>

          <div className="space-y-4 pt-8">
            <div className="p-5 bg-gradient-to-br from-secondary to-secondary-dark text-white rounded-3xl shadow-md">
              <span className="text-2xl">💊</span>
              <h4 className="font-extrabold text-xs mt-2.5">10m Delivery</h4>
              <p className="text-[10px] text-white/80 mt-1">Pharmacy network</p>
            </div>
            
            <div className="p-5 bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-sm text-center">
              <span className="text-3xl">📁</span>
              <h4 className="font-extrabold text-xs mt-2.5">Digital EHR</h4>
              <p className="text-[10px] text-gray-400 mt-1">HIPAA Encrypted</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Modules navigation */}
      <section className="space-y-6">
        <div className="text-center space-y-1.5 max-w-xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white">Unified Medical Ecosystem</h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Everything you require, consolidated in a single page.</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {modules.map((mod, i) => {
            const Icon = mod.icon;
            return (
              <motion.div key={i} variants={itemVariants}>
                <Link 
                  to={mod.path}
                  className={`group block p-6 rounded-3xl border transition-all duration-300 h-full ${mod.color} glow-card bg-white dark:bg-slate-900`}
                >
                  <div className="flex justify-between items-start">
                    <div className="p-3 bg-white dark:bg-slate-950 rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                      <Icon className="h-6 w-6" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-gray-400 group-hover:translate-x-1.5 transition-transform" />
                  </div>
                  <h3 className="font-extrabold text-base text-gray-900 dark:text-white mt-5">
                    {mod.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">
                    {mod.desc}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* 3. Promo Banner - 10-Minute Medicine Delivery */}
      <section className="rounded-[36px] bg-gradient-to-r from-indigo-900 to-slate-950 text-white p-8 lg:p-12 relative overflow-hidden shadow-2xl border border-white/5">
        <div className="absolute top-0 right-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl -z-10"></div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5">
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-secondary text-white text-[10px] font-extrabold rounded-full uppercase tracking-wider">
              <Zap className="h-3 w-3 fill-white" /> Ultra-Fast Delivery
            </span>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
              Get Prescription Medicines <br className="hidden sm:block" />
              Delivered In 10 Minutes!
            </h2>
            
            <p className="text-xs sm:text-sm text-gray-300 max-w-lg leading-relaxed">
              Our automated nearby pharmacy system matches and dispatches medications via high-priority lanes. Upload your medical slip and let our OCR system catalog items instantly.
            </p>

            <div className="flex gap-4">
              <Link 
                to="/medicine-delivery" 
                className="py-3 px-5 bg-white text-slate-950 text-xs font-bold rounded-xl hover:opacity-90 transition-opacity"
              >
                Go to Pharmacy
              </Link>
              <Link 
                to="/medicine-delivery"
                className="py-3 px-5 bg-slate-900/50 hover:bg-slate-900/80 border border-white/10 text-white text-xs font-bold rounded-xl transition-all"
              >
                Upload Prescription
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center text-8xl hidden lg:flex select-none">
            🚀💊
          </div>
        </div>
      </section>

      {/* 4. Statistics Banner */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-8 bg-gray-50 dark:bg-slate-900/40 rounded-[36px] border border-gray-100 dark:border-gray-800/60 text-center">
        <div>
          <span className="text-2xl sm:text-3xl font-black text-primary block">6+</span>
          <span className="text-[10px] text-gray-400 uppercase tracking-widest font-extrabold mt-1 block">Physician Specialists</span>
        </div>
        <div>
          <span className="text-2xl sm:text-3xl font-black text-secondary block">10 mins</span>
          <span className="text-[10px] text-gray-400 uppercase tracking-widest font-extrabold mt-1 block">Avg Medicine Delivery</span>
        </div>
        <div>
          <span className="text-2xl sm:text-3xl font-black text-emergency block">99.8%</span>
          <span className="text-[10px] text-gray-400 uppercase tracking-widest font-extrabold mt-1 block">SOS Dispatch Success</span>
        </div>
        <div>
          <span className="text-2xl sm:text-3xl font-black text-teal-600 block">HIPAA</span>
          <span className="text-[10px] text-gray-400 uppercase tracking-widest font-extrabold mt-1 block">EHR Encryption Standards</span>
        </div>
      </section>

      {/* 5. Insurance Partnership highlight */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-5">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary text-[10px] font-extrabold rounded-full uppercase tracking-wider">
            Health Insurance
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white leading-tight">
            Integrated Claims with Premium Providers
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
            Link policies from major providers including Blue Shield, Aetna, and Cigna. Submit co-pay forms and track clinical claims live directly inside your dashboard.
          </p>
          <div className="pt-2">
            <Link 
              to="/insurance" 
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1.5"
            >
              Explore Partners & Claims <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Cards showcase */}
        <div className="bg-gray-100 dark:bg-slate-950 p-6 sm:p-8 rounded-[36px] border border-gray-200 dark:border-gray-850 grid grid-cols-3 gap-4">
          {['Blue Shield', 'Aetna', 'Cigna'].map((ins, idx) => (
            <div key={idx} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-gray-800 text-center flex flex-col justify-center items-center h-24 shadow-sm hover:border-primary/20 transition-colors">
              <span className="text-xs font-bold text-gray-950 dark:text-white">{ins}</span>
              <span className="text-[8px] text-emerald-500 font-extrabold mt-1">✓ Active Partner</span>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Professional Doctor showcase grid */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-black text-gray-900 dark:text-white">Certified Specialists</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">Consult with highly rated specialists available today.</p>
          </div>
          <Link to="/find-doctors" className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
            See All Doctors <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {doctorsList.slice(0, 3).map(doctor => (
            <div key={doctor.id} className="h-full">
              {/* Doctor Card Component */}
              <div className="rounded-3xl glass-panel glow-card bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-5 flex flex-col justify-between h-full hover:shadow-lg transition-all">
                <div className="space-y-4">
                  <div className="flex gap-4 items-start">
                    <img src={doctor.avatar} alt={doctor.name} className="w-16 h-16 rounded-2xl object-cover border border-primary/25" />
                    <div>
                      <h3 className="font-extrabold text-sm sm:text-base text-gray-900 dark:text-white leading-tight">{doctor.name}</h3>
                      <p className="text-xs text-primary font-medium">{doctor.specialty}</p>
                      <div className="flex items-center gap-1 text-[11px] text-gray-500 mt-1">
                        <Star className="h-3 w-3 fill-amber-400 stroke-amber-400" />
                        <span className="font-bold text-gray-900 dark:text-white">{doctor.rating}</span>
                        <span>({doctor.reviews} Reviews)</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 leading-relaxed border-t border-gray-50 dark:border-gray-800 pt-3">
                    {doctor.bio}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-50 dark:border-gray-800">
                  <div>
                    <span className="text-[9px] text-gray-400 block uppercase">Fee</span>
                    <span className="text-sm font-bold text-secondary">${doctor.fee}</span>
                  </div>
                  <Link to={`/doctor/${doctor.id}`} className="py-2 px-3 bg-primary text-white text-xs font-bold rounded-xl hover:opacity-90">
                    Book Consult
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
