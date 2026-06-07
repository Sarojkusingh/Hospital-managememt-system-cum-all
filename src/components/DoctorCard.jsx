import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShieldCheck, MapPin, Calendar, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DoctorCard({ doctor }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="rounded-3xl glass-panel glow-card bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 p-5 flex flex-col justify-between h-full hover:shadow-lg transition-all"
    >
      <div className="space-y-4">
        {/* Header: Photo and Badges */}
        <div className="flex gap-4 items-start">
          <img 
            src={doctor.avatar} 
            alt={doctor.name} 
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-primary/15 shadow-sm"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-secondary font-bold">
              <ShieldCheck className="h-4 w-4" /> Verified Expert
            </div>
            <h3 className="font-extrabold text-sm sm:text-base text-gray-900 dark:text-white leading-tight">
              {doctor.name}
            </h3>
            <p className="text-xs text-primary font-medium">{doctor.specialty}</p>
            <div className="flex items-center gap-1 text-[11px] text-gray-500">
              <Star className="h-3 w-3 fill-amber-400 stroke-amber-400" />
              <span className="font-bold text-gray-900 dark:text-white">{doctor.rating}</span>
              <span>({doctor.reviews} Reviews)</span>
            </div>
          </div>
        </div>

        {/* Experience and Hospital */}
        <div className="space-y-2.5 pt-3 border-t border-gray-50 dark:border-gray-800/50">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Calendar className="h-4 w-4 text-gray-400" />
            <span>{doctor.experience} Years of Clinical Experience</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <MapPin className="h-4 w-4 text-gray-400" />
            <span className="truncate">{doctor.hospital}</span>
          </div>
        </div>

        {/* Available slots tease */}
        <div className="bg-gray-50 dark:bg-slate-800/40 p-3 rounded-2xl">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 flex items-center gap-1.5 mb-1.5">
            <Clock className="h-3 w-3" /> Next Available Slots
          </span>
          <div className="flex flex-wrap gap-1.5">
            {doctor.slots.slice(0, 3).map((slot, index) => (
              <span 
                key={index}
                className="text-[10px] font-bold py-1 px-2.5 bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 rounded-lg text-gray-600 dark:text-gray-300"
              >
                {slot}
              </span>
            ))}
            {doctor.slots.length > 3 && (
              <span className="text-[9px] font-bold text-primary self-center px-1">+{doctor.slots.length - 3} more</span>
            )}
          </div>
        </div>
      </div>

      {/* Footer: Fee and Book Trigger */}
      <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-50 dark:border-gray-800/50">
        <div>
          <span className="text-[10px] text-gray-400 block uppercase tracking-wider">Consultation Fee</span>
          <span className="text-base font-extrabold text-secondary">${doctor.fee}</span>
        </div>
        
        <Link 
          to={`/doctor/${doctor.id}`}
          className="py-2.5 px-4 bg-primary text-white text-xs font-bold rounded-xl shadow-[0_3px_10px_rgba(37,99,235,0.15)] hover:opacity-90 transition-opacity"
        >
          Book Consultation
        </Link>
      </div>
    </motion.div>
  );
}
