import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SOSButton from './components/SOSButton';

// Pages
import Home from './pages/Home';
import FindDoctors from './pages/FindDoctors';
import DoctorDetails from './pages/DoctorDetails';
import BookAppointment from './pages/BookAppointment';
import MedicineDelivery from './pages/MedicineDelivery';
import PharmacyDetails from './pages/PharmacyDetails';
import AmbulanceBooking from './pages/AmbulanceBooking';
import ElderCareServices from './pages/ElderCareServices';
import HealthRecords from './pages/HealthRecords';
import LabTests from './pages/LabTests';
import Insurance from './pages/Insurance';
import AIAssistant from './pages/AIAssistant';
import Dashboard from './pages/Dashboard';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';

export default function App() {
  return (
    <AppProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-dark-base text-slate-800 dark:text-gray-250 transition-colors duration-300">
          
          {/* Main Navigation Header */}
          <Navbar />

          {/* Main page content area */}
          <main className="flex-1 w-full">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/find-doctors" element={<FindDoctors />} />
              <Route path="/doctor/:id" element={<DoctorDetails />} />
              <Route path="/book/:id" element={<BookAppointment />} />
              <Route path="/medicine-delivery" element={<MedicineDelivery />} />
              <Route path="/pharmacy/:id" element={<PharmacyDetails />} />
              <Route path="/ambulance-booking" element={<AmbulanceBooking />} />
              <Route path="/elder-care" element={<ElderCareServices />} />
              <Route path="/health-records" element={<HealthRecords />} />
              <Route path="/lab-tests" element={<LabTests />} />
              <Route path="/insurance" element={<Insurance />} />
              <Route path="/ai-assistant" element={<AIAssistant />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Routes>
          </main>

          {/* Shared Fixed Floating SOS Button */}
          <SOSButton />

          {/* Page Footer */}
          <Footer />

        </div>
      </Router>
    </AppProvider>
  );
}
