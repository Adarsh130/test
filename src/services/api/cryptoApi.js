// Binance API client for public market data
// Note: Public endpoints generally support CORS. If you face rate limits, consider proxying in your backend later.

const BINANCE_REST_BASE = 'https://api.binance.com';

async function safeFetchJson(url, options = {}) {
  const response = await fetch(url, { ...options, headers: { 'Accept': 'application/json', ...(options.headers || {}) } });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`HTTP ${response.status}: ${text}`);
  }
  return response.json();
}

export async function getTicker24hr(symbols) {
  // symbols: array of symbol strings e.g., ['BTCUSDT','ETHUSDT']
  const param = encodeURIComponent(JSON.stringify(symbols));
  const url = `${BINANCE_REST_BASE}/api/v3/ticker/24hr?symbols=${param}`;
  const data = await safeFetchJson(url);
  // Normalize
  return data.map((d) => ({
    symbol: d.symbol,
    lastPrice: Number(d.lastPrice ?? d.lastPrice ?? d.lastPrice),
    priceChangePercent: Number(d.priceChangePercent),
    quoteVolume: Number(d.quoteVolume),
  }));
}

export async function getKlines(symbol, interval = '1d', limit = 60) {
  // Returns array of { date, price }
  const url = `${BINANCE_REST_BASE}/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`;
  const data = await safeFetchJson(url);
  return data.map((k) => ({
    date: new Date(k[0]).toISOString(),
    price: Number(k[4]), // close
  }));
}

export function buildCombinedStreamUrl(symbols) {
  // wss://stream.binance.com:9443/stream?streams=btcusdt@ticker/ethusdt@ticker
  const streams = symbols.map((s) => `${s.toLowerCase()}@ticker`).join('/');
  return `wss://stream.binance.com:9443/stream?streams=${streams}`;
}


