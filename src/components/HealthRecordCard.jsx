import React, { useState } from 'react';
import { Download, Share2, FileText, Check, Calendar, UserRound } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function HealthRecordCard({ record }) {
  const [downloading, setDownloading] = useState(false);
  const [sharing, setSharing] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      // Simulate file download by creating a mock notification
      const link = document.createElement('a');
      link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(`Health Record: ${record.title}\nDate: ${record.date}\nDoctor: ${record.doctor}\nNotes: ${record.notes}`);
      link.download = `${record.title.replace(/\s+/g, '_')}_record.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 1200);
  };

  const handleShare = () => {
    setSharing(true);
    setTimeout(() => setSharing(false), 2000);
  };

  return (
    <div className="rounded-3xl glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-5 space-y-4 hover:shadow-md transition-shadow relative">
      {/* Category badge and dates */}
      <div className="flex justify-between items-center">
        <span className="text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 bg-primary/10 text-primary rounded-lg">
          {record.category}
        </span>
        <span className="text-[10px] text-gray-400 font-medium flex items-center gap-1">
          <Calendar className="h-3.5 w-3.5" /> {record.date}
        </span>
      </div>

      {/* Title & info */}
      <div className="space-y-1">
        <h3 className="font-extrabold text-sm sm:text-base text-gray-900 dark:text-white flex items-center gap-2">
          <FileText className="h-4 w-4 text-gray-400" /> {record.title}
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
          <UserRound className="h-3.5 w-3.5 text-gray-400" /> Prescribed by {record.doctor}
        </p>
      </div>

      {/* Clinical Notes */}
      <div className="p-3 bg-gray-50 dark:bg-slate-800/40 rounded-2xl text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed border border-gray-100 dark:border-gray-800/40">
        <span className="font-bold text-gray-600 dark:text-gray-300 block mb-0.5">Clinical Remarks:</span>
        {record.notes}
      </div>

      {/* Action triggers */}
      <div className="flex gap-2 pt-2 border-t border-gray-50 dark:border-gray-850">
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="flex-1 py-2 bg-gray-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5"
        >
          {downloading ? (
            <>
              <span className="h-3 w-3 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
              <span>Downloading...</span>
            </>
          ) : (
            <>
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </>
          )}
        </button>

        <button
          onClick={handleShare}
          className="px-3 py-2 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 text-xs font-bold rounded-xl transition-colors flex items-center justify-center"
          title="Share Record"
        >
          <AnimatePresence mode="wait">
            {sharing ? (
              <motion.span
                key="checked"
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.5 }}
                className="text-success flex items-center gap-1"
              >
                <Check className="h-3.5 w-3.5" /> <span className="text-[10px]">Copied!</span>
              </motion.span>
            ) : (
              <motion.span key="share" initial={{ scale: 0.5 }} animate={{ scale: 1 }} exit={{ scale: 0.5 }}>
                <Share2 className="h-3.5 w-3.5" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </div>
  );
}
