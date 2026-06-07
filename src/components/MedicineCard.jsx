import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { ShoppingCart, Flame, ShieldAlert, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MedicineCard({ medicine }) {
  const { addToCart, cart } = useContext(AppContext);
  const cartItem = cart.find(item => item.id === medicine.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-3xl glass-panel glow-card bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 p-4 flex flex-col justify-between h-full hover:shadow-lg transition-all"
    >
      <div className="space-y-3 relative">
        {/* Prescription or Delivery Tags */}
        <div className="absolute top-0 right-0 flex flex-col gap-1.5 z-10 items-end">
          {medicine.requiresPrescription && (
            <span className="text-[9px] font-bold py-0.5 px-2 bg-emergency/10 text-emergency border border-emergency/20 rounded-md flex items-center gap-1">
              <ShieldAlert className="h-3 w-3" /> Rx Required
            </span>
          )}
          <span className="text-[9px] font-bold py-0.5 px-2 bg-secondary/15 text-secondary border border-secondary/20 rounded-md flex items-center gap-0.5">
            <Zap className="h-3 w-3 fill-secondary" /> {medicine.time}
          </span>
        </div>

        {/* Medicine Image */}
        <div className="h-36 w-full rounded-2xl bg-gray-50 dark:bg-slate-950 flex items-center justify-center overflow-hidden border border-gray-100 dark:border-gray-800/80">
          <img 
            src={medicine.image} 
            alt={medicine.name} 
            className="h-28 w-28 object-contain hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Info */}
        <div className="space-y-1">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400">
            {medicine.category}
          </span>
          <h3 className="font-extrabold text-sm sm:text-base text-gray-900 dark:text-white leading-snug">
            {medicine.name}
          </h3>
          <p className="text-[11px] text-gray-500 line-clamp-2 min-h-[32px]">
            {medicine.description}
          </p>
        </div>
      </div>

      {/* Pricing & Cart Add */}
      <div className="flex items-center justify-between pt-3 mt-3 border-t border-gray-50 dark:border-gray-850">
        <div className="space-y-0.5">
          <span className="text-[9px] text-gray-400 block uppercase tracking-wider">Retail Price</span>
          <span className="text-sm sm:text-base font-extrabold text-gray-900 dark:text-white">${medicine.price.toFixed(2)}</span>
        </div>

        <button
          onClick={() => addToCart(medicine)}
          className={`py-2 px-3.5 text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm transition-all ${quantity > 0 ? 'bg-secondary text-white' : 'bg-primary text-white hover:opacity-90'}`}
        >
          <ShoppingCart className="h-3.5 w-3.5" />
          {quantity > 0 ? `In Cart (${quantity})` : 'Add to Cart'}
        </button>
      </div>
    </motion.div>
  );
}
