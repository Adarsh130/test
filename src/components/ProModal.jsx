import React from 'react';
import { createPortal } from 'react-dom';

const ProModal = ({ open, onClose }) => {
  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="relative bg-dark-800 rounded-2xl p-6 w-[95%] max-w-[720px] border border-dark-600 shadow-2xl">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-2xl font-semibold">Upgrade to NeuroFi Pro</h3>
            <p className="text-dark-300 mt-1">Unlock advanced AI insights, real-time signals, and team features.</p>
          </div>
          <button className="text-dark-300 hover:text-white" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="bg-dark-700/60 border border-dark-600 rounded-xl p-4">
            <div className="text-sm font-semibold">Signals</div>
            <ul className="text-dark-300 text-sm mt-2 list-disc list-inside space-y-1">
              <li>Real-time alerts</li>
              <li>Quality scores</li>
              <li>Custom thresholds</li>
            </ul>
          </div>
          <div className="bg-dark-700/60 border border-dark-600 rounded-xl p-4">
            <div className="text-sm font-semibold">Analytics</div>
            <ul className="text-dark-300 text-sm mt-2 list-disc list-inside space-y-1">
              <li>Deeper portfolio metrics</li>
              <li>Attribution and risk</li>
              <li>Exportable reports</li>
            </ul>
          </div>
          <div className="bg-dark-700/60 border border-dark-600 rounded-xl p-4">
            <div className="text-sm font-semibold">Team</div>
            <ul className="text-dark-300 text-sm mt-2 list-disc list-inside space-y-1">
              <li>Shared watchlists</li>
              <li>Role-based access</li>
              <li>API access</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col md:flex-row gap-3 md:gap-4 md:items-center md:justify-between">
          <div className="text-dark-400 text-sm">Monthly and annual plans available. Cancel anytime.</div>
          <div className="flex gap-3">
            <button className="btn-secondary" onClick={onClose}>Maybe later</button>
            <a href="#" className="btn-primary">Upgrade now</a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ProModal;


