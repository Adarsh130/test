import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Bell, 
  User, 
  Settings, 
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { UserButton, useUser, SignedIn, SignedOut } from '@clerk/clerk-react';

const Header = ({ toggleSidebar, isSidebarOpen }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { user } = useUser();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'BTC price alert: $43,250 reached', time: '2 min ago', type: 'price', read: false },
    { id: 2, message: 'New AI recommendation available', time: '5 min ago', type: 'ai', read: false },
    { id: 3, message: 'Portfolio value increased by 2.5%', time: '10 min ago', type: 'portfolio', read: true }
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const toggleNotifications = () => setIsNotifOpen((prev) => !prev);
  const markAllAsRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  const clearAll = () => setNotifications([]);

  return (
    <header className="bg-dark-800/50 backdrop-blur-xl border-b border-dark-600 sticky top-0 z-40">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-lg bg-dark-700 hover:bg-dark-600 transition-colors lg:hidden"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          
          {/* Search Bar */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-dark-400" />
            <input
              type="text"
              placeholder="Search cryptocurrencies, strategies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent w-80"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <div className="relative">
            <button
              className="p-2 rounded-lg bg-dark-700 hover:bg-dark-600 transition-colors relative"
              onClick={toggleNotifications}
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 bg-red-500 text-[10px] leading-4 rounded-full text-white text-center">
                  {unreadCount}
                </span>
              )}
            </button>
            {isNotifOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-dark-800 rounded-xl p-3 shadow-xl border border-dark-600">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-semibold">Notifications</div>
                  <div className="flex items-center gap-2 text-xs text-dark-300">
                    <button className="hover:text-white" onClick={markAllAsRead}>Mark all read</button>
                    <span className="opacity-30">·</span>
                    <button className="hover:text-white" onClick={clearAll}>Clear</button>
                  </div>
                </div>
                <div className="max-h-72 overflow-auto space-y-2">
                  {notifications.length === 0 ? (
                    <div className="text-center text-dark-400 text-sm py-6">No notifications</div>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-3 rounded-lg border border-dark-700 ${n.read ? 'bg-dark-800/40' : 'bg-dark-800/80'}`}
                      >
                        <div className="text-sm">{n.message}</div>
                        <div className="text-[11px] text-dark-400 mt-1">{n.time}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Profile / Clerk */}
          <SignedIn>
            <UserButton afterSignOutUrl="/" userProfileMode="navigation" />
          </SignedIn>
          <SignedOut>
            <button className="btn-secondary" onClick={() => (window.location.href = '/login')}>Login</button>
          </SignedOut>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="px-6 pb-4 md:hidden">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-dark-400" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
