import React, { useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import MedicineCard from '../components/MedicineCard';
import { ArrowLeft, MapPin, Phone, Star, ShieldCheck, Clock, Award } from 'lucide-react';

export default function PharmacyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pharmaciesList, medicinesList } = useContext(AppContext);

  const pharmacy = pharmaciesList.find(p => p.id === id);

  if (!pharmacy) {
    return (
      <div className="max-w-md mx-auto py-20 text-center space-y-4">
        <h2 className="text-xl font-bold">Pharmacy Not Found</h2>
        <Link to="/medicine-delivery" className="text-primary hover:underline text-sm">Return to Pharmacy storefront</Link>
      </div>
    );
  }

  // Filter medicines to simulate catalog items sold by this pharmacy (e.g. show first 4 medicines)
  const availableMedicines = medicinesList.slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back navigation */}
      <button 
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-primary transition-colors font-bold cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Storefront
      </button>

      {/* Profile Header */}
      <div className="rounded-[36px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left">
          <div className="h-20 w-20 rounded-3xl bg-secondary/15 flex items-center justify-center text-4xl shadow-sm">
            🏪
          </div>
          
          <div className="space-y-2 flex-1">
            <div className="flex flex-wrap gap-2 justify-center sm:justify-start items-center">
              <span className="inline-flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 bg-secondary/10 text-secondary border border-secondary/25 rounded-md">
                <ShieldCheck className="h-3.5 w-3.5" /> Licensed Pharmacy Hub
              </span>
              <span className="text-xs font-semibold text-gray-500">• {pharmacy.distance} away</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white leading-tight">
              {pharmacy.name}
            </h1>
            
            <div className="flex justify-center sm:justify-start items-center gap-4 flex-wrap text-xs text-gray-500 font-medium">
              <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-amber-400 stroke-amber-400" /> <b>{pharmacy.rating}</b> Hub Rating</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Clock className="h-4 w-4 text-gray-400" /> Open 24/7 (SOS Active)</span>
            </div>
          </div>
        </div>

        {/* Contact and address metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-gray-150 dark:border-gray-850 text-xs">
          <div className="space-y-2">
            <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest block">Address</span>
            <span className="font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-gray-400" /> {pharmacy.address}
            </span>
          </div>
          
          <div className="space-y-2">
            <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest block">Pharmacy Support Contact</span>
            <a href={`tel:${pharmacy.phone}`} className="font-bold text-primary hover:underline flex items-center gap-1.5">
              <Phone className="h-4 w-4 text-gray-400" /> {pharmacy.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Stock Catalog */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-black text-gray-900 dark:text-white flex items-center gap-1.5">
            <Award className="h-5 w-5 text-secondary" /> Pharmacy Verified Inventory
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">Available for immediate 10-minute dispatch from this hub location.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {availableMedicines.map(med => (
            <MedicineCard key={med.id} medicine={med} />
          ))}
        </div>
      </section>
    </div>
  );
}
