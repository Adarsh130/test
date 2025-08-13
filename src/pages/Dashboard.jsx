import React, { useMemo } from 'react';
import MarketOverviewCards from '../components/MarketOverviewCards';
import WatchlistTable from '../components/WatchlistTable';
import Charts from '../components/Charts';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { useCryptoData } from '../context/CryptoDataContext';

const Dashboard = () => {
  const { tickers, charts, isLoading, symbols } = useCryptoData?.() ?? { tickers:{}, charts:{}, isLoading:true, symbols:[] };

  const marketOverview = useMemo(() => {
    const btc = tickers['BTCUSDT'];
    const eth = tickers['ETHUSDT'];
    const totalVolume24h = ((btc?.quoteVolume || 0) + (eth?.quoteVolume || 0)) / 1e9; // in B
    return {
      totalMarketCap: 0,
      totalVolume24h: totalVolume24h.toFixed(1),
      btcDominance: 0,
      fearGreedIndex: 60,
    };
  }, [tickers]);

  const chartData = useMemo(() => {
    // Build a mapping like { btc: [...], eth: [...], sol: [...], bnb: [...] }
    const map = {};
    const toKey = (s) => s.replace('USDT','').toLowerCase();
    Object.keys(charts).forEach((sym) => { map[toKey(sym)] = charts[sym]; });
    return map;
  }, [charts]);

  const watchlistData = useMemo(() => {
    const nameMap = { BTCUSDT:'Bitcoin', ETHUSDT:'Ethereum', SOLUSDT:'Solana', BNBUSDT:'BNB', ADAUSDT:'Cardano', DOGEUSDT:'Dogecoin' };
    return Object.keys(nameMap).map((s) => ({
      id: s,
      name: nameMap[s],
      symbol: s.replace('USDT',''),
      price: Number(tickers[s]?.lastPrice || 0),
      change24h: Number(tickers[s]?.priceChangePercent || 0),
      targetPrice: Number(tickers[s]?.lastPrice || 0) * 1.05,
      notes: 'Live from Binance ticker',
    }));
  }, [tickers]);

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  return (
    <>
      <MarketOverviewCards marketData={marketOverview} />
      <Charts chartData={chartData} />
      <WatchlistTable watchlistData={watchlistData} />
    </>
  );
};

export default Dashboard;
