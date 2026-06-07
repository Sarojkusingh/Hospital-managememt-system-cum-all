import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, ArrowRight, Activity } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 rounded-[36px] p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
        {/* flasher gradient bar */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-secondary"></div>

        {/* Logo */}
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 bg-primary/10 rounded-2xl text-primary mb-2">
            <Activity className="h-6 w-6 animate-pulse" />
          </div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white">Sign In to MedSphere</h2>
          <p className="text-xs text-gray-500">Access your integrated medical hub profile.</p>
        </div>

        <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs font-semibold">
          <div className="space-y-1.5">
            <label className="text-gray-400 flex items-center gap-1"><Mail className="h-3.5 w-3.5" /> Email Address</label>
            <input 
              type="email" 
              placeholder="E.g., sarah@sky.net"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-50 dark:bg-slate-950 border border-gray-200 dark:border-gray-850 rounded-xl px-4 py-2.5 outline-none dark:text-white"
              required 
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-gray-400 flex items-center gap-1"><Lock className="h-3.5 w-3.5" /> Password Code</label>
            <input 
              type="password" 
              placeholder="••••••••"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="w-full bg-gray-50 dark:bg-slate-950 border border-gray-200 dark:border-gray-850 rounded-xl px-4 py-2.5 outline-none dark:text-white"
              required 
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-primary text-white text-xs font-bold rounded-xl shadow-md hover:opacity-90 flex items-center justify-center gap-1.5"
          >
            Access My Account <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="text-center pt-2 text-xs">
          <span className="text-gray-400">New to MedSphere? </span>
          <Link to="/register" className="text-primary hover:underline font-bold">Register Profile</Link>
        </div>
      </div>
    </div>
  );
}
