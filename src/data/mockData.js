// Mock data for NeuroFi application

export const cryptoData = [
  {
    id: 1,
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 43250.67,
    change24h: 2.45,
    change7d: -1.23,
    marketCap: 845.2,
    volume24h: 28.5,
    isPositive: true,
    image: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png'
  },
  {
    id: 2,
    symbol: 'ETH',
    name: 'Ethereum',
    price: 2650.34,
    change24h: -1.87,
    change7d: 3.21,
    marketCap: 318.7,
    volume24h: 15.2,
    isPositive: false,
    image: 'https://cryptologos.cc/logos/ethereum-eth-logo.png'
  },
  {
    id: 3,
    symbol: 'BNB',
    name: 'BNB',
    price: 312.45,
    change24h: 0.92,
    change7d: -2.15,
    marketCap: 48.3,
    volume24h: 2.1,
    isPositive: true,
    image: 'https://cryptologos.cc/logos/bnb-bnb-logo.png'
  },
  {
    id: 4,
    symbol: 'SOL',
    name: 'Solana',
    price: 98.76,
    change24h: 5.67,
    change7d: 12.34,
    marketCap: 42.1,
    volume24h: 8.9,
    isPositive: true,
    image: 'https://cryptologos.cc/logos/solana-sol-logo.png'
  },
  {
    id: 5,
    symbol: 'ADA',
    name: 'Cardano',
    price: 0.45,
    change24h: -0.23,
    change7d: -5.67,
    marketCap: 15.8,
    volume24h: 1.2,
    isPositive: false,
    image: 'https://cryptologos.cc/logos/cardano-ada-logo.png'
  }
];

export const watchlistData = [
  {
    id: 1,
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 43250.67,
    change24h: 2.45,
    targetPrice: 45000,
    notes: 'Strong support at 42k, bullish momentum',
    isPositive: true
  },
  {
    id: 2,
    symbol: 'ETH',
    name: 'Ethereum',
    price: 2650.34,
    change24h: -1.87,
    targetPrice: 2800,
    notes: 'Waiting for breakout above 2700',
    isPositive: false
  },
  {
    id: 3,
    symbol: 'SOL',
    name: 'Solana',
    price: 98.76,
    change24h: 5.67,
    targetPrice: 120,
    notes: 'Momentum building, consider buying',
    isPositive: true
  }
];

export const aiRecommendations = [
  {
    id: 1,
    symbol: 'BTC',
    action: 'BUY',
    confidence: 85,
    reasoning: 'Strong technical indicators showing bullish momentum. RSI at 65, MACD positive crossover.',
    price: 43250.67,
    targetPrice: 45000,
    stopLoss: 41000,
    riskReward: 2.5,
    timestamp: '2024-01-15T10:30:00Z'
  },
  {
    id: 2,
    symbol: 'ETH',
    action: 'HOLD',
    confidence: 72,
    reasoning: 'Consolidating in range. Wait for breakout confirmation above 2700 resistance.',
    price: 2650.34,
    targetPrice: 2800,
    stopLoss: 2500,
    riskReward: 1.8,
    timestamp: '2024-01-15T09:15:00Z'
  },
  {
    id: 3,
    symbol: 'SOL',
    action: 'BUY',
    confidence: 91,
    reasoning: 'Excellent momentum with high volume. Fibonacci retracement shows strong support.',
    price: 98.76,
    targetPrice: 120,
    stopLoss: 90,
    riskReward: 3.2,
    timestamp: '2024-01-15T08:45:00Z'
  }
];

export const marketOverview = {
  totalMarketCap: 1845.2,
  totalVolume24h: 156.8,
  btcDominance: 52.3,
  fearGreedIndex: 65,
  activeCoins: 2345,
  marketTrend: 'bullish'
};

export const chartData = {
  btc: [
    { date: '2024-01-10', price: 42000 },
    { date: '2024-01-11', price: 42500 },
    { date: '2024-01-12', price: 41800 },
    { date: '2024-01-13', price: 43000 },
    { date: '2024-01-14', price: 42800 },
    { date: '2024-01-15', price: 43250 }
  ],
  eth: [
    { date: '2024-01-10', price: 2600 },
    { date: '2024-01-11', price: 2650 },
    { date: '2024-01-12', price: 2620 },
    { date: '2024-01-13', price: 2680 },
    { date: '2024-01-14', price: 2670 },
    { date: '2024-01-15', price: 2650 }
  ]
};

export const navigationItems = [
  { id: 1, name: 'Dashboard', icon: 'Home', path: '/' },
  { id: 2, name: 'AI Recommendations', icon: 'Brain', path: '/recommendations' },
  { id: 3, name: 'Backtesting', icon: 'BarChart3', path: '/backtesting' },
  { id: 4, name: 'Risk Management', icon: 'Shield', path: '/risk' },
  { id: 5, name: 'Community', icon: 'Users', path: '/community' },
  { id: 6, name: 'Portfolio', icon: 'PieChart', path: '/portfolio' },
  { id: 7, name: 'Settings', icon: 'Settings', path: '/settings' }
];
