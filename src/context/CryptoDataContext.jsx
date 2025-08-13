import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { buildCombinedStreamUrl, getKlines, getTicker24hr } from '../services/api/cryptoApi';

const CryptoDataContext = createContext(null);

export const CryptoDataProvider = ({ children }) => {
  const [symbols] = useState(['BTCUSDT', 'ETHUSDT', 'SOLUSDT', 'BNBUSDT', 'ADAUSDT', 'DOGEUSDT']);
  const [tickers, setTickers] = useState({}); // { BTCUSDT: { lastPrice, priceChangePercent, quoteVolume } }
  const [charts, setCharts] = useState({}); // { BTCUSDT: [{date, price}], ETHUSDT: [...] }
  const [isLoading, setIsLoading] = useState(true);
  const wsRef = useRef(null);

  // Initial load (REST)
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setIsLoading(true);
        const tickerPromise = getTicker24hr(symbols);
        const klinesPromises = symbols.map((s) => getKlines(s, '1d', 90).then((arr) => [s, arr]));
        const [tickerArr, ...klinesEntries] = await Promise.all([tickerPromise, ...klinesPromises]);
        if (!mounted) return;
        const nextTickers = {};
        tickerArr.forEach((t) => { nextTickers[t.symbol] = t; });
        setTickers(nextTickers);
        const nextCharts = {};
        klinesEntries.forEach(([sym, arr]) => { nextCharts[sym] = arr; });
        setCharts(nextCharts);
      } catch (e) {
        console.error('Crypto initial load failed', e);
      } finally {
        if (mounted) setIsLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [symbols]);

  // Live updates (WebSocket)
  useEffect(() => {
    const url = buildCombinedStreamUrl(symbols);
    const ws = new WebSocket(url);
    wsRef.current = ws;
    ws.onmessage = (evt) => {
      try {
        const msg = JSON.parse(evt.data);
        if (!msg || !msg.data) return;
        const d = msg.data; // ticker payload
        const symbol = (d.s || '').toUpperCase();
        if (!symbol) return;
        setTickers((prev) => ({
          ...prev,
          [symbol]: {
            symbol,
            lastPrice: Number(d.c),
            priceChangePercent: Number(d.P),
            quoteVolume: Number(d.q),
          },
        }));
      } catch (e) {
        console.error('WS parse error', e);
      }
    };
    ws.onerror = (e) => console.error('WS error', e);
    return () => { try { ws.close(); } catch (_) {} };
  }, [symbols]);

  const value = useMemo(() => ({ symbols, tickers, charts, isLoading }), [symbols, tickers, charts, isLoading]);
  return <CryptoDataContext.Provider value={value}>{children}</CryptoDataContext.Provider>;
};

export const useCryptoData = () => {
  const ctx = useContext(CryptoDataContext);
  if (!ctx) throw new Error('useCryptoData must be used within CryptoDataProvider');
  return ctx;
};


