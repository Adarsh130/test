import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  Star, 
  MoreVertical,
  Eye,
  Trash2,
  Edit
} from 'lucide-react';

const WatchlistTable = ({ watchlistData }) => {
  const [selectedItem, setSelectedItem] = useState(null);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(price);
  };

  const formatChange = (change) => {
    const isPositive = change >= 0;
    return (
      <span className={`flex items-center space-x-1 text-sm font-medium ${
        isPositive ? 'text-green-400' : 'text-red-400'
      }`}>
        {isPositive ? (
          <TrendingUp className="w-3 h-3" />
        ) : (
          <TrendingDown className="w-3 h-3" />
        )}
        <span>{Math.abs(change).toFixed(2)}%</span>
      </span>
    );
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Watchlist</h2>
          <p className="text-dark-400 text-sm">Track your favorite cryptocurrencies</p>
        </div>
        <button className="btn-primary flex items-center space-x-2">
          <Star className="w-4 h-4" />
          <span>Add to Watchlist</span>
        </button>
      </div>

      <div className="overflow-x-auto -mx-4 sm:mx-0">
        <table className="w-full min-w-[640px] sm:min-w-0">
          <thead>
            <tr className="border-b border-dark-600">
              <th className="text-left py-3 px-4 text-dark-400 font-medium">Asset</th>
              <th className="text-right py-3 px-4 text-dark-400 font-medium">Price</th>
              <th className="text-right py-3 px-4 text-dark-400 font-medium">24h Change</th>
              <th className="text-right py-3 px-4 text-dark-400 font-medium">Target Price</th>
              <th className="text-right py-3 px-4 text-dark-400 font-medium">Notes</th>
              <th className="text-center py-3 px-4 text-dark-400 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {watchlistData.map((item, index) => (
              <motion.tr
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="border-b border-dark-700/50 hover:bg-dark-700/30 transition-colors"
              >
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-white">{item.symbol}</span>
                    </div>
                    <div>
                      <div className="font-medium text-white">{item.name}</div>
                      <div className="text-sm text-dark-400">{item.symbol}</div>
                    </div>
                  </div>
                </td>
                
                <td className="py-4 px-4 text-right">
                  <div className="font-medium text-white">{formatPrice(item.price)}</div>
                </td>
                
                <td className="py-4 px-4 text-right">
                  {formatChange(item.change24h)}
                </td>
                
                <td className="py-4 px-4 text-right">
                  <div className="font-medium text-white">{formatPrice(item.targetPrice)}</div>
                  <div className="text-xs text-dark-400">
                    {((item.targetPrice - item.price) / item.price * 100).toFixed(2)}% to target
                  </div>
                </td>
                
                <td className="py-4 px-4 text-right">
                  <div className="text-sm text-dark-300 max-w-xs truncate" title={item.notes}>
                    {item.notes}
                  </div>
                </td>
                
                <td className="py-4 px-4 text-center">
                  <div className="relative">
                    <button
                      onClick={() => setSelectedItem(selectedItem === item.id ? null : item.id)}
                      className="p-2 rounded-lg hover:bg-dark-600 transition-colors"
                    >
                      <MoreVertical className="w-4 h-4 text-dark-400" />
                    </button>
                    
                    {selectedItem === item.id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute right-0 mt-2 w-32 bg-dark-800 border border-dark-600 rounded-lg shadow-xl z-10"
                      >
                        <div className="p-1">
                          <button className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-dark-300 hover:text-white hover:bg-dark-700 rounded-lg transition-colors">
                            <Eye className="w-4 h-4" />
                            <span>View</span>
                          </button>
                          <button className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-dark-300 hover:text-white hover:bg-dark-700 rounded-lg transition-colors">
                            <Edit className="w-4 h-4" />
                            <span>Edit</span>
                          </button>
                          <button className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-dark-700 rounded-lg transition-colors">
                            <Trash2 className="w-4 h-4" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {watchlistData.length === 0 && (
        <div className="text-center py-12">
          <Star className="w-12 h-12 text-dark-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-white mb-2">No items in watchlist</h3>
          <p className="text-dark-400 mb-4">Add cryptocurrencies to your watchlist to track them</p>
          <button className="btn-primary">Add First Item</button>
        </div>
      )}
    </div>
  );
};

export default WatchlistTable;
