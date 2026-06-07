import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Calendar, Clock, Video, Phone, MessageSquare, Building2, User, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AppointmentForm({ doctor, onSubmit }) {
  const { familyMembers, user } = useContext(AppContext);
  const [patientId, setPatientId] = useState('self');
  const [date, setDate] = useState('2026-06-10');
  const [time, setTime] = useState(doctor?.slots[0] || '09:00 AM');
  const [mode, setMode] = useState('Video'); // Video, Voice, Chat, In-Clinic
  const [symptoms, setSymptoms] = useState('');
  const [paymentSim, setPaymentSim] = useState('card'); // card, insurance, cash

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const patientName = patientId === 'self' 
      ? user.name 
      : familyMembers.find(f => f.id === patientId)?.name || user.name;

    onSubmit({
      doctorId: doctor.id,
      date,
      time,
      mode,
      patientName,
      symptoms,
      paymentSim
    });
  };

  const modes = [
    { id: 'Video', label: 'Video Call', icon: Video, desc: 'HD Online consult' },
    { id: 'Voice', label: 'Voice Call', icon: Phone, desc: 'Audio consult' },
    { id: 'Chat', label: 'Chat Assist', icon: MessageSquare, desc: 'Async text details' },
    { id: 'In-Clinic', label: 'In-Clinic', icon: Building2, desc: 'Visit hospital' }
  ];

  return (
    <form onSubmit={handleFormSubmit} className="space-y-6">
      {/* Patient Selector */}
      <div className="space-y-2">
        <label className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
          <User className="h-4 w-4" /> Consulting Patient
        </label>
        <select
          value={patientId}
          onChange={(e) => setPatientId(e.target.value)}
          className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-xs font-semibold focus:ring-1 focus:ring-primary outline-none"
        >
          <option value="self">Myself ({user.name})</option>
          {familyMembers.map(m => (
            <option key={m.id} value={m.id}>{m.name} ({m.relation})</option>
          ))}
        </select>
      </div>

      {/* Date Selector */}
      <div className="space-y-2">
        <label className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
          <Calendar className="h-4 w-4" /> Consultation Date
        </label>
        <input
          type="date"
          value={date}
          min="2026-06-07"
          onChange={(e) => setDate(e.target.value)}
          className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-xs font-semibold focus:ring-1 focus:ring-primary outline-none"
          required
        />
      </div>

      {/* Slots Selection */}
      <div className="space-y-2">
        <label className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
          <Clock className="h-4 w-4" /> Available Slots for {date}
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {doctor.slots.map(slot => (
            <button
              key={slot}
              type="button"
              onClick={() => setTime(slot)}
              className={`py-2 px-3 border text-xs font-bold rounded-xl transition-all cursor-pointer ${time === slot ? 'border-primary bg-primary/10 text-primary font-black' : 'border-gray-200 dark:border-gray-850 hover:bg-gray-50 dark:hover:bg-gray-800/40 text-gray-600 dark:text-gray-300'}`}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      {/* Consultation Mode */}
      <div className="space-y-2">
        <label className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block">Consultation Mode</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {modes.map(m => {
            const Icon = m.icon;
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`p-3 rounded-2xl border text-left flex flex-col justify-between h-24 transition-all cursor-pointer ${active ? 'border-primary bg-primary/5 dark:bg-primary/10' : 'border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700'}`}
              >
                <Icon className={`h-5 w-5 ${active ? 'text-primary' : 'text-gray-400'}`} />
                <div>
                  <div className="font-extrabold text-xs">{m.label}</div>
                  <div className="text-[9px] text-gray-500">{m.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Symptoms Description */}
      <div className="space-y-2">
        <label className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block">Describe Symptoms (Optional)</label>
        <textarea
          rows="3"
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          placeholder="E.g., Mild headache for 2 days, slight fever in the evening..."
          className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-2xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-primary outline-none resize-none dark:text-white"
        ></textarea>
      </div>

      {/* Co-pay / Payment Simulator */}
      <div className="space-y-2 bg-gray-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-gray-100 dark:border-gray-850">
        <label className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 flex items-center gap-1.5 mb-2">
          <CreditCard className="h-4 w-4" /> Consultation Payment Simulator
        </label>
        <div className="flex gap-4">
          {[
            { id: 'card', label: 'Credit/Debit' },
            { id: 'insurance', label: 'Use Copay / Policy' },
            { id: 'cash', label: 'Pay at Clinic' }
          ].map(p => (
            <label key={p.id} className="flex items-center gap-2 cursor-pointer text-xs">
              <input
                type="radio"
                name="payment"
                value={p.id}
                checked={paymentSim === p.id}
                onChange={() => setPaymentSim(p.id)}
                className="accent-primary"
              />
              <span className="font-medium">{p.label}</span>
            </label>
          ))}
        </div>
        {paymentSim === 'insurance' && (
          <p className="text-[10px] text-secondary font-bold mt-2">
            ✓ Eligible Blue Shield Healthcare policy detected. Copay rate of $15.00 applies.
          </p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold rounded-xl shadow-[0_4px_12px_rgba(37,99,235,0.2)] hover:opacity-90 transition-opacity"
      >
        Confirm and Book Consultation (${doctor.fee})
      </button>
    </form>
  );
}
