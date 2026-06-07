import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle2, MessageSquare, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setName('');
    setEmail('');
    setMsg('');
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Page Header */}
      <div className="text-center space-y-1.5 max-w-xl mx-auto">
        <h1 className="text-3xl font-black text-gray-950 dark:text-white">Contact Health Desk</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Reach out for general assistance, claims verification, or system feedbacks.</p>
      </div>

      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-emerald-500 text-white font-bold text-xs py-3 px-6 rounded-2xl shadow-xl flex items-center gap-2"
          >
            <CheckCircle2 className="h-4 w-4" /> Message submitted. A support executive will respond shortly.
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Contact info cards */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 space-y-5">
            <h3 className="font-extrabold text-sm text-gray-950 dark:text-white flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary animate-pulse" /> Support Channels
            </h3>
            
            <div className="space-y-4 text-xs font-semibold text-gray-600 dark:text-gray-400">
              <div className="flex gap-3 items-center">
                <div className="p-3.5 bg-primary/10 rounded-2xl text-primary"><Phone className="h-5 w-5" /></div>
                <div>
                  <span className="text-[10px] text-gray-400 block uppercase">Emergency line</span>
                  <span className="text-gray-900 dark:text-white">+1 (800) 911-MEDS</span>
                </div>
              </div>
              <div className="flex gap-3 items-center">
                <div className="p-3.5 bg-secondary/15 rounded-2xl text-secondary"><Mail className="h-5 w-5" /></div>
                <div>
                  <span className="text-[10px] text-gray-400 block uppercase">Email Support</span>
                  <span className="text-gray-900 dark:text-white">desk@medsphere.health</span>
                </div>
              </div>
              <div className="flex gap-3 items-center">
                <div className="p-3.5 bg-gray-100 dark:bg-slate-800 rounded-2xl text-gray-500"><MapPin className="h-5 w-5" /></div>
                <div>
                  <span className="text-[10px] text-gray-400 block uppercase">Headquarters</span>
                  <span className="text-gray-900 dark:text-white">742 Medical District, New York, NY</span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] bg-red-50 dark:bg-red-950/20 border border-red-150 dark:border-red-900/30 p-5 space-y-2.5">
            <h4 className="font-extrabold text-xs text-emergency flex items-center gap-1.5"><ShieldAlert className="h-4.5 w-4.5" /> High-Urgency Dispatch</h4>
            <p className="text-[9px] text-emergency leading-normal">
              For active bleeding, critical unconsciousness, or trauma cases, do not wait for email support. Utilize the floating red emergency SOS dispatcher dashboard.
            </p>
          </div>

        </div>

        {/* Contact Form panel */}
        <main className="lg:col-span-7">
          <div className="rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 sm:p-8 space-y-6">
            <h3 className="font-extrabold text-sm sm:text-base text-gray-950 dark:text-white">Submit query details</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-gray-400">Your Name</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  placeholder="E.g., Sarah Connor" 
                  className="w-full bg-white dark:bg-slate-950 border border-gray-200 dark:border-gray-850 rounded-xl px-3.5 py-2.5 outline-none font-bold" 
                  required 
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-400">Email Address</label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="E.g., sarah@sky.net" 
                  className="w-full bg-white dark:bg-slate-950 border border-gray-200 dark:border-gray-850 rounded-xl px-3.5 py-2.5 outline-none font-bold" 
                  required 
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-400">Message Description</label>
                <textarea 
                  rows="4" 
                  value={msg} 
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder="Tell us about billing claims questions, caregiver updates, or service reviews..." 
                  className="w-full bg-white dark:bg-slate-950 border border-gray-200 dark:border-gray-850 rounded-2xl px-3.5 py-2.5 outline-none font-bold resize-none" 
                  required 
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-primary text-white text-xs font-bold rounded-xl shadow-md hover:opacity-90 transition-all"
              >
                Send Message
              </button>
            </form>
          </div>
        </main>

      </div>
    </div>
  );
}
