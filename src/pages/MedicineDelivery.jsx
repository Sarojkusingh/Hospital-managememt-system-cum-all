import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import MedicineCard from '../components/MedicineCard';
import PrescriptionUploader from '../components/PrescriptionUploader';
import DeliveryTracker from '../components/DeliveryTracker';
import { 
  Pill, Search, ShoppingBag, FileText, Compass, 
  MapPin, ShieldAlert, Award, Star, Zap, ShoppingCart
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MedicineDelivery() {
  const { 
    medicinesList, pharmaciesList, cart, updateCartQuantity, 
    checkoutMedicines, orders 
  } = useContext(AppContext);

  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [checkoutOption, setCheckoutOption] = useState('Standard'); // Standard, Emergency
  const [showPrescriptionModal, setShowPrescriptionModal] = useState(false);

  const categories = ['All', 'Emergency', 'Chronic Care', 'Pain Relief', 'Baby Care', 'Wellness'];

  // Filter medicines list
  const filteredMedicines = medicinesList.filter(med => {
    const matchesCategory = activeCategory === 'All' || med.category === activeCategory;
    const matchesSearch = med.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          med.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const rxRequiredInCart = cart.some(item => item.requiresPrescription);

  // Active live orders (last order)
  const activeOrder = orders[0];

  const handleCheckoutClick = () => {
    checkoutMedicines(checkoutOption);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* 1. Hero Promo banner */}
      <section className="bg-gradient-to-tr from-secondary/15 via-primary/5 to-secondary/10 border border-secondary/20 rounded-[36px] p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-secondary text-white text-[10px] font-extrabold rounded-full uppercase tracking-wider">
            <Zap className="h-3 w-3 fill-white" /> Rapid Dispatch
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 dark:text-white leading-tight">
            10-Minute Medicine Delivery
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-lg leading-relaxed">
            Order prescription and OTC medicines from verified local pharmacies. Live routing algorithms guarantee delivery at your doorstep within 10-15 minutes.
          </p>
          <div className="flex gap-3 pt-1">
            <button
              onClick={() => setShowPrescriptionModal(true)}
              className="py-2.5 px-4 bg-primary text-white text-xs font-bold rounded-xl hover:opacity-90 flex items-center gap-1.5"
            >
              <FileText className="h-4 w-4" /> Upload Prescription Slip
            </button>
          </div>
        </div>
        
        <div className="text-8xl select-none hidden md:block">
          🛵📦
        </div>
      </section>

      {/* 2. Main Storefront Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left main catalog */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Categories select row */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold shrink-0 transition-all cursor-pointer ${activeCategory === cat ? 'bg-secondary text-white shadow-md' : 'bg-gray-50 dark:bg-slate-800/40 border border-gray-100 dark:border-gray-800 text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar inside storefront */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search pharmacy inventory..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-2xl text-xs focus:ring-1 focus:ring-secondary focus:border-secondary outline-none dark:text-white"
            />
            <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
          </div>

          {/* Medicines Cards list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMedicines.map(med => (
              <MedicineCard key={med.id} medicine={med} />
            ))}
          </div>

          {/* Nearby pharmacies list */}
          <section className="space-y-4">
            <h3 className="font-extrabold text-sm sm:text-base text-gray-950 dark:text-white flex items-center gap-1.5">
              <Compass className="h-5 w-5 text-primary" /> Verified Pharmacy Hubs Nearby
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {pharmaciesList.map(phm => (
                <Link 
                  to={`/pharmacy/${phm.id}`}
                  key={phm.id} 
                  className="p-4 bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 rounded-3xl block hover:border-secondary/20 transition-all glow-card"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest">{phm.distance} away</span>
                    {phm.certified && (
                      <span className="h-4 w-4 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-[9px]" title="Certified Hub">✓</span>
                    )}
                  </div>
                  <h4 className="font-extrabold text-xs text-gray-900 dark:text-white mt-2 leading-snug">{phm.name}</h4>
                  <div className="flex items-center gap-1 text-[10px] text-gray-500 mt-1">
                    <Star className="h-3 w-3 fill-amber-400 stroke-amber-400" />
                    <span>{phm.rating}</span>
                  </div>
                  <p className="text-[9px] text-gray-400 mt-1.5 truncate"><MapPin className="h-3 w-3 inline mr-0.5" /> {phm.address}</p>
                </Link>
              ))}
            </div>
          </section>

        </div>

        {/* Right Cart checkout pane */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Active tracker preview */}
          {activeOrder && (activeOrder.status === 'Preparing' || activeOrder.status.includes('SOS')) && (
            <DeliveryTracker order={activeOrder} />
          )}

          {/* Cart checkout */}
          <div className="rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 space-y-5">
            <h3 className="font-extrabold text-sm sm:text-base text-gray-950 dark:text-white flex items-center gap-2 pb-3 border-b border-gray-50 dark:border-gray-850">
              <ShoppingBag className="h-5 w-5 text-secondary" /> Purchase Summary
            </h3>

            {cart.length === 0 ? (
              <div className="py-12 text-center text-xs text-gray-400 flex flex-col items-center gap-2">
                <ShoppingCart className="h-8 w-8 text-gray-300" />
                <span>Your basket is empty. Add medicine items to proceed.</span>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Items list */}
                <div className="max-h-56 overflow-y-auto space-y-3 pr-1">
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between items-center py-2.5 border-b border-gray-50 dark:border-gray-850 last:border-0">
                      <div>
                        <h4 className="font-bold text-xs text-gray-900 dark:text-white">{item.name}</h4>
                        <span className="text-[9px] text-gray-400">${item.price.toFixed(2)} x {item.quantity}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="h-5 w-5 border border-gray-200 dark:border-gray-700 text-xs font-bold rounded flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-850 cursor-pointer"
                        >-</button>
                        <span className="text-xs font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="h-5 w-5 border border-gray-200 dark:border-gray-700 text-xs font-bold rounded flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-850 cursor-pointer"
                        >+</button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Prescription alerts details */}
                {rxRequiredInCart && (
                  <div className="p-3 bg-emergency/10 border border-emergency/20 rounded-2xl flex gap-2">
                    <ShieldAlert className="h-5 w-5 text-emergency shrink-0 mt-0.5" />
                    <p className="text-[9px] text-emergency leading-normal font-semibold">
                      Prescription required! Our dispatch agents require an uploaded RX image to verify this order before delivery dispatch.
                    </p>
                  </div>
                )}

                {/* Dispatch options speed */}
                <div className="bg-gray-50 dark:bg-slate-800/40 p-3.5 rounded-2xl border border-gray-100 dark:border-gray-800 space-y-2">
                  <span className="text-[9px] font-extrabold uppercase text-gray-400 block tracking-wider">Delivery Speed Option</span>
                  <div className="flex gap-3">
                    <label className="flex items-center gap-1.5 cursor-pointer text-xs">
                      <input 
                        type="radio" 
                        name="speed" 
                        checked={checkoutOption === 'Standard'} 
                        onChange={() => setCheckoutOption('Standard')}
                        className="accent-primary"
                      />
                      <span className="font-semibold">Standard (25 mins)</span>
                    </label>
                    
                    <label className="flex items-center gap-1.5 cursor-pointer text-xs">
                      <input 
                        type="radio" 
                        name="speed" 
                        checked={checkoutOption === 'Emergency'} 
                        onChange={() => setCheckoutOption('Emergency')}
                        className="accent-emergency"
                      />
                      <span className="font-extrabold text-emergency flex items-center gap-0.5">
                        SOS Emergency (10 mins)
                      </span>
                    </label>
                  </div>
                </div>

                {/* Pricing values */}
                <div className="space-y-1.5 text-xs border-t border-gray-100 dark:border-gray-850 pt-3">
                  <div className="flex justify-between text-gray-500">
                    <span>Medicines subtotal:</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Delivery Charge:</span>
                    <span>{checkoutOption === 'Emergency' ? '$5.00' : '$2.00'}</span>
                  </div>
                  <div className="flex justify-between font-black text-sm pt-2 border-t border-gray-100 dark:border-gray-800">
                    <span>Order Total:</span>
                    <span className="text-secondary">${(cartTotal + (checkoutOption === 'Emergency' ? 5 : 2)).toFixed(2)}</span>
                  </div>
                </div>

                {/* Checkout Trigger */}
                <button
                  onClick={handleCheckoutClick}
                  disabled={rxRequiredInCart && !activeOrder} // simple check
                  className={`w-full py-3 text-white text-xs font-bold rounded-xl shadow-md transition-all ${checkoutOption === 'Emergency' ? 'bg-emergency hover:opacity-90' : 'bg-primary hover:opacity-90'}`}
                >
                  Confirm Dispatch Order
                </button>
              </div>
            )}
          </div>
        </aside>

      </div>

      {/* Prescription upload overlay modal */}
      <AnimatePresence>
        {showPrescriptionModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 relative"
            >
              <button 
                onClick={() => setShowPrescriptionModal(false)}
                className="absolute top-4 right-4 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400"
              >
                ✕
              </button>
              
              <div className="space-y-4">
                <PrescriptionUploader />
                <button
                  onClick={() => setShowPrescriptionModal(false)}
                  className="w-full py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white text-xs font-bold rounded-xl border border-gray-200 dark:border-gray-750"
                >
                  Close Panel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
