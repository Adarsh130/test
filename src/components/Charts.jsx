import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { TrendingUp, TrendingDown, BarChart3, Activity } from 'lucide-react';

const Charts = ({ chartData }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('1D');
  const availableIds = Object.keys(chartData || {});
  const defaultId = availableIds.includes('btc') ? 'btc' : availableIds[0] || 'btc';
  const [selectedChart, setSelectedChart] = useState(defaultId);

  const timeframes = ['1H', '1D', '1W', '1M', '3M', '1Y'];
  
  const labelMap = { btc: 'Bitcoin (BTC)', eth: 'Ethereum (ETH)', sol: 'Solana (SOL)', bnb: 'BNB (BNB)', ada: 'Cardano (ADA)', doge: 'Dogecoin (DOGE)' };
  const chartOptions = availableIds.map((id) => ({ id, name: labelMap[id] || id.toUpperCase(), data: chartData[id] }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-dark-800 border border-dark-600 rounded-lg p-3 shadow-xl">
          <p className="text-white font-medium">{label}</p>
          <p className="text-primary-400">
            Price: ${payload[0].value?.toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  const formatXAxis = (tickItem) => {
    const date = new Date(tickItem);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const selectedData = chartOptions.find(option => option.id === selectedChart)?.data || [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Price Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="card"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white mb-1">Price Chart</h2>
            <p className="text-dark-400 text-sm">Real-time price movements</p>
          </div>
          
          {/* Chart Selector */}
          <div className="flex flex-wrap gap-2">
            {chartOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setSelectedChart(option.id)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                  selectedChart === option.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-dark-700 text-dark-300 hover:text-white'
                }`}
              >
                {option.name.split(' ')[1]}
              </button>
            ))}
          </div>
        </div>

        {/* Timeframe Selector */}
        <div className="flex flex-wrap gap-2 mb-6">
          {timeframes.map((timeframe) => (
            <button
              key={timeframe}
              onClick={() => setSelectedTimeframe(timeframe)}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                selectedTimeframe === timeframe
                  ? 'bg-primary-600 text-white'
                  : 'bg-dark-700 text-dark-300 hover:text-white'
              }`}
            >
              {timeframe}
            </button>
          ))}
        </div>

        {/* Chart */}
        <div className="h-64 sm:h-72 lg:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={selectedData}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis 
                dataKey="date" 
                tickFormatter={formatXAxis}
                stroke="#64748b"
                fontSize={12}
              />
              <YAxis 
                stroke="#64748b"
                fontSize={12}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="price"
                stroke="#0ea5e9"
                strokeWidth={2}
                fill="url(#colorPrice)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Market Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="card"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white mb-1">Market Statistics</h2>
            <p className="text-dark-400 text-sm">Key market indicators</p>
          </div>
          <BarChart3 className="w-6 h-6 text-primary-400" />
        </div>

        <div className="space-y-4">
          {/* RSI */}
          <div className="bg-dark-700/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-white">RSI (14)</span>
              <span className="text-lg font-bold text-green-400">65.4</span>
            </div>
            <div className="w-full bg-dark-600 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '65.4%' }}></div>
            </div>
            <div className="flex justify-between text-xs text-dark-400 mt-1">
              <span>Oversold</span>
              <span>Overbought</span>
            </div>
          </div>

          {/* MACD */}
          <div className="bg-dark-700/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-white">MACD</span>
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold text-green-400">+245.67</span>
                <TrendingUp className="w-4 h-4 text-green-400" />
              </div>
            </div>
            <div className="text-xs text-dark-400">
              Signal: 234.12 | Histogram: +11.55
            </div>
          </div>

          {/* Volume */}
          <div className="bg-dark-700/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-white">Volume (24h)</span>
              <Activity className="w-4 h-4 text-primary-400" />
            </div>
            <div className="text-lg font-bold text-white">$28.5B</div>
            <div className="text-xs text-green-400">+12.3% from yesterday</div>
          </div>

          {/* Support/Resistance */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-dark-700/50 rounded-lg p-4">
              <div className="text-sm font-medium text-white mb-1">Support</div>
              <div className="text-lg font-bold text-green-400">$42,150</div>
              <div className="text-xs text-dark-400">Strong support level</div>
            </div>
            <div className="bg-dark-700/50 rounded-lg p-4">
              <div className="text-sm font-medium text-white mb-1">Resistance</div>
              <div className="text-lg font-bold text-red-400">$44,200</div>
              <div className="text-xs text-dark-400">Key resistance level</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Charts;
