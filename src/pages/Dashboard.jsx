import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import DashboardSidebar from '../components/DashboardSidebar';
import HealthRecordCard from '../components/HealthRecordCard';
import { 
  Calendar, ShoppingBag, Ambulance, FileSpreadsheet, Plus, 
  Trash2, User, Users, ClipboardCheck, Activity, Clock, ShieldCheck, Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Dashboard() {
  const { 
    user, setUser, familyMembers, addFamilyMember, appointments, 
    orders, ambulanceBookings, reminders, toggleReminder, insuranceClaims, 
    healthRecords, vitalsHistory, addVitalLog 
  } = useContext(AppContext);

  const [activeTab, setActiveTab] = useState('overview');
  
  // Family Member form state
  const [newFamName, setNewFamName] = useState('');
  const [newFamRelation, setNewFamRelation] = useState('Spouse');
  const [newFamAge, setNewFamAge] = useState('');
  const [newFamBlood, setNewFamBlood] = useState('O-Negative');
  const [newFamAllergies, setNewFamAllergies] = useState('');

  // Settings profile form state
  const [profName, setProfName] = useState(user.name);
  const [profEmail, setProfEmail] = useState(user.email);
  const [profPhone, setProfPhone] = useState(user.phone);
  const [settingsSuccess, setSettingsSuccess] = useState(false);

  const handleAddFamily = (e) => {
    e.preventDefault();
    if (!newFamName.trim()) return;
    addFamilyMember({
      name: newFamName,
      relation: newFamRelation,
      age: newFamAge,
      bloodGroup: newFamBlood,
      allergies: newFamAllergies
    });
    // Reset
    setNewFamName('');
    setNewFamAge('');
    setNewFamAllergies('');
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setUser(prev => ({
      ...prev,
      name: profName,
      email: profEmail,
      phone: profPhone
    }));
    setSettingsSuccess(true);
    setTimeout(() => setSettingsSuccess(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-black text-gray-950 dark:text-white">Patient Dashboard</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Consolidated console for family health, appointments, dispatches, and diagnostic medical histories.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Sidebar Nav */}
        <DashboardSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Dynamic Panels */}
        <main className="flex-1 w-full min-h-[500px]">
          <AnimatePresence mode="wait">
            
            {/* 1. Overview Panel */}
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="space-y-6"
              >
                {/* Stats grid summaries */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="p-5 bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-3xl">
                    <span className="text-xs text-primary font-bold uppercase tracking-wider block">Upcoming Appointments</span>
                    <span className="text-2xl font-black block mt-2 text-gray-900 dark:text-white">{appointments.length}</span>
                  </div>
                  <div className="p-5 bg-secondary/10 dark:bg-secondary/15 border border-secondary/20 rounded-3xl">
                    <span className="text-xs text-secondary font-bold uppercase tracking-wider block">Medicine Deliveries</span>
                    <span className="text-2xl font-black block mt-2 text-gray-900 dark:text-white">{orders.length}</span>
                  </div>
                  <div className="p-5 bg-emergency/5 dark:bg-emergency/10 border border-emergency/20 rounded-3xl">
                    <span className="text-xs text-emergency font-bold uppercase tracking-wider block">Ambulance Bookings</span>
                    <span className="text-2xl font-black block mt-2 text-gray-900 dark:text-white">{ambulanceBookings.length}</span>
                  </div>
                </div>

                {/* Grid layout upcoming appointments / active orders */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Appointments */}
                  <div className="rounded-3xl glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-5 space-y-4">
                    <h3 className="font-extrabold text-sm text-gray-900 dark:text-white pb-2.5 border-b border-gray-50 dark:border-gray-850 flex items-center gap-2">
                      <Calendar className="h-4.5 w-4.5 text-primary" /> Consult Appointments
                    </h3>
                    
                    <div className="space-y-3">
                      {appointments.length === 0 ? (
                        <div className="py-8 text-center text-xs text-gray-400">No scheduled consultations</div>
                      ) : (
                        appointments.map(apt => (
                          <div key={apt.id} className="p-3 bg-gray-50 dark:bg-slate-800/40 border border-gray-100 dark:border-gray-800/45 rounded-2xl flex gap-3 items-center">
                            <img src={apt.avatar} className="h-10 w-10 rounded-xl object-cover" alt="avatar" />
                            <div className="flex-1 min-w-0">
                              <h4 className="font-bold text-xs text-gray-900 dark:text-white truncate">{apt.doctorName}</h4>
                              <p className="text-[10px] text-gray-400">{apt.specialty} • {apt.date} @ {apt.time}</p>
                            </div>
                            <span className="text-[9px] font-extrabold uppercase py-0.5 px-2 bg-success/10 text-success border border-success/20 rounded-md shrink-0">Confirmed</span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Medicine Orders */}
                  <div className="rounded-3xl glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-5 space-y-4">
                    <h3 className="font-extrabold text-sm text-gray-900 dark:text-white pb-2.5 border-b border-gray-50 dark:border-gray-850 flex items-center gap-2">
                      <ShoppingBag className="h-4.5 w-4.5 text-secondary" /> Medicine Dispatches
                    </h3>
                    
                    <div className="space-y-3">
                      {orders.length === 0 ? (
                        <div className="py-8 text-center text-xs text-gray-400">No active orders</div>
                      ) : (
                        orders.map(order => (
                          <div key={order.id} className="p-3 bg-gray-50 dark:bg-slate-800/40 border border-gray-100 dark:border-gray-800/45 rounded-2xl flex justify-between items-center text-xs">
                            <div>
                              <h4 className="font-bold text-gray-900 dark:text-white">Order: #{order.id}</h4>
                              <p className="text-[9px] text-gray-400">Total: ${order.total} • items: {order.items.length}</p>
                            </div>
                            <span className="text-[9px] font-extrabold uppercase py-0.5 px-2 bg-primary/10 text-primary border border-primary/20 rounded-md">{order.status}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

            {/* 2. Family Directory Panel */}
            {activeTab === 'family' && (
              <motion.div
                key="family"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                {/* List of family profiles */}
                <div className="lg:col-span-8 space-y-4">
                  <h3 className="font-bold text-sm text-gray-900 dark:text-white pb-2 border-b border-gray-50 dark:border-gray-850">Managed Profiles</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* User Self */}
                    <div className="p-5 bg-gradient-to-tr from-primary/10 via-primary/5 to-transparent rounded-3xl border border-primary/20 space-y-3">
                      <div className="flex gap-3 items-center">
                        <img src={user.avatar} className="h-10 w-15 w-10 rounded-xl object-cover border border-primary/30" alt="avatar" />
                        <div>
                          <h4 className="font-extrabold text-xs text-gray-950 dark:text-white">{user.name}</h4>
                          <span className="text-[9px] text-primary font-bold">Primary Profile (Self)</span>
                        </div>
                      </div>
                      <div className="text-[10px] text-gray-500 space-y-1">
                        <p>Age: {user.age} Years • Blood: {user.bloodGroup}</p>
                        <p>Allergies: {user.allergies.join(', ')}</p>
                      </div>
                    </div>

                    {/* Family Members */}
                    {familyMembers.map(m => (
                      <div key={m.id} className="p-5 bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 rounded-3xl space-y-3">
                        <div className="flex gap-3 items-center">
                          <div className="h-10 w-10 bg-secondary/15 text-secondary flex items-center justify-center text-lg rounded-xl">👤</div>
                          <div>
                            <h4 className="font-extrabold text-xs text-gray-950 dark:text-white">{m.name}</h4>
                            <span className="text-[9px] text-secondary font-bold">Relation: {m.relation}</span>
                          </div>
                        </div>
                        <div className="text-[10px] text-gray-500 space-y-1">
                          <p>Age: {m.age} Years • Blood: {m.bloodGroup}</p>
                          <p className="truncate">Allergies: {m.allergies.join(', ')}</p>
                        </div>
                      </div>
                    ))}

                  </div>
                </div>

                {/* Add member Form */}
                <aside className="lg:col-span-4">
                  <div className="rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 space-y-4 shadow-sm">
                    <h4 className="font-extrabold text-sm text-gray-900 dark:text-white pb-2 border-b border-gray-50 dark:border-gray-850">
                      Add Family Profile
                    </h4>

                    <form onSubmit={handleAddFamily} className="space-y-3.5 text-xs">
                      <div className="space-y-1">
                        <label className="text-gray-400">Full Name</label>
                        <input 
                          type="text" 
                          value={newFamName} 
                          onChange={(e) => setNewFamName(e.target.value)}
                          placeholder="E.g., John Connor" 
                          className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 outline-none text-xs" 
                          required 
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-gray-400">Relation</label>
                          <select
                            value={newFamRelation}
                            onChange={(e) => setNewFamRelation(e.target.value)}
                            className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-850 rounded-xl px-3 py-2 outline-none"
                          >
                            <option value="Spouse">Spouse</option>
                            <option value="Child">Child</option>
                            <option value="Parent (Elder)">Parent (Elder)</option>
                            <option value="Sibling">Sibling</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-gray-400">Age</label>
                          <input 
                            type="number" 
                            value={newFamAge} 
                            onChange={(e) => setNewFamAge(e.target.value)}
                            placeholder="Age" 
                            className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-850 rounded-xl px-3 py-2 outline-none text-xs" 
                            required 
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-gray-400">Blood Group</label>
                        <select
                          value={newFamBlood}
                          onChange={(e) => setNewFamBlood(e.target.value)}
                          className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-850 rounded-xl px-3 py-2 outline-none"
                        >
                          <option value="A-Positive">A-Positive</option>
                          <option value="B-Positive">B-Positive</option>
                          <option value="O-Negative">O-Negative</option>
                          <option value="AB-Positive">AB-Positive</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-gray-400">Allergies (comma-separated)</label>
                        <input 
                          type="text" 
                          value={newFamAllergies} 
                          onChange={(e) => setNewFamAllergies(e.target.value)}
                          placeholder="E.g., Sulfa, Aspirin" 
                          className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 outline-none text-xs" 
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-primary text-white text-xs font-bold rounded-xl shadow-md hover:opacity-90"
                      >
                        Register Member Profile
                      </button>
                    </form>
                  </div>
                </aside>
              </motion.div>
            )}

            {/* 3. Vitals Panel */}
            {activeTab === 'vitals' && (
              <motion.div
                key="vitals"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="space-y-6"
              >
                <div className="rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 space-y-6">
                  <div className="flex justify-between items-center pb-3 border-b border-gray-50 dark:border-gray-850">
                    <div className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-teal-500 animate-pulse" />
                      <div>
                        <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">Telemetry Vitals Analysis</h3>
                        <p className="text-[10px] text-gray-400">Live monitoring history logs.</p>
                      </div>
                    </div>
                  </div>

                  {/* SVG Chart */}
                  <div className="h-48 bg-slate-50 dark:bg-slate-950/70 rounded-2xl border border-gray-200 dark:border-gray-800/80 flex items-center justify-center p-4 relative overflow-hidden">
                    <svg className="w-full h-full" viewBox="0 0 500 150">
                      <defs>
                        <linearGradient id="dbGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#2563eb" stopOpacity="0.2" />
                          <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      <line x1="0" y1="30" x2="500" y2="30" stroke="rgba(128,128,128,0.1)" strokeDasharray="5,5" />
                      <line x1="0" y1="75" x2="500" y2="75" stroke="rgba(128,128,128,0.1)" strokeDasharray="5,5" />
                      <line x1="0" y1="120" x2="500" y2="120" stroke="rgba(128,128,128,0.1)" strokeDasharray="5,5" />

                      <path
                        d={`M 0,${150 - vitalsHistory[0].heartRate} L 80,${150 - vitalsHistory[1].heartRate} L 160,${150 - vitalsHistory[2].heartRate} L 240,${150 - vitalsHistory[3].heartRate} L 320,${150 - vitalsHistory[4].heartRate} L 400,${150 - vitalsHistory[5].heartRate} L 480,${150 - vitalsHistory[6].heartRate}`}
                        fill="none"
                        stroke="#2563eb"
                        strokeWidth="3"
                      />
                      <path
                        d={`M 0,${150 - vitalsHistory[0].heartRate} L 80,${150 - vitalsHistory[1].heartRate} L 160,${150 - vitalsHistory[2].heartRate} L 240,${150 - vitalsHistory[3].heartRate} L 320,${150 - vitalsHistory[4].heartRate} L 400,${150 - vitalsHistory[5].heartRate} L 480,${150 - vitalsHistory[6].heartRate} L 480,150 L 0,150 Z`}
                        fill="url(#dbGrad)"
                      />
                      {vitalsHistory.map((pt, idx) => (
                        <circle key={idx} cx={idx * 80} cy={150 - pt.heartRate} r="4.5" fill="#090d16" stroke="#2563eb" strokeWidth="2" />
                      ))}
                    </svg>
                    <span className="absolute bottom-2 right-4 text-[9px] text-gray-400 font-bold">Mary Connor - Vitals History</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 4. Medication Alarms Panel */}
            {activeTab === 'reminders' && (
              <motion.div
                key="reminders"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="max-w-xl rounded-3xl glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 space-y-4"
              >
                <h3 className="font-extrabold text-sm text-gray-950 dark:text-white pb-3 border-b border-gray-50 dark:border-gray-850 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-secondary animate-pulse" /> Daily Alarms Tracker
                </h3>
                <div className="space-y-3">
                  {reminders.map(rem => (
                    <div key={rem.id} className="p-3 bg-gray-50 dark:bg-slate-800/40 rounded-2xl flex justify-between items-center border border-gray-100 dark:border-gray-850">
                      <div>
                        <span className="text-[9px] font-bold text-primary block">{rem.member}</span>
                        <h4 className="font-extrabold text-xs text-gray-900 dark:text-white leading-tight">{rem.medicine}</h4>
                        <span className="text-[10px] text-gray-400">Scheduled: {rem.time}</span>
                      </div>
                      <button
                        onClick={() => toggleReminder(rem.id)}
                        className={`h-8 w-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${rem.taken ? 'bg-secondary border-secondary text-white' : 'border-gray-200 dark:border-gray-700 text-gray-400'}`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 5. Claims & Records Panel */}
            {activeTab === 'history' && (
              <motion.div
                key="history"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="space-y-6"
              >
                {/* Insurance claims directory */}
                <div className="space-y-4">
                  <h3 className="font-bold text-sm text-gray-900 dark:text-white pb-2 border-b border-gray-50 dark:border-gray-850">Filed Insurance Claims</h3>
                  <div className="space-y-3">
                    {insuranceClaims.map((clm, index) => (
                      <div key={index} className="p-4 bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 rounded-3xl flex justify-between items-center">
                        <div>
                          <span className="text-xs font-bold text-primary">{clm.id}</span>
                          <h4 className="font-extrabold text-xs text-gray-900 dark:text-white">{clm.treatment}</h4>
                          <span className="text-[9px] text-gray-400">Provider: {clm.provider} • amount: ${clm.amount}</span>
                        </div>
                        <span className={`text-[9px] font-extrabold uppercase py-0.5 px-2 rounded-md ${clm.status === 'Approved' ? 'bg-success/10 text-success' : 'bg-yellow-500/10 text-yellow-600'}`}>{clm.status}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* EHR list */}
                <div className="space-y-4 pt-4">
                  <h3 className="font-bold text-sm text-gray-900 dark:text-white pb-2 border-b border-gray-50 dark:border-gray-850">Electronic Health Records (EHR)</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {healthRecords.map(rec => (
                      <HealthRecordCard key={rec.id} record={rec} />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* 6. Settings Panel */}
            {activeTab === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="max-w-xl rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 space-y-6"
              >
                <h3 className="font-extrabold text-sm text-gray-950 dark:text-white pb-3 border-b border-gray-50 dark:border-gray-850 flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" /> Profile Settings
                </h3>

                <AnimatePresence>
                  {settingsSuccess && (
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      className="p-3 bg-success/15 border border-success/20 text-success font-bold text-xs rounded-xl flex items-center gap-2"
                    >
                      <Check className="h-4 w-4" /> Profile details updated reactively in context.
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                  <div className="space-y-1">
                    <label className="text-gray-400">Account Username</label>
                    <input 
                      type="text" 
                      value={profName} 
                      onChange={(e) => setProfName(e.target.value)}
                      className="w-full bg-white dark:bg-slate-950 border border-gray-200 dark:border-gray-850 rounded-xl px-3.5 py-2.5 outline-none font-bold" 
                      required 
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-gray-400">Account Email</label>
                    <input 
                      type="email" 
                      value={profEmail} 
                      onChange={(e) => setProfEmail(e.target.value)}
                      className="w-full bg-white dark:bg-slate-950 border border-gray-200 dark:border-gray-850 rounded-xl px-3.5 py-2.5 outline-none font-bold" 
                      required 
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-gray-400">Account Support Phone</label>
                    <input 
                      type="text" 
                      value={profPhone} 
                      onChange={(e) => setProfPhone(e.target.value)}
                      className="w-full bg-white dark:bg-slate-950 border border-gray-200 dark:border-gray-850 rounded-xl px-3.5 py-2.5 outline-none font-bold" 
                      required 
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-primary text-white text-xs font-bold rounded-xl shadow-md hover:opacity-90"
                  >
                    Commit Profile Alterations
                  </button>
                </form>
              </motion.div>
            )}

          </AnimatePresence>
        </main>

      </div>
    </div>
  );
}
