import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import AmbulanceCard from '../components/AmbulanceCard';
import AmbulanceTracker from '../components/AmbulanceTracker';
import { 
  Ambulance, ShieldAlert, PhoneCall, AlertTriangle, 
  MapPin, CheckCircle2, Navigation, Compass 
} from 'lucide-react';

export default function AmbulanceBooking() {
  const { ambulanceBookings, bookAmbulance, sosState } = useContext(AppContext);
  const [pickupLocation, setPickupLocation] = useState('');
  const [selectedAmbulance, setSelectedAmbulance] = useState('Cardiac Ambulance');
  const [lastBooking, setLastBooking] = useState(null);

  const handleManualBook = (e) => {
    e.preventDefault();
    if (!pickupLocation.trim()) return;
    const booking = bookAmbulance(selectedAmbulance, pickupLocation);
    setLastBooking(booking);
    setPickupLocation('');
  };

  const handleCardBook = (type) => {
    const defaultLocation = 'Patient GPS coordinates (742 Evergreen Terrace)';
    const booking = bookAmbulance(type, defaultLocation);
    setLastBooking(booking);
  };

  // Check if we have active bookings (either manual or through floating SOS button)
  const activeBooking = lastBooking || ambulanceBookings[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* 1. Header Banner */}
      <section className="bg-gradient-to-tr from-emergency/15 via-slate-900/5 to-emergency/10 border border-emergency/20 rounded-[36px] p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emergency text-white text-[10px] font-extrabold rounded-full uppercase tracking-wider animate-pulse">
            <AlertTriangle className="h-4.5 w-4.5" /> Emergency Dispatch Core
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 dark:text-white leading-tight">
            SOS Ambulance Dispatch
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-lg leading-relaxed">
            Fastest responsive trauma care units. Select clinical specifications or trigger floating SOS countdown for instant automatic routing based on GPS coordinates.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a 
              href="tel:+18009116337"
              className="py-2.5 px-5 bg-emergency text-white text-xs font-bold rounded-xl hover:opacity-90 flex items-center gap-1.5 shadow-sm"
            >
              <PhoneCall className="h-4 w-4 animate-bounce" /> Speed Dial Dispatcher: 911-MEDS
            </a>
          </div>
        </div>
        
        <div className="text-8xl select-none hidden md:block">
          🚑🚨
        </div>
      </section>

      {/* 2. Main Tracking & Form Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Forms and specifications */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Manual booking Form */}
          <div className="rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 pb-2.5 border-b border-gray-50 dark:border-gray-850">
              <Compass className="h-5 w-5 text-primary" />
              <div>
                <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">Manual Dispatch Request</h3>
                <p className="text-[10px] text-gray-400">Specify precise medical constraints and pickup address.</p>
              </div>
            </div>

            <form onSubmit={handleManualBook} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-extrabold uppercase text-gray-400 block">Ambulance Type Needed</label>
                  <select
                    value={selectedAmbulance}
                    onChange={(e) => setSelectedAmbulance(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-xs font-semibold focus:ring-1 focus:ring-primary outline-none"
                  >
                    <option value="Basic Ambulance">Basic Ambulance (Oxygen support)</option>
                    <option value="ICU Ambulance">ICU Ambulance (Mechanical Ventilator)</option>
                    <option value="Cardiac Ambulance">Cardiac Ambulance (Advanced Trauma/AED)</option>
                    <option value="Neonatal Ambulance">Neonatal Ambulance (Incubator/Warmer)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-extrabold uppercase text-gray-400 block">Precise Pickup Location</label>
                  <input
                    type="text"
                    placeholder="E.g., Apartment 4B, 102 Lexington Lane..."
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-primary outline-none"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold rounded-xl transition-all shadow-sm"
              >
                Dispatch Specified Ambulance Unit
              </button>
            </form>
          </div>

          {/* Cards catalog */}
          <section className="space-y-4">
            <div>
              <h2 className="text-xl font-black text-gray-900 dark:text-white flex items-center gap-1.5">
                <Ambulance className="h-5 w-5 text-emergency" /> Clinical Trauma Specifications
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">Select specifications to match clinical necessities.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {['Basic Ambulance', 'ICU Ambulance', 'Cardiac Ambulance', 'Neonatal Ambulance'].map(type => (
                <AmbulanceCard key={type} type={type} onBook={handleCardBook} />
              ))}
            </div>
          </section>

        </div>

        {/* Right Tracker Panel */}
        <aside className="lg:col-span-4 space-y-6">
          
          {/* Live emergency booking panel */}
          {activeBooking ? (
            <div className="space-y-4">
              <h3 className="font-extrabold text-xs text-gray-400 uppercase tracking-widest block">Active Dispatch Route</h3>
              <AmbulanceTracker booking={activeBooking} />
            </div>
          ) : (
            <div className="rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 text-center py-10 space-y-3">
              <span className="text-4xl">📡</span>
              <h4 className="font-extrabold text-xs">No Active Dispatches</h4>
              <p className="text-[10px] text-gray-500 dark:text-gray-400">
                Your emergency telemetry feed is offline. Book an ambulance above or trigger SOS to start real-time tracking overlays.
              </p>
            </div>
          )}

          {/* Emergency support helpline */}
          <div className="rounded-[32px] bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 p-5 space-y-3">
            <h4 className="font-extrabold text-xs text-emergency flex items-center gap-1.5">
              <ShieldAlert className="h-4.5 w-4.5" /> Emergency Contacts Directory
            </h4>
            <div className="space-y-2 text-[11px] text-gray-600 dark:text-gray-400 font-medium">
              <div className="flex justify-between pb-1 border-b border-red-100 dark:border-red-950">
                <span>Cardiac Trauma Hub:</span>
                <span className="font-bold text-gray-900 dark:text-white">+1 (800) 911-HEART</span>
              </div>
              <div className="flex justify-between pb-1 border-b border-red-100 dark:border-red-950">
                <span>Pediatric Trauma Specialist:</span>
                <span className="font-bold text-gray-900 dark:text-white">+1 (800) 911-KIDS</span>
              </div>
              <div className="flex justify-between">
                <span>Poison Control Hotline:</span>
                <span className="font-bold text-gray-900 dark:text-white">+1 (800) 222-1222</span>
              </div>
            </div>
          </div>

        </aside>

      </div>
    </div>
  );
}
