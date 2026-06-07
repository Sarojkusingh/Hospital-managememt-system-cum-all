import React, { useContext, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import AppointmentForm from '../components/AppointmentForm';
import { 
  ArrowLeft, CheckCircle2, Video, Calendar, ShieldCheck, 
  ChevronRight, Laptop, PhoneCall, HeartHandshake, Home
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function BookAppointment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { doctorsList, bookAppointment } = useContext(AppContext);
  const [bookingDetails, setBookingDetails] = useState(null);
  const [simulatedCall, setSimulatedCall] = useState(false);

  const doctor = doctorsList.find(d => d.id === id);

  if (!doctor) {
    return (
      <div className="max-w-md mx-auto py-20 text-center space-y-4">
        <h2 className="text-xl font-bold">Doctor Not Found</h2>
        <Link to="/find-doctors" className="text-primary hover:underline text-sm">Return to directory</Link>
      </div>
    );
  }

  const handleBookingConfirm = (formData) => {
    const apt = bookAppointment(formData);
    setBookingDetails(apt);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header back navigation */}
      <button 
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-primary transition-colors font-bold cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" /> Back to details
      </button>

      {!bookingDetails ? (
        /* Form view */
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white">Schedule Consult Slot</h1>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Confirm scheduling details with {doctor.name}.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form */}
            <div className="lg:col-span-8 rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-6 sm:p-8">
              <AppointmentForm doctor={doctor} onSubmit={handleBookingConfirm} />
            </div>

            {/* Doctor info sidebar summary */}
            <aside className="lg:col-span-4 rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-5 space-y-4">
              <div className="flex gap-3 items-center">
                <img src={doctor.avatar} className="h-12 w-12 rounded-xl object-cover" alt="avatar" />
                <div>
                  <h4 className="font-extrabold text-xs text-gray-950 dark:text-white">{doctor.name}</h4>
                  <span className="text-[10px] text-primary font-semibold block">{doctor.specialty}</span>
                </div>
              </div>
              <div className="space-y-2 text-[10px] text-gray-500 pt-3 border-t border-gray-100 dark:border-gray-850">
                <div className="flex justify-between">
                  <span>Consult Fee:</span>
                  <span className="font-bold text-gray-950 dark:text-white">${doctor.fee}</span>
                </div>
                <div className="flex justify-between">
                  <span>Location:</span>
                  <span className="font-bold text-gray-950 dark:text-white truncate max-w-[120px]">{doctor.hospital}</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      ) : (
        /* Success Booking State */
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-2xl mx-auto rounded-[36px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-8 text-center space-y-8 shadow-2xl relative overflow-hidden"
        >
          {/* Confirmed Banner check icon */}
          <div className="relative inline-flex items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-success/10 animate-ping opacity-75"></span>
            <div className="h-20 w-20 rounded-full bg-success/10 border-2 border-success flex items-center justify-center">
              <CheckCircle2 className="h-10 w-10 text-success" />
            </div>
          </div>

          <div className="space-y-2.5">
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white">Consultation Scheduled!</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 px-6">
              Your appointment with <b>{bookingDetails.doctorName}</b> has been locked and confirmed. Details has been uploaded into your Patient Dashboard logs.
            </p>
          </div>

          {/* Ticket metadata */}
          <div className="p-5 bg-gray-50 dark:bg-slate-800/40 rounded-3xl border border-gray-100 dark:border-gray-800/40 grid grid-cols-2 gap-4 text-left max-w-md mx-auto">
            <div>
              <span className="text-[9px] text-gray-400 block uppercase tracking-wider">Date</span>
              <span className="text-xs font-bold text-gray-900 dark:text-white">{bookingDetails.date}</span>
            </div>
            <div>
              <span className="text-[9px] text-gray-400 block uppercase tracking-wider">Time Slot</span>
              <span className="text-xs font-bold text-gray-900 dark:text-white">{bookingDetails.time}</span>
            </div>
            <div>
              <span className="text-[9px] text-gray-400 block uppercase tracking-wider">Mode</span>
              <span className="text-xs font-bold text-primary flex items-center gap-1">
                <Video className="h-3.5 w-3.5" /> {bookingDetails.mode} consult
              </span>
            </div>
            <div>
              <span className="text-[9px] text-gray-400 block uppercase tracking-wider">Consulting Fee</span>
              <span className="text-xs font-bold text-secondary">${bookingDetails.fee}</span>
            </div>
          </div>

          {/* Telemedicine Launcher or instructions */}
          {bookingDetails.mode !== 'In-Clinic' ? (
            <div className="space-y-4 pt-4">
              <div className="p-4 bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-2xl text-left flex gap-3">
                <Laptop className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-xs text-primary">Telemedicine Virtual Cabin</h4>
                  <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-relaxed mt-0.5">
                    Launch virtual diagnosis cabin. Compatible with camera, mic, and live EHR readings feeds.
                  </p>
                </div>
              </div>

              {!simulatedCall ? (
                <button
                  onClick={() => setSimulatedCall(true)}
                  className="w-full py-3 bg-primary text-white text-xs font-bold rounded-2xl hover:opacity-90 flex items-center justify-center gap-1.5 shadow-md"
                >
                  <Video className="h-4 w-4" /> Simulate Joining Video Cabin
                </button>
              ) : (
                /* Simulated Video Panel */
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-slate-950 p-4 relative text-white space-y-4"
                >
                  <div className="h-48 bg-slate-900 rounded-xl relative overflow-hidden flex items-center justify-center">
                    {/* Simulated doc video */}
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${doctor.avatar})`, filter: 'brightness(0.7)' }}></div>
                    <div className="absolute top-3 right-3 bg-red-600 px-2 py-0.5 rounded text-[8px] font-bold animate-pulse">LIVE CONNECTED</div>
                    
                    {/* Doctor name tag overlay */}
                    <span className="absolute bottom-3 left-3 text-[10px] font-bold bg-slate-900/60 px-2.5 py-1 rounded-lg backdrop-blur-sm">{doctor.name} (Cardiologist)</span>
                    
                    {/* Small self camera box */}
                    <div className="absolute bottom-3 right-3 w-16 h-20 bg-slate-800 border border-white/20 rounded-lg overflow-hidden flex items-center justify-center">
                      <span className="text-[9px]">Self camera</span>
                    </div>
                  </div>
                  <div className="flex justify-center gap-3">
                    <button 
                      onClick={() => setSimulatedCall(false)}
                      className="px-4 py-2 bg-emergency text-white text-xs font-bold rounded-lg hover:opacity-95"
                    >
                      Disconnect Consult
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          ) : (
            <div className="p-4 bg-gray-50 dark:bg-slate-800/40 rounded-2xl text-left text-xs space-y-1">
              <span className="font-extrabold text-gray-800 dark:text-white block">In-Clinic Instructions:</span>
              <p className="text-gray-500 dark:text-gray-400 text-[11px] leading-relaxed">
                Please arrive 15 minutes before the scheduled time slot ({bookingDetails.time}) at the reception counter of <b>{doctor.hospital}</b>. Show your medical verification code: <b>{bookingDetails.id}</b>.
              </p>
            </div>
          )}

          {/* Quick buttons */}
          <div className="flex gap-3 pt-6 border-t border-gray-100 dark:border-gray-850">
            <Link
              to="/dashboard"
              className="flex-1 py-3 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white text-xs font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center justify-center gap-1.5"
            >
              <Home className="h-4 w-4" /> Go to Dashboard
            </Link>
            <Link
              to="/find-doctors"
              className="flex-1 py-3 bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold rounded-xl hover:opacity-90 flex items-center justify-center gap-1"
            >
              Book Another Doctor <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  );
}
