import React, { useEffect, useState } from 'react';
import { ShieldAlert, Navigation, Phone, HeartHandshake, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AmbulanceTracker({ booking }) {
  const [eta, setEta] = useState(booking.eta || '9 mins');
  const [telemetry, setTelemetry] = useState({
    hr: 75,
    spo2: 98,
    bp: '120/80'
  });

  // Simulate telemetry updating if vital transmitting is enabled
  useEffect(() => {
    let interval;
    if (booking.vitalsTransmitting) {
      interval = setInterval(() => {
        setTelemetry({
          hr: Math.floor(70 + Math.random() * 15),
          spo2: Math.floor(95 + Math.random() * 5),
          bp: `1${Math.floor(18 + Math.random() * 8)}/${Math.floor(78 + Math.random() * 8)}`
        });
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [booking.vitalsTransmitting]);

  return (
    <div className="rounded-3xl glass-panel bg-white dark:bg-slate-900 border border-emergency/25 p-5 space-y-4 shadow-[0_8px_32px_rgba(239,68,68,0.08)]">
      {/* Alert Ribbon */}
      <div className="flex items-center gap-2 bg-emergency/10 border border-emergency/20 p-3 rounded-2xl">
        <ShieldAlert className="h-5 w-5 text-emergency animate-bounce" />
        <div>
          <h4 className="font-extrabold text-xs text-emergency uppercase tracking-wider">Active Emergency Dispatch</h4>
          <p className="text-[9px] text-gray-500">Telemetry Tracking ID: {booking.id}</p>
        </div>
      </div>

      {/* Driver/Asset Info */}
      <div className="flex justify-between items-center bg-gray-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-gray-150 dark:border-gray-800/60">
        <div>
          <span className="text-[9px] text-gray-400 block uppercase tracking-wider">Assigned Asset</span>
          <span className="text-xs font-extrabold text-gray-950 dark:text-white">{booking.ambulanceType}</span>
          <p className="text-[10px] text-gray-500 mt-0.5">Crew: {booking.driverName}</p>
        </div>
        <a
          href={`tel:${booking.phone}`}
          className="p-3 bg-primary text-white rounded-xl hover:opacity-90 transition-opacity"
          title="Call Driver"
        >
          <Phone className="h-4 w-4" />
        </a>
      </div>

      {/* Telemetry Panel */}
      {booking.vitalsTransmitting && (
        <div className="bg-slate-950 p-4 rounded-2xl border border-gray-800 text-white">
          <span className="text-[8px] font-extrabold text-emergency uppercase tracking-widest block mb-2 animate-pulse">● Live Telemetry Transmitting</span>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="border-r border-gray-800">
              <span className="text-[9px] text-gray-500 uppercase block">HR (BPM)</span>
              <span className="text-sm font-black text-emerald-400">{telemetry.hr}</span>
            </div>
            <div className="border-r border-gray-800">
              <span className="text-[9px] text-gray-500 uppercase block">SpO2 (%)</span>
              <span className="text-sm font-black text-sky-400">{telemetry.spo2}</span>
            </div>
            <div>
              <span className="text-[9px] text-gray-500 uppercase block">BP (SYS/DIA)</span>
              <span className="text-sm font-black text-amber-400">{telemetry.bp}</span>
            </div>
          </div>
        </div>
      )}

      {/* Map visual */}
      <div className="h-32 bg-slate-100 dark:bg-slate-950 rounded-2xl relative overflow-hidden flex flex-col items-center justify-center border border-gray-200 dark:border-gray-800/80">
        <div className="absolute inset-0 bg-[radial-gradient(#ef4444_1px,transparent_1px)] [background-size:16px_16px] opacity-15"></div>
        <div className="relative z-10 w-full px-10 flex items-center justify-between">
          <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-800 border border-gray-300 dark:border-gray-700 flex items-center justify-center text-sm shadow-sm">🏢</div>
          <div className="flex-1 h-0.5 border-t border-dashed border-emergency mx-3 relative">
            <motion.span 
              className="absolute -top-3 text-sm animate-pulse"
              animate={{ left: ['0%', '80%', '0%'] }}
              transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            >
              🚑
            </motion.span>
          </div>
          <div className="h-8 w-8 rounded-full bg-emergency/15 border border-emergency flex items-center justify-center text-sm shadow-sm animate-pulse">🏡</div>
        </div>
        <span className="text-[8px] text-gray-400 uppercase tracking-widest mt-2 relative z-10 font-bold">ETA: {eta}</span>
      </div>
    </div>
  );
}
