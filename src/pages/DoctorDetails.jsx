import React, { useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { 
  ArrowLeft, Star, Heart, ShieldCheck, MapPin, 
  CalendarCheck, Award, MessageSquareHeart, ChevronRight 
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function DoctorDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { doctorsList } = useContext(AppContext);

  const doctor = doctorsList.find(d => d.id === id);

  if (!doctor) {
    return (
      <div className="max-w-md mx-auto py-20 text-center space-y-4">
        <h2 className="text-xl font-bold">Doctor Not Found</h2>
        <Link to="/find-doctors" className="text-primary hover:underline text-sm">Return to directory</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back navigation */}
      <button 
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-primary transition-colors font-bold cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" /> Back to listings
      </button>

      {/* Main Profile Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left main info */}
        <div className="lg:col-span-8 space-y-8">
          
          <div className="rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left">
              <img 
                src={doctor.avatar} 
                alt={doctor.name} 
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl object-cover border-2 border-primary/20 shadow-md"
              />
              <div className="space-y-2 flex-1">
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 bg-primary/10 text-primary border border-primary/25 rounded-md">
                  <ShieldCheck className="h-3.5 w-3.5 animate-pulse" /> Board Certified
                </span>
                
                <h1 className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white leading-tight">
                  {doctor.name}
                </h1>
                
                <p className="text-xs sm:text-sm text-primary font-bold">{doctor.specialty} Specialist</p>
                
                <div className="flex justify-center sm:justify-start items-center gap-4 flex-wrap text-xs text-gray-500 font-medium">
                  <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-amber-400 stroke-amber-400" /> <b>{doctor.rating}</b> ({doctor.reviews} Reviews)</span>
                  <span>•</span>
                  <span><b>{doctor.experience} yrs</b> Experience</span>
                </div>
              </div>
            </div>

            {/* Biography */}
            <div className="space-y-3 pt-6 border-t border-gray-100 dark:border-gray-850">
              <h3 className="font-bold text-sm text-gray-900 dark:text-white">Biography</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                {doctor.bio} Dr. {doctor.name.split(' ').pop()} provides comprehensive clinical treatment plans tailored to patient diagnostic histories. Committed to implementing preventative healthcare protocols.
              </p>
            </div>

            {/* Languages and Hospital specs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-gray-100 dark:border-gray-850">
              <div className="space-y-2">
                <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest block">Languages Spoken</span>
                <div className="flex gap-2">
                  {doctor.languages.map(lang => (
                    <span key={lang} className="text-xs font-bold py-1 px-3 bg-gray-50 dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-gray-850 text-gray-600 dark:text-gray-300">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest block">Primary Facility</span>
                <span className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-gray-400" /> {doctor.hospital}
                </span>
              </div>
            </div>
          </div>

          {/* Feedback & reviews */}
          <div className="rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 sm:p-8 space-y-6">
            <h3 className="font-extrabold text-sm sm:text-base text-gray-950 dark:text-white flex items-center gap-2">
              <MessageSquareHeart className="h-5 w-5 text-secondary" /> Patient Testimonials
            </h3>
            
            <div className="space-y-4">
              {[
                { author: 'Marcus D.', rating: 5, date: 'May 24, 2026', text: 'Amazing consult! Dr. Chen explained the cardiology reports with absolute clarity. Very caring approach.' },
                { author: 'Leticia G.', rating: 4, date: 'Apr 18, 2026', text: 'Extremely professional, slot started exactly on time. High-definition virtual consult was seamless.' }
              ].map((rev, idx) => (
                <div key={idx} className="p-4 bg-gray-50 dark:bg-slate-800/40 rounded-2xl border border-gray-100 dark:border-gray-800/40 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-extrabold">{rev.author}</span>
                    <span className="text-gray-400">{rev.date}</span>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />
                    ))}
                  </div>
                  <p className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{rev.text}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right consultation booking selector block */}
        <aside className="lg:col-span-4 lg:sticky lg:top-20">
          <div className="rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 space-y-6">
            <div className="text-center space-y-1">
              <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block">Standard Consultation Rate</span>
              <span className="text-3xl font-black text-secondary">${doctor.fee}</span>
              <span className="text-[10px] text-gray-400 block">Co-payment plans compatible</span>
            </div>

            <div className="space-y-3.5 pt-4 border-t border-gray-100 dark:border-gray-850">
              <div className="flex justify-between text-xs text-gray-500">
                <span>Next Available Slot:</span>
                <span className="font-extrabold text-gray-900 dark:text-white">{doctor.slots[0]}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>Consult Type:</span>
                <span className="font-extrabold text-gray-900 dark:text-white">Online Video / Clinic</span>
              </div>
            </div>

            <Link
              to={`/book/${doctor.id}`}
              className="w-full py-3.5 bg-primary text-white text-xs font-bold rounded-2xl shadow-[0_4px_12px_rgba(37,99,235,0.2)] hover:opacity-90 transition-opacity flex items-center justify-center gap-1"
            >
              <CalendarCheck className="h-4 w-4" /> Book Consultation <ChevronRight className="h-4 w-4" />
            </Link>

            <div className="text-center">
              <span className="text-[10px] text-gray-400">Cancel or reschedule for free up to 24h prior.</span>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
