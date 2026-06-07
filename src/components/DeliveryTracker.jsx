import React, { useEffect, useState } from 'react';
import { Package, Bike, MapPin, CheckCircle, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DeliveryTracker({ order }) {
  const [step, setStep] = useState(1); // 1: Preparing, 2: Dispatched, 3: Arrived
  const [countdown, setCountdown] = useState(10); // mins

  useEffect(() => {
    let interval;
    if (step < 3) {
      interval = setInterval(() => {
        setStep(prev => prev + 1);
        setCountdown(prev => Math.max(0, prev - 4));
      }, 7000);
    }
    return () => clearInterval(interval);
  }, [step]);

  const steps = [
    { label: 'Confirmed', desc: 'Order received', icon: CheckCircle },
    { label: 'Preparing', desc: 'Packaging meds', icon: Package },
    { label: 'Out for Delivery', desc: '10-min courier en route', icon: Bike },
    { label: 'Arrived', desc: 'Delivered to door', icon: MapPin }
  ];

  return (
    <div className="rounded-3xl glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-5 space-y-5">
      {/* Header */}
      <div className="flex justify-between items-center pb-2.5 border-b border-gray-50 dark:border-gray-800/65">
        <div>
          <span className="text-[9px] font-extrabold uppercase tracking-widest text-secondary block">Live Delivery Telemetry</span>
          <span className="text-xs font-bold text-gray-900 dark:text-white">Order: #{order.id}</span>
        </div>
        <div className="text-right">
          <span className="text-[10px] text-gray-400 block uppercase tracking-wider">Estimated Time</span>
          <span className="text-xs font-bold text-secondary flex items-center justify-end gap-1">
            <Navigation className="h-3 w-3 animate-pulse" /> {countdown > 0 ? `${countdown} mins` : 'Arrived'}
          </span>
        </div>
      </div>

      {/* Timeline steps */}
      <div className="grid grid-cols-4 gap-2 relative pt-2">
        {/* Connecting line */}
        <div className="absolute top-6 left-1/8 right-1/8 h-0.5 bg-gray-100 dark:bg-slate-800 -z-10">
          <div 
            className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-1000"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {steps.map((s, idx) => {
          const Icon = s.icon;
          const isDone = idx <= step;
          const isActive = idx === step;
          return (
            <div key={idx} className="flex flex-col items-center text-center space-y-1">
              <div className={`h-8 w-8 rounded-full border flex items-center justify-center transition-all ${isDone ? 'bg-primary border-primary text-white' : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-gray-800 text-gray-400'} ${isActive ? 'ring-4 ring-primary/20 scale-105' : ''}`}>
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <span className={`text-[10px] font-extrabold block leading-tight ${isDone ? 'text-gray-950 dark:text-white' : 'text-gray-400'}`}>{s.label}</span>
                <span className="text-[8px] text-gray-400 hidden sm:block mt-0.5">{s.desc}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Simulated Map */}
      <div className="h-40 bg-slate-50 dark:bg-slate-950/70 rounded-2xl border border-gray-200 dark:border-gray-800/80 relative overflow-hidden flex flex-col items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(#14b8a6_1.2px,transparent_1.2px)] [background-size:20px_20px] opacity-15"></div>
        
        {/* Mock Path overlay */}
        <div className="relative z-10 w-full px-12 flex items-center justify-between">
          <div className="text-center">
            <div className="h-9 w-9 rounded-full bg-secondary/10 border border-secondary flex items-center justify-center text-base shadow-sm">🏪</div>
            <span className="text-[8px] text-gray-400 block mt-1 uppercase">Pharmacy</span>
          </div>

          <div className="flex-1 h-1 bg-gray-100 dark:bg-slate-800 mx-4 rounded-full relative">
            <motion.div 
              className="absolute -top-3.5 text-base"
              animate={{ 
                left: step === 0 ? '0%' : step === 1 ? '30%' : step === 2 ? '70%' : '100%'
              }}
              transition={{ duration: 1.5, cubicBezier: [0.4, 0, 0.2, 1] }}
              style={{ x: '-50%' }}
            >
              🚴
            </motion.div>
          </div>

          <div className="text-center">
            <div className="h-9 w-9 rounded-full bg-primary/10 border border-primary flex items-center justify-center text-base shadow-sm animate-pulse">🏡</div>
            <span className="text-[8px] text-gray-400 block mt-1 uppercase">Home</span>
          </div>
        </div>
        
        <div className="absolute bottom-2.5 text-[9px] text-gray-400 uppercase tracking-widest font-semibold">
          10-minute Delivery Guarantee Active
        </div>
      </div>
    </div>
  );
}
