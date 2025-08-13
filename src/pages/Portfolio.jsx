import React from 'react';
import { PieChart } from 'lucide-react';

const Portfolio = () => {
  return (
    <div>
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
          <PieChart className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Portfolio</h1>
          <p className="text-sm text-dark-400">Overview of holdings and performance</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">Allocation (placeholder)</div>
        <div className="card">PnL (placeholder)</div>
        <div className="card">Recent Trades (placeholder)</div>
      </div>
    </div>
  );
};

export default Portfolio;
