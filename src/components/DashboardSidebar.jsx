import React from 'react';
import { 
  LayoutDashboard, Users, Clock, Activity, FileSpreadsheet, 
  Settings, UserSquare2, ShieldAlert
} from 'lucide-react';

export default function DashboardSidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'overview', label: 'Ecosystem Overview', icon: LayoutDashboard },
    { id: 'family', label: 'Family Directory', icon: Users },
    { id: 'vitals', label: 'Eldercare Vitals', icon: Activity },
    { id: 'reminders', label: 'Medication Alarms', icon: Clock },
    { id: 'history', label: 'Claims & Records', icon: FileSpreadsheet },
    { id: 'settings', label: 'Account Settings', icon: Settings },
  ];

  return (
    <div className="w-full lg:w-64 shrink-0 rounded-3xl glass-panel bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 p-4 space-y-4">
      {/* Short Summary panel */}
      <div className="p-3.5 bg-gradient-to-tr from-primary/10 to-secondary/10 border border-primary/10 rounded-2xl hidden lg:block">
        <span className="text-[10px] font-extrabold text-primary uppercase tracking-wider block">Security Protocol</span>
        <div className="flex items-center gap-1.5 text-xs font-bold text-gray-900 dark:text-white mt-1">
          <UserSquare2 className="h-4 w-4 text-secondary" /> Connected Account
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-1.5 pb-2 lg:pb-0 scrollbar-none">
        {menuItems.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${activeTab === item.id ? 'bg-primary text-white shadow-[0_3px_8px_rgba(37,99,235,0.15)]' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800/40'}`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
