import React from 'react';
import { motion } from 'framer-motion';
import { Brain, TrendingUp, TrendingDown } from 'lucide-react';
import { aiRecommendations } from '../data/mockData';

const Recommendations = () => {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">AI Recommendations</h1>
            <p className="text-sm text-dark-400">Buy/Sell/Hold signals with confidence</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {aiRecommendations.map((rec, idx) => (
          <motion.div
            key={rec.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                  <span className="text-xs font-bold text-white">{rec.symbol}</span>
                </div>
                <div className="text-sm text-dark-400">Confidence</div>
              </div>
              <div className="text-lg font-bold text-white">{rec.confidence}%</div>
            </div>
            <div className="flex items-center space-x-2 mb-2">
              {rec.action === 'BUY' ? (
                <TrendingUp className="w-5 h-5 text-green-400" />
              ) : (
                <TrendingDown className="w-5 h-5 text-red-400" />
              )}
              <span className={`font-semibold ${rec.action === 'BUY' ? 'text-green-400' : rec.action === 'SELL' ? 'text-red-400' : 'text-yellow-400'}`}>{rec.action}</span>
            </div>
            <p className="text-sm text-dark-300 mb-3 line-clamp-3">{rec.reasoning}</p>
            <div className="grid grid-cols-3 gap-3 text-sm">
              <div className="bg-dark-700/50 rounded-lg p-3">
                <div className="text-dark-400">Entry</div>
                <div className="text-white font-semibold">${rec.price.toLocaleString()}</div>
              </div>
              <div className="bg-dark-700/50 rounded-lg p-3">
                <div className="text-dark-400">Target</div>
                <div className="text-green-400 font-semibold">${rec.targetPrice.toLocaleString()}</div>
              </div>
              <div className="bg-dark-700/50 rounded-lg p-3">
                <div className="text-dark-400">Stop</div>
                <div className="text-red-400 font-semibold">${rec.stopLoss.toLocaleString()}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Recommendations;
