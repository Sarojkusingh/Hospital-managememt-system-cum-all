import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Phone, Mail, MapPin, Heart, Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-dark-base border-t border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Logo & Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Activity className="h-6 w-6 text-primary" />
              </div>
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                MedSphere
              </span>
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm">
              Your premium, integrated healthcare super-app. Delivering doctor consultations, instant pharmaceuticals, emergency dispatch, diagnostics, and family care right to your screen.
            </p>
            <div className="space-y-2.5 pt-2">
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <Phone className="h-4 w-4 text-primary" />
                <span>Emergency Dispatch: +1 (800) 911-MEDS</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <Mail className="h-4 w-4 text-secondary" />
                <span>support@medsphere.health</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span>742 Evergreen Terrace, Medical District, NY</span>
              </div>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h3 className="font-bold text-sm text-gray-900 dark:text-white mb-4">Core Ecosystem</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/find-doctors" className="text-gray-500 hover:text-primary transition-colors">Book a Doctor</Link>
              </li>
              <li>
                <Link to="/medicine-delivery" className="text-gray-500 hover:text-primary transition-colors">10-Min Medicine</Link>
              </li>
              <li>
                <Link to="/ambulance-booking" className="text-gray-500 hover:text-primary transition-colors">SOS Ambulance</Link>
              </li>
              <li>
                <Link to="/elder-care" className="text-gray-500 hover:text-primary transition-colors">Home Care Plan</Link>
              </li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h3 className="font-bold text-sm text-gray-900 dark:text-white mb-4">Diagnostics & Records</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/lab-tests" className="text-gray-500 hover:text-primary transition-colors">Diagnostic Packages</Link>
              </li>
              <li>
                <Link to="/health-records" className="text-gray-500 hover:text-primary transition-colors">EHR Digital Records</Link>
              </li>
              <li>
                <Link to="/insurance" className="text-gray-500 hover:text-primary transition-colors">Insurance Policy</Link>
              </li>
              <li>
                <Link to="/ai-assistant" className="text-gray-500 hover:text-primary transition-colors">Symptom Checker</Link>
              </li>
            </ul>
          </div>

          {/* Links 3 */}
          <div>
            <h3 className="font-bold text-sm text-gray-900 dark:text-white mb-4">Support & Trust</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/contact" className="text-gray-500 hover:text-primary transition-colors">Contact Center</Link>
              </li>
              <li>
                <Link to="/login" className="text-gray-500 hover:text-primary transition-colors">Member Sign In</Link>
              </li>
              <li>
                <Link to="/register" className="text-gray-500 hover:text-primary transition-colors">Register Account</Link>
              </li>
              <li className="flex items-center gap-1.5 text-xs text-secondary font-semibold pt-2">
                <Shield className="h-4 w-4" /> HIPAA Compliant
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-100 dark:border-gray-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} MedSphere Technologies Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:underline cursor-pointer">Privacy Policy</span>
            <span className="hover:underline cursor-pointer">Terms of Service</span>
            <span className="hover:underline cursor-pointer">Cookie Settings</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
