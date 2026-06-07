import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { 
  Sun, Moon, Bell, ShoppingCart, Activity, User, 
  Menu, X, Heart, ShieldAlert, LogOut, CheckSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { 
    theme, toggleTheme, user, cart, notifications, 
    markAllNotificationsRead, updateCartQuantity, checkoutMedicines 
  } = useContext(AppContext);
  
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const unreadNotifications = notifications.filter(n => !n.read).length;
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    setShowCart(false);
    navigate('/medicine-delivery');
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b glass-panel bg-white/80 dark:bg-dark-base/80 backdrop-blur-md transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-all">
              <Activity className="h-6 w-6 text-primary animate-pulse" />
            </div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              MedSphere
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            <Link to="/find-doctors" className="text-sm font-medium hover:text-primary transition-colors">Find Doctors</Link>
            <Link to="/medicine-delivery" className="text-sm font-medium hover:text-primary transition-colors">Medicines</Link>
            <Link to="/ambulance-booking" className="text-sm font-medium hover:text-primary transition-colors">Ambulance</Link>
            <Link to="/elder-care" className="text-sm font-medium hover:text-primary transition-colors">Elder Care</Link>
            <Link to="/lab-tests" className="text-sm font-medium hover:text-primary transition-colors">Lab Tests</Link>
            <Link to="/health-records" className="text-sm font-medium hover:text-primary transition-colors">EHR Records</Link>
            <Link to="/insurance" className="text-sm font-medium hover:text-primary transition-colors">Insurance</Link>
            <Link to="/ai-assistant" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1.5">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              AI Assistant
            </Link>
          </div>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button 
                onClick={() => { setShowNotifications(!showNotifications); setShowCart(false); setShowProfileMenu(false); }}
                className="p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative"
              >
                <Bell className="h-5 w-5" />
                {unreadNotifications > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-4 w-4 bg-emergency text-[10px] font-bold text-white rounded-full flex items-center justify-center">
                    {unreadNotifications}
                  </span>
                )}
              </button>
              
              <AnimatePresence>
                {showNotifications && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-80 rounded-2xl glass-panel shadow-xl py-2 z-50 bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800"
                  >
                    <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                      <span className="font-semibold text-sm">Notifications</span>
                      {unreadNotifications > 0 && (
                        <button 
                          onClick={markAllNotificationsRead}
                          className="text-xs text-primary font-medium hover:underline"
                        >
                          Mark all read
                        </button>
                      )}
                    </div>
                    <div className="max-h-60 overflow-y-auto px-2">
                      {notifications.length === 0 ? (
                        <div className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">No new alerts</div>
                      ) : (
                        notifications.map(n => (
                          <div 
                            key={n.id} 
                            className={`p-3 my-1 rounded-xl transition-colors ${n.read ? 'hover:bg-gray-50 dark:hover:bg-gray-800/50' : 'bg-primary/5 dark:bg-primary/10 border-l-2 border-primary'}`}
                          >
                            <h4 className="font-semibold text-xs text-gray-950 dark:text-white">{n.title}</h4>
                            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">{n.desc}</p>
                            <span className="text-[9px] text-gray-400 block mt-1">{n.time}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Cart Dropdown */}
            <div className="relative">
              <button 
                onClick={() => { setShowCart(!showCart); setShowNotifications(false); setShowProfileMenu(false); }}
                className="p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartItemsCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-4 w-4 bg-secondary text-[10px] font-bold text-white rounded-full flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {showCart && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-80 rounded-2xl glass-panel shadow-xl py-3 z-50 bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800"
                  >
                    <div className="px-4 pb-2 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                      <span className="font-semibold text-sm">Medicine Cart</span>
                      <span className="text-xs text-gray-500">{cartItemsCount} items</span>
                    </div>
                    <div className="max-h-60 overflow-y-auto px-4 py-2">
                      {cart.length === 0 ? (
                        <div className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">Cart is empty</div>
                      ) : (
                        cart.map(item => (
                          <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-50 dark:border-gray-800 last:border-b-0">
                            <div>
                              <h4 className="font-semibold text-xs text-gray-900 dark:text-white">{item.name}</h4>
                              <p className="text-[10px] text-gray-500">${item.price} x {item.quantity}</p>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button 
                                onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                                className="h-5 w-5 text-xs border rounded flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800"
                              >-</button>
                              <span className="text-xs font-semibold">{item.quantity}</span>
                              <button 
                                onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                                className="h-5 w-5 text-xs border rounded flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800"
                              >+</button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                    {cart.length > 0 && (
                      <div className="px-4 pt-3 border-t border-gray-100 dark:border-gray-800">
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-xs font-medium">Estimated Total:</span>
                          <span className="text-sm font-bold text-secondary">${cartTotal.toFixed(2)}</span>
                        </div>
                        <button 
                          onClick={handleCheckout}
                          className="w-full py-2 bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-1"
                        >
                          Proceed to Checkout
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button 
                onClick={() => { setShowProfileMenu(!showProfileMenu); setShowNotifications(false); setShowCart(false); }}
                className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <img src={user.avatar} className="h-7 w-7 rounded-full object-cover border border-primary/20" alt="avatar" />
                <span className="text-xs font-semibold max-w-[80px] truncate">{user.name}</span>
              </button>

              <AnimatePresence>
                {showProfileMenu && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-48 rounded-2xl glass-panel shadow-xl py-1 z-50 bg-white dark:bg-slate-900"
                  >
                    <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-800">
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest">Medical ID</p>
                      <p className="text-xs font-bold text-primary">{user.medicalId}</p>
                    </div>
                    <Link to="/dashboard" onClick={() => setShowProfileMenu(false)} className="flex items-center gap-2 px-4 py-2.5 text-xs hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-colors">
                      <User className="h-4 w-4" /> Patient Dashboard
                    </Link>
                    <Link to="/health-records" onClick={() => setShowProfileMenu(false)} className="flex items-center gap-2 px-4 py-2.5 text-xs hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-colors">
                      <Heart className="h-4 w-4" /> Health Records (EHR)
                    </Link>
                    <Link to="/login" onClick={() => setShowProfileMenu(false)} className="flex items-center gap-2 px-4 py-2.5 text-xs text-emergency hover:bg-emergency/5 dark:hover:bg-emergency/10 transition-colors border-t border-gray-100 dark:border-gray-800">
                      <LogOut className="h-4 w-4" /> Sign Out
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Mobile hamburger menu */}
          <div className="flex lg:hidden items-center gap-2">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-xl text-gray-500 dark:text-gray-400"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden border-t border-gray-100 dark:border-gray-800 overflow-hidden bg-white dark:bg-dark-base px-4 py-4 space-y-3 flex flex-col"
          >
            <Link to="/find-doctors" onClick={() => setIsOpen(false)} className="px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Find Doctors</Link>
            <Link to="/medicine-delivery" onClick={() => setIsOpen(false)} className="px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Medicines (10m Delivery)</Link>
            <Link to="/ambulance-booking" onClick={() => setIsOpen(false)} className="px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Ambulance SOS</Link>
            <Link to="/elder-care" onClick={() => setIsOpen(false)} className="px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Elder Care Services</Link>
            <Link to="/lab-tests" onClick={() => setIsOpen(false)} className="px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Diagnostics & Labs</Link>
            <Link to="/health-records" onClick={() => setIsOpen(false)} className="px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Digital Health Records</Link>
            <Link to="/insurance" onClick={() => setIsOpen(false)} className="px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Insurance</Link>
            <Link to="/ai-assistant" onClick={() => setIsOpen(false)} className="px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 text-secondary transition-colors">AI Health Assistant</Link>
            <div className="border-t border-gray-100 dark:border-gray-800 pt-3 flex items-center justify-between">
              <Link to="/dashboard" onClick={() => setIsOpen(false)} className="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800">
                <img src={user.avatar} className="h-8 w-8 rounded-full object-cover" alt="avatar" />
                <div>
                  <h4 className="text-xs font-bold">{user.name}</h4>
                  <span className="text-[10px] text-gray-500">{user.medicalId}</span>
                </div>
              </Link>
              <Link to="/login" onClick={() => setIsOpen(false)} className="p-2 rounded-xl text-emergency bg-emergency/5">
                <LogOut className="h-5 w-5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
