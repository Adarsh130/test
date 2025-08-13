export function simpleSmaCrossover(prices, fast = 5, slow = 10, initialCapital = 10000, fee = 0.001) {
	if (!prices || prices.length === 0) return { equity: [], summary: {} };
	const getSMA = (arr, len, idx) => {
		if (idx + 1 < len) return null;
		let sum = 0;
		for (let i = idx - len + 1; i <= idx; i++) sum += arr[i].price;
		return sum / len;
	};
	let cash = initialCapital;
	let position = 0; // number of units
	let equity = [];
	let maxEquity = initialCapital;
	let peak = initialCapital;
	let maxDrawdown = 0;
	let wins = 0, losses = 0, trades = 0;
	for (let i = 0; i < prices.length; i++) {
		const price = prices[i].price;
		const smaFast = getSMA(prices, fast, i);
		const smaSlow = getSMA(prices, slow, i);
		if (smaFast && smaSlow) {
			// buy signal
			if (smaFast > smaSlow && position === 0) {
				const units = (cash * (1 - fee)) / price;
				position = units;
				cash = 0;
				trades++;
			}
			// sell signal
			if (smaFast < smaSlow && position > 0) {
				cash = position * price * (1 - fee);
				const pnl = cash - maxEquity; // simplistic
				if (pnl >= 0) wins++; else losses++;
				position = 0;
			}
		}
		const curEquity = cash + position * price;
		equity.push({ date: prices[i].date, value: curEquity });
		if (curEquity > peak) peak = curEquity;
		const dd = (peak - curEquity) / peak;
		if (dd > maxDrawdown) maxDrawdown = dd;
		if (curEquity > maxEquity) maxEquity = curEquity;
	}
	const finalEquity = equity[equity.length - 1]?.value || initialCapital;
	const totalReturn = (finalEquity - initialCapital) / initialCapital;
	return {
		equity,
		summary: {
			finalEquity,
			totalReturn,
			maxDrawdown,
			trades,
			wins,
			losses,
			winRate: trades ? wins / trades : 0,
		},
	};
}

export function generateSyntheticPrices(n = 200, start = 100) {
	const data = [];
	let price = start;
	for (let i = 0; i < n; i++) {
		const change = (Math.random() - 0.5) * 2; // -1% to +1%
		price = price * (1 + change / 100);
		data.push({ date: `2024-01-${String(i + 1).padStart(2, '0')}`, price: Number(price.toFixed(2)) });
	}
	return data;
}
