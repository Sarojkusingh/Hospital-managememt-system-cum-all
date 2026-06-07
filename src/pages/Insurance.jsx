import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  ShieldCheck, FileSpreadsheet, PlusCircle, FileText, CheckCircle2, 
  Clock, Heart, HelpCircle, DollarSign 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Insurance() {
  const { insuranceClaims, submitInsuranceClaim, familyMembers, user } = useContext(AppContext);
  const [showClaimForm, setShowClaimForm] = useState(false);
  const [claimSuccess, setClaimSuccess] = useState(false);

  // Claim Form inputs
  const [provider, setProvider] = useState('Blue Shield Healthcare');
  const [patientId, setPatientId] = useState('self');
  const [policyNumber, setPolicyNumber] = useState('BS-9098-ALPHA');
  const [treatment, setTreatment] = useState('');
  const [amount, setAmount] = useState('');

  const handleClaimConfirm = (e) => {
    e.preventDefault();
    const patient = patientId === 'self' 
      ? user.name 
      : familyMembers.find(f => f.id === patientId)?.name || user.name;

    submitInsuranceClaim({
      provider,
      patient,
      policyNumber,
      treatment,
      amount
    });

    setShowClaimForm(false);
    setTreatment('');
    setAmount('');
    setClaimSuccess(true);
    setTimeout(() => setClaimSuccess(false), 3000);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved':
        return <span className="text-[9px] font-extrabold uppercase px-2.5 py-0.5 bg-success/10 text-success border border-success/20 rounded-md">✓ Approved</span>;
      case 'In Review':
        return <span className="text-[9px] font-extrabold uppercase px-2.5 py-0.5 bg-yellow-500/10 text-yellow-600 border border-yellow-500/20 rounded-md">● In Review</span>;
      default:
        return <span className="text-[9px] font-extrabold uppercase px-2.5 py-0.5 bg-gray-100 text-gray-500 rounded-md">{status}</span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* 1. Policy Header details */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Active Policy profile card */}
        <div className="lg:col-span-5 rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 space-y-6 shadow-sm">
          <div className="flex gap-4 items-center">
            <div className="p-3.5 bg-primary/10 rounded-2xl text-primary">
              <ShieldCheck className="h-6 w-6 animate-pulse" />
            </div>
            <div>
              <span className="text-[9px] font-extrabold text-secondary uppercase tracking-widest block">Active Health Policy</span>
              <h2 className="font-extrabold text-sm sm:text-base text-gray-900 dark:text-white leading-none">Blue Shield Family Plan</h2>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-850 text-xs">
            <div className="flex justify-between pb-2 border-b border-gray-50 dark:border-gray-850">
              <span className="text-gray-400">Policy Number:</span>
              <span className="font-bold text-gray-950 dark:text-white">BS-9098-ALPHA</span>
            </div>
            <div className="flex justify-between pb-2 border-b border-gray-50 dark:border-gray-850">
              <span className="text-gray-400">Policy Holder:</span>
              <span className="font-bold text-gray-950 dark:text-white">{user.name}</span>
            </div>
            <div className="flex justify-between pb-2 border-b border-gray-50 dark:border-gray-850">
              <span className="text-gray-400">Deductible Limit:</span>
              <span className="font-bold text-gray-950 dark:text-white">$1,500 / $5,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Co-Pay Rates:</span>
              <span className="font-bold text-secondary">15% on General Consults</span>
            </div>
          </div>
        </div>

        {/* Claim process explanation */}
        <div className="lg:col-span-7 bg-gray-50 dark:bg-slate-900/40 border border-gray-100 dark:border-gray-800/60 rounded-[32px] p-6 sm:p-8 space-y-4">
          <span className="text-[9px] font-extrabold text-primary uppercase tracking-widest block">Co-payment claims filing</span>
          <h2 className="text-2xl font-black text-gray-990 dark:text-white leading-tight">Digital Insurance Desk</h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
            MedSphere dispatches digital consultation summaries directly to connected partner portals. Submit medical bills, track co-pay reviews, and monitor approvals live.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setShowClaimForm(true)}
              className="py-2.5 px-4 bg-primary text-white text-xs font-bold rounded-xl hover:opacity-90 flex items-center gap-1 shadow-sm"
            >
              <PlusCircle className="h-4.5 w-4.5" /> File a Co-Pay Reimbursement Claim
            </button>
          </div>
        </div>

      </section>

      {/* Booking success overlay alert */}
      <AnimatePresence>
        {claimSuccess && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-emerald-500 text-white font-bold text-xs py-3 px-6 rounded-2xl shadow-xl flex items-center gap-2"
          >
            <CheckCircle2 className="h-4 w-4" /> Insurance Claim Submitted. Telemetry review is active.
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Claims history lists */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-black text-gray-900 dark:text-white flex items-center gap-1.5">
            <FileText className="h-5 w-5 text-primary" /> Active Claims Directory
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">Timeline monitoring for submitted medical reimbursement claims.</p>
        </div>

        <div className="space-y-3">
          {insuranceClaims.map((clm, index) => (
            <div 
              key={index} 
              className="p-5 bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 rounded-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-gray-200 transition-colors shadow-sm"
            >
              <div className="space-y-1">
                <div className="flex gap-2 items-center flex-wrap">
                  <span className="text-xs font-bold text-primary">{clm.id}</span>
                  <span className="text-[10px] text-gray-400">• Policy: {clm.policyNumber}</span>
                </div>
                <h4 className="font-extrabold text-xs sm:text-sm text-gray-950 dark:text-white leading-tight">{clm.treatment}</h4>
                <p className="text-[10px] text-gray-500 mt-1">Patient: {clm.patient} • Filed on: {clm.submittedDate}</p>
              </div>

              <div className="flex sm:flex-col items-start sm:items-end justify-between w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-50 dark:border-gray-850">
                <span className="text-sm font-black text-secondary flex items-center"><DollarSign className="h-4 w-4" />{clm.amount}</span>
                <div className="mt-1">{getStatusBadge(clm.status)}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Submit claim form overlay modal */}
      <AnimatePresence>
        {showClaimForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 relative"
            >
              <button 
                onClick={() => setShowClaimForm(false)}
                className="absolute top-4 right-4 p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400"
              >
                ✕
              </button>

              <form onSubmit={handleClaimConfirm} className="space-y-4">
                <div className="text-center space-y-1">
                  <span className="text-[9px] font-extrabold uppercase text-gray-400 block">Claim Registry</span>
                  <h3 className="font-extrabold text-base text-gray-950 dark:text-white">Submit Reimbursement</h3>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div className="space-y-1">
                    <label className="text-gray-400">Insurance Provider</label>
                    <select
                      value={provider}
                      onChange={(e) => setProvider(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-850 rounded-xl px-3 py-2 outline-none"
                    >
                      <option value="Blue Shield Healthcare">Blue Shield Healthcare</option>
                      <option value="Aetna Premium Health">Aetna Premium Health</option>
                      <option value="Cigna Global Care">Cigna Global Care</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-gray-400">Patient Claim Eligibility</label>
                    <select
                      value={patientId}
                      onChange={(e) => setPatientId(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-850 rounded-xl px-3 py-2 outline-none"
                    >
                      <option value="self">Sarah Connor (Self)</option>
                      {familyMembers.map(m => (
                        <option key={m.id} value={m.id}>{m.name} ({m.relation})</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-gray-400">Treatment Description</label>
                    <input 
                      type="text" 
                      placeholder="E.g., Cardiac consultation & electrocardiography..."
                      value={treatment}
                      onChange={(e) => setTreatment(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 outline-none"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-gray-400">Total Charged Bill Amount ($)</label>
                    <input 
                      type="number" 
                      placeholder="E.g., 450"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 outline-none"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-primary text-white text-xs font-bold rounded-xl shadow-md hover:opacity-90"
                >
                  Submit Digital Claim
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
