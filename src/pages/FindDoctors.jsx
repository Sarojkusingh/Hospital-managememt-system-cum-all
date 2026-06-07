import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import DoctorCard from '../components/DoctorCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { AlertCircle, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FindDoctors() {
  const { doctorsList } = useContext(AppContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [filters, setFilters] = useState({
    specialty: [],
    maxFee: 200,
    minRating: 0,
    languages: []
  });

  // Extract unique specialties & languages from master data
  const uniqueSpecialties = [...new Set(doctorsList.map(d => d.specialty))];
  const uniqueLanguages = [...new Set(doctorsList.flatMap(d => d.languages))];

  // Simulate loading on search/filter changes
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, [searchQuery, filters]);

  // Filtering logic
  const filteredDoctors = doctorsList.filter(doc => {
    // Search query match
    const matchesQuery = 
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.hospital.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.bio.toLowerCase().includes(searchQuery.toLowerCase());

    // Specialty filter match
    const matchesSpecialty = 
      filters.specialty.length === 0 || 
      filters.specialty.includes(doc.specialty);

    // Fee match
    const matchesFee = doc.fee <= filters.maxFee;

    // Rating match
    const matchesRating = doc.rating >= filters.minRating;

    // Languages match
    const matchesLanguages = 
      filters.languages.length === 0 || 
      doc.languages.some(l => filters.languages.includes(l));

    return matchesQuery && matchesSpecialty && matchesFee && matchesRating && matchesLanguages;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-black text-gray-950 dark:text-white">Find Medical Specialists</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Search and schedule real-time online video consultations or offline hospital appointments.</p>
      </div>

      {/* Search Input */}
      <div className="max-w-3xl">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Filters Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-20">
          <FilterPanel
            filters={filters}
            setFilters={setFilters}
            specialties={uniqueSpecialties}
            languages={uniqueLanguages}
          />
        </aside>

        {/* Doctors list Grid */}
        <main className="lg:col-span-8 space-y-6">
          {loading ? (
            <LoadingSkeleton type="card" count={3} />
          ) : filteredDoctors.length === 0 ? (
            /* Empty state */
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="rounded-3xl border border-dashed border-gray-200 dark:border-gray-800 p-12 text-center bg-white dark:bg-slate-900/40"
            >
              <div className="inline-flex p-4 bg-primary/5 rounded-full text-primary mb-4">
                <AlertCircle className="h-8 w-8" />
              </div>
              <h3 className="font-extrabold text-base text-gray-900 dark:text-white">No Physicians Found</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm mx-auto mt-1.5 leading-relaxed">
                We couldn't locate any doctors matching your current query parameters. Try widening your price ranges or adjusting specialties.
              </p>
              <button
                onClick={() => { setSearchQuery(''); setFilters({ specialty: [], maxFee: 200, minRating: 0, languages: [] }); }}
                className="mt-5 py-2.5 px-5 bg-primary text-white text-xs font-bold rounded-xl hover:opacity-90 flex items-center gap-1.5 mx-auto"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset All Filters
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filteredDoctors.map(doctor => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
          )}
        </main>

      </div>
    </div>
  );
}
