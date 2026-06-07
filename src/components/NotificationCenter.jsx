import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Bell, CheckSquare, Trash2, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NotificationCenter() {
  const { notifications, markAllNotificationsRead } = useContext(AppContext);

  return (
    <div className="rounded-3xl glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-5 space-y-4">
      <div className="flex justify-between items-center pb-2.5 border-b border-gray-50 dark:border-gray-800/65">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-primary" />
          <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">Recent Alerts</h3>
        </div>
        {notifications.some(n => !n.read) && (
          <button
            onClick={markAllNotificationsRead}
            className="text-[10px] text-primary hover:underline font-bold flex items-center gap-1"
          >
            <CheckSquare className="h-3.5 w-3.5" /> Mark all read
          </button>
        )}
      </div>

      <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
        {notifications.length === 0 ? (
          <div className="py-12 text-center text-xs text-gray-400">
            No active notifications at this time.
          </div>
        ) : (
          notifications.map(n => (
            <div
              key={n.id}
              className={`p-3.5 rounded-2xl border transition-all ${n.read ? 'bg-white dark:bg-slate-900 border-gray-100 dark:border-gray-800/80 hover:bg-gray-50 dark:hover:bg-slate-800/30' : 'bg-primary/5 dark:bg-primary/10 border-primary/20'}`}
            >
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-xs text-gray-900 dark:text-white leading-tight">{n.title}</h4>
                <span className="text-[8px] text-gray-400 font-medium shrink-0 ml-2">{n.time}</span>
              </div>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1 leading-normal">
                {n.desc}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
