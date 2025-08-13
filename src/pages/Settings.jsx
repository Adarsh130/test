import React from 'react';
import { Settings } from 'lucide-react';

const SettingsPage = () => {
  return (
    <div>
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
          <Settings className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="text-sm text-dark-400">Manage app preferences</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-white mb-4">Appearance</h2>
          <div className="space-y-3">
            <button className="btn-secondary w-full">Toggle Dark Mode</button>
            <select className="input-field w-full">
              <option>Inter</option>
              <option>System UI</option>
            </select>
          </div>
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold text-white mb-4">Notifications</h2>
          <div className="space-y-3">
            <label className="flex items-center space-x-3">
              <input type="checkbox" className="accent-primary-600" />
              <span>Price Alerts</span>
            </label>
            <label className="flex items-center space-x-3">
              <input type="checkbox" className="accent-primary-600" />
              <span>AI Signals</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
