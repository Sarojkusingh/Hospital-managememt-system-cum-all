import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { AlertTriangle, X, ShieldAlert, PhoneCall, Check, MapPin, Navigation } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SOSButton() {
  const { sosState, setSosState, triggerEmergencySOS } = useContext(AppContext);
  const [showModal, setShowModal] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [isCounting, setIsCounting] = useState(false);
  const [selectedAmbulance, setSelectedAmbulance] = useState('Cardiac Ambulance');

  // Handle countdown logic
  useEffect(() => {
    let interval;
    if (isCounting && countdown > 0) {
      interval = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else if (isCounting && countdown === 0) {
      setIsCounting(false);
      triggerEmergencySOS(selectedAmbulance);
    }
    return () => clearInterval(interval);
  }, [isCounting, countdown]);

  const handleStartSOS = () => {
    setShowModal(true);
    setCountdown(5);
    setIsCounting(true);
  };

  const handleCancelSOS = () => {
    setIsCounting(false);
    setShowModal(false);
    setCountdown(5);
    if (sosState.isActive) {
      setSosState(prev => ({ ...prev, isActive: false, status: 'Idle' }));
    }
  };

  return (
    <>
      {/* Floating pulsing button */}
      <motion.button
        onClick={handleStartSOS}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-emergency text-white flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.6)] cursor-pointer focus:outline-none select-none group"
      >
        <span className="absolute inset-0 rounded-full bg-emergency opacity-75 animate-ping-slow"></span>
        <AlertTriangle className="h-6 w-6 relative z-10 group-hover:rotate-12 transition-transform" />
        <span className="absolute right-16 bg-emergency text-white text-[10px] font-extrabold uppercase py-1 px-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity tracking-wider shadow-lg pointer-events-none">
          EMERGENCY SOS
        </span>
      </motion.button>

      {/* SOS Booking Overlay */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden"
            >
              {/* Emergency flashing status background decoration */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emergency via-primary to-emergency animate-pulse"></div>

              <button 
                onClick={handleCancelSOS}
                className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <X className="h-5 w-5 text-gray-400" />
              </button>

              {isCounting ? (
                /* Countdown Panel */
                <div className="text-center py-6 space-y-6">
                  <div className="relative inline-flex items-center justify-center">
                    <span className="absolute inset-0 rounded-full bg-emergency/15 animate-ping"></span>
                    <div className="h-24 w-24 rounded-full bg-emergency/10 border-2 border-emergency flex items-center justify-center">
                      <span className="text-4xl font-black text-emergency animate-pulse">{countdown}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Broadcasting SOS Signal...</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 px-4">
                      An emergency {selectedAmbulance} is being dispatched automatically. GPS location is transmitting.
                    </p>
                  </div>

                  {/* Ambulance selector during countdown */}
                  <div className="bg-gray-50 dark:bg-slate-800/50 p-4 rounded-2xl text-left border border-gray-100 dark:border-gray-800">
                    <label className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block mb-2">Ambulance Specification</label>
                    <select
                      value={selectedAmbulance}
                      onChange={(e) => setSelectedAmbulance(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 text-xs font-semibold focus:ring-1 focus:ring-primary outline-none"
                    >
                      <option value="Basic Ambulance">Basic Ambulance (Oxygen Support)</option>
                      <option value="ICU Ambulance">ICU Ambulance (Ventilator Onboard)</option>
                      <option value="Cardiac Ambulance">Cardiac Ambulance (Advanced Trauma/Defib)</option>
                      <option value="Neonatal Ambulance">Neonatal Ambulance (Incubator/Child Care)</option>
                    </select>
                  </div>

                  <button
                    onClick={handleCancelSOS}
                    className="w-full py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-white text-xs font-bold rounded-xl transition-colors border border-gray-200 dark:border-gray-700"
                  >
                    Cancel Emergency SOS (Stop Dispatch)
                  </button>
                </div>
              ) : sosState.status !== 'Idle' ? (
                /* SOS Confirmed Panel */
                <div className="space-y-6">
                  <div className="flex items-center gap-3 bg-emergency/10 border border-emergency/20 p-4 rounded-2xl">
                    <ShieldAlert className="h-6 w-6 text-emergency animate-bounce" />
                    <div>
                      <h4 className="font-extrabold text-xs text-emergency uppercase tracking-wider">Emergency Dispatched</h4>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400">ID: {sosState.bookingId}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs pb-3 border-b border-gray-100 dark:border-gray-800">
                      <span className="text-gray-400">Assigned Asset:</span>
                      <span className="font-bold">{sosState.ambulanceType}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs pb-3 border-b border-gray-100 dark:border-gray-800">
                      <span className="text-gray-400">Estimated Arrival:</span>
                      <span className="font-bold text-emergency flex items-center gap-1">
                        <Navigation className="h-3 w-3 animate-pulse" /> {sosState.eta}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs pb-3 border-b border-gray-100 dark:border-gray-800">
                      <span className="text-gray-400">GPS Routing:</span>
                      <span className="text-secondary font-semibold flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" /> Direct Telemetry Enabled
                      </span>
                    </div>
                  </div>

                  {/* Simulated Map visual */}
                  <div className="h-32 bg-slate-100 dark:bg-slate-950 rounded-2xl border border-gray-200 dark:border-gray-800 flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] opacity-20"></div>
                    {/* Animated route visual */}
                    <div className="relative z-10 w-full px-8 flex items-center justify-between">
                      <div className="h-8 w-8 rounded-full bg-primary/20 border border-primary flex items-center justify-center text-primary text-[10px] font-bold">HQ</div>
                      <div className="flex-1 h-0.5 border-t border-dashed border-primary mx-2 relative">
                        <span className="absolute -top-1.5 left-1/2 h-3.5 w-3.5 bg-emergency text-white rounded-full flex items-center justify-center text-[8px] animate-bounce">🚑</span>
                      </div>
                      <div className="h-8 w-8 rounded-full bg-emergency/20 border border-emergency flex items-center justify-center text-emergency text-[10px] font-bold animate-pulse">YOU</div>
                    </div>
                    <p className="text-[9px] text-gray-400 uppercase tracking-widest mt-2 relative z-10">Ambulance route tracking active</p>
                  </div>

                  <div className="flex gap-3">
                    <a
                      href="tel:+18009116337"
                      className="flex-1 py-3 bg-primary text-white text-xs font-bold rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
                    >
                      <PhoneCall className="h-4 w-4" /> Call Dispatch
                    </a>
                    <button
                      onClick={handleCancelSOS}
                      className="px-4 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-white text-xs font-bold rounded-xl transition-colors border border-gray-200 dark:border-gray-700"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              ) : (
                /* SOS Initialization Selection */
                <div className="space-y-5">
                  <div className="text-center space-y-1">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Emergency Assistance Center</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Trigger immediate medical dispatch with smart-GPS telemetry.</p>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block">Select Ambulance Emergency Requirement</label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { label: 'Basic Ambulance', desc: 'Oxygen support' },
                        { label: 'ICU Ambulance', desc: 'Critical support' },
                        { label: 'Cardiac Ambulance', desc: 'Defibrillator, Trauma' },
                        { label: 'Neonatal Ambulance', desc: 'Incubator, Pediatric' }
                      ].map(type => (
                        <button
                          key={type.label}
                          onClick={() => setSelectedAmbulance(type.label)}
                          className={`p-3 rounded-2xl text-left border text-xs transition-all ${selectedAmbulance === type.label ? 'border-emergency bg-emergency/5' : 'border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700'}`}
                        >
                          <div className="font-bold">{type.label}</div>
                          <div className="text-[9px] text-gray-500 dark:text-gray-400">{type.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 p-3 rounded-2xl flex gap-2">
                    <ShieldAlert className="h-5 w-5 text-emergency shrink-0 mt-0.5" />
                    <p className="text-[10px] text-emergency leading-relaxed">
                      By triggering SOS, our dispatch algorithms automatically deploy the nearest trauma vehicle. False reports are subject to regional penalty structures.
                    </p>
                  </div>

                  <button
                    onClick={() => setIsCounting(true)}
                    className="w-full py-3 bg-emergency text-white text-xs font-bold rounded-xl shadow-[0_4px_12px_rgba(239,68,68,0.3)] hover:opacity-90 transition-opacity flex items-center justify-center gap-1"
                  >
                    Confirm Dispatch Countdown (5s)
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
