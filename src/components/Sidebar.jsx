import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Home, 
  Brain, 
  BarChart3, 
  Shield, 
  Users, 
  PieChart, 
  Settings,
  TrendingUp
} from 'lucide-react';
import { Link } from 'react-router-dom';
import ProModal from './ProModal';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const navigationItems = [
    { id: 1, name: 'Dashboard', icon: Home, path: '/dashboard' },
    { id: 2, name: 'AI Recommendations', icon: Brain, path: '/recommendations' },
    { id: 3, name: 'Backtesting', icon: BarChart3, path: '/backtesting' },
    { id: 4, name: 'Risk Management', icon: Shield, path: '/risk' },
    { id: 5, name: 'Community', icon: Users, path: '/community' },
    { id: 6, name: 'Portfolio', icon: PieChart, path: '/portfolio' },
    { id: 7, name: 'Settings', icon: Settings, path: '/settings' }
  ];

  const [isProOpen, setIsProOpen] = useState(false);
  const [isLargeScreen, setIsLargeScreen] = useState(typeof window !== 'undefined' ? window.innerWidth >= 1024 : false);

  useEffect(() => {
    const onResize = () => setIsLargeScreen(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <motion.div
      initial={{ x: -300 }}
      animate={{ x: isLargeScreen ? 0 : (isOpen ? 0 : -300) }}
      transition={{ duration: 0.25 }}
      className="fixed left-0 top-0 h-full w-64 bg-dark-800 lg:bg-dark-800/80 lg:backdrop-blur-xl border-r border-dark-600 z-50"
      role={isLargeScreen ? undefined : 'dialog'}
      aria-modal={isLargeScreen ? undefined : true}
    >
      {/* Logo Section */}
      <div className="p-6 border-b border-dark-600">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">NeuroFi</h1>
            <p className="text-xs text-dark-400">AI Trading Platform</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4">
        <ul className="space-y-2">
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <motion.li
                key={item.id}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={item.path}
                  className="flex items-center space-x-3 px-4 py-3 rounded-lg text-dark-300 hover:text-white hover:bg-dark-700/50 transition-all duration-200 group"
                  onClick={() => { if (!isLargeScreen) setIsOpen(false); }}
                >
                  <IconComponent className="w-5 h-5 group-hover:text-primary-400 transition-colors" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Section */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-dark-600">
        <div className="bg-gradient-to-r from-primary-600/20 to-primary-500/20 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-white mb-2">Pro Features</h3>
          <p className="text-xs text-dark-400 mb-3">
            Unlock advanced AI insights and real-time signals
          </p>
          <button
            className="w-full bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors"
            onClick={() => setIsProOpen(true)}
          >
            Upgrade to Pro
          </button>
        </div>
      </div>
      <ProModal open={isProOpen} onClose={() => setIsProOpen(false)} />
    </motion.div>
  );
};

export default Sidebar;
