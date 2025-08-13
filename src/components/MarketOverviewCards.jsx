import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Activity,
  Bitcoin,
  BarChart3
} from 'lucide-react';

const MarketOverviewCards = ({ marketData }) => {
  const cards = [
    {
      id: 1,
      title: 'Total Market Cap',
      value: `$${marketData.totalMarketCap}B`,
      change: '+2.45%',
      isPositive: true,
      icon: DollarSign,
      color: 'from-green-500 to-green-600'
    },
    {
      id: 2,
      title: '24h Volume',
      value: `$${marketData.totalVolume24h}B`,
      change: '+1.23%',
      isPositive: true,
      icon: Activity,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 3,
      title: 'BTC Dominance',
      value: `${marketData.btcDominance}%`,
      change: '-0.5%',
      isPositive: false,
      icon: Bitcoin,
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 4,
      title: 'Fear & Greed',
      value: marketData.fearGreedIndex,
      change: '+5',
      isPositive: true,
      icon: BarChart3,
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const getFearGreedLabel = (index) => {
    if (index >= 80) return 'Extreme Greed';
    if (index >= 60) return 'Greed';
    if (index >= 40) return 'Neutral';
    if (index >= 20) return 'Fear';
    return 'Extreme Fear';
  };

  const getFearGreedColor = (index) => {
    if (index >= 80) return 'text-red-400';
    if (index >= 60) return 'text-yellow-400';
    if (index >= 40) return 'text-green-400';
    if (index >= 20) return 'text-orange-400';
    return 'text-red-400';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => {
        const IconComponent = card.icon;
        return (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="card group hover:scale-105 transition-transform duration-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 bg-gradient-to-br ${card.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <IconComponent className="w-6 h-6 text-white" />
              </div>
              <div className={`flex items-center space-x-1 text-sm font-medium ${
                card.isPositive ? 'text-green-400' : 'text-red-400'
              }`}>
                {card.isPositive ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span>{card.change}</span>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm text-dark-400 mb-1">{card.title}</h3>
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-bold text-white">
                  {card.id === 4 ? (
                    <span className={getFearGreedColor(card.value)}>{card.value}</span>
                  ) : (
                    card.value
                  )}
                </span>
                {card.id === 4 && (
                  <span className={`text-xs ${getFearGreedColor(card.value)}`}>
                    {getFearGreedLabel(card.value)}
                  </span>
                )}
              </div>
            </div>

            {/* Animated background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
          </motion.div>
        );
      })}
    </div>
  );
};

export default MarketOverviewCards;
