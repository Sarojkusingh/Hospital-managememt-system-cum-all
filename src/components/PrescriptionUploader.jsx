import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { UploadCloud, CheckCircle2, ShieldAlert, Plus, ClipboardList } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PrescriptionUploader() {
  const { medicinesList, addToCart } = useContext(AppContext);
  const [file, setFile] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [scannedResult, setScannedResult] = useState(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setScanning(true);
      
      // Simulate OCR scan
      setTimeout(() => {
        setScanning(false);
        // Match 2 medicines from medicinesList
        setScannedResult([
          medicinesList[0], // Lipitor
          medicinesList[5]  // Metformin
        ]);
      }, 2500);
    }
  };

  const addAllScanned = () => {
    if (!scannedResult) return;
    scannedResult.forEach(med => addToCart(med));
    setFile(null);
    setScannedResult(null);
  };

  return (
    <div className="rounded-3xl glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-5 space-y-4">
      <div className="flex items-center gap-2 pb-2.5 border-b border-gray-50 dark:border-gray-800/65">
        <ClipboardList className="h-5 w-5 text-primary" />
        <div>
          <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">Smart Prescription Reader</h3>
          <p className="text-[10px] text-gray-500">Upload prescription to extract and add medicines instantly.</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {scanning ? (
          /* Scanning state */
          <motion.div
            key="scanning"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-10 flex flex-col items-center justify-center space-y-4"
          >
            <div className="relative">
              <UploadCloud className="h-10 w-10 text-primary animate-bounce" />
              <div className="absolute inset-0 border border-dashed border-primary rounded-full animate-ping opacity-30"></div>
            </div>
            <div className="space-y-1.5 text-center w-full max-w-[200px]">
              <span className="text-xs font-bold block">Parsing Prescription...</span>
              {/* Progress bar */}
              <div className="h-1.5 w-full bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2.3, ease: 'linear' }}
                  className="h-full bg-primary"
                />
              </div>
              <span className="text-[9px] text-gray-400">Digital OCR analysis active</span>
            </div>
          </motion.div>
        ) : scannedResult ? (
          /* Result state */
          <motion.div
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 p-3 bg-success/10 border border-success/20 rounded-2xl">
              <CheckCircle2 className="h-5 w-5 text-success shrink-0" />
              <div>
                <h4 className="font-bold text-xs text-success">Extraction Successful</h4>
                <p className="text-[10px] text-gray-500 dark:text-gray-400">Identified 2 chronic care medicines.</p>
              </div>
            </div>

            <div className="space-y-2">
              {scannedResult.map(med => (
                <div key={med.id} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-slate-800/40 rounded-2xl border border-gray-100 dark:border-gray-800/40">
                  <div>
                    <h5 className="font-extrabold text-xs text-gray-900 dark:text-white">{med.name}</h5>
                    <span className="text-[9px] text-gray-400">{med.category} • ${med.price.toFixed(2)}</span>
                  </div>
                  <button
                    onClick={() => addToCart(med)}
                    className="p-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={addAllScanned}
                className="flex-1 py-2.5 bg-primary text-white text-xs font-bold rounded-xl hover:opacity-90 transition-opacity"
              >
                Add All to Cart
              </button>
              <button
                onClick={() => { setFile(null); setScannedResult(null); }}
                className="px-4 py-2.5 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-white text-xs font-bold rounded-xl transition-colors border border-gray-200 dark:border-gray-750"
              >
                Retry
              </button>
            </div>
          </motion.div>
        ) : (
          /* Dropzone state */
          <motion.div
            key="dropzone"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="border-2 border-dashed border-gray-200 dark:border-gray-850 hover:border-primary/50 dark:hover:border-primary/50 rounded-2xl p-6 transition-colors text-center relative cursor-pointer"
          >
            <input 
              type="file"
              accept="image/*,.pdf"
              onChange={handleFileChange}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            <div className="flex flex-col items-center justify-center space-y-2.5">
              <div className="p-3 bg-primary/5 rounded-2xl text-primary">
                <UploadCloud className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-gray-900 dark:text-white block">Upload Prescription</span>
                <span className="text-[10px] text-gray-400">PDF, JPG, PNG up to 10MB</span>
              </div>
              <span className="text-[9px] text-primary hover:underline font-semibold">Browse Files</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-start gap-2 bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-800/40 p-2.5 rounded-2xl text-[9px] text-gray-500 leading-normal">
        <ShieldAlert className="h-4 w-4 text-primary shrink-0" />
        <span>MedSphere respects user privacy. Your records are processed via client-side algorithms compliant with EHR protocols.</span>
      </div>
    </div>
  );
}
