import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, BarChart3, PlayCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { simpleSmaCrossover, generateSyntheticPrices } from '../utils/backtest';
import { chartData } from '../data/mockData';

const Backtesting = () => {
	const [dataset, setDataset] = useState('BTC');
	const [fast, setFast] = useState('5');
	const [slow, setSlow] = useState('10');
	const [capital, setCapital] = useState('10000');
	const [fee, setFee] = useState('0.1');
	const [result, setResult] = useState(null);

	const sourcePrices = useMemo(() => {
		if (dataset === 'BTC') return chartData.btc;
		if (dataset === 'ETH') return chartData.eth;
		return generateSyntheticPrices();
	}, [dataset]);

	const runBacktest = () => {
		const res = simpleSmaCrossover(
			sourcePrices,
			parseInt(fast, 10),
			parseInt(slow, 10),
			parseFloat(capital),
			parseFloat(fee) / 100
		);
		setResult(res);
	};

	const CustomTooltip = ({ active, payload, label }) => {
		if (active && payload && payload.length) {
			return (
				<div className="bg-dark-800 border border-dark-600 rounded-lg p-3 shadow-xl">
					<p className="text-white font-medium">{label}</p>
					<p className="text-primary-400">Equity: ${payload[0].value?.toLocaleString()}</p>
				</div>
			);
		}
		return null;
	};

	return (
		<div>
			<div className="flex items-center justify-between mb-6">
				<div className="flex items-center space-x-3">
					<div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
						<BarChart3 className="w-5 h-5 text-white" />
					</div>
					<div>
						<h1 className="text-2xl font-bold text-white">Backtesting</h1>
						<p className="text-sm text-dark-400">Simulate strategies with historical data</p>
					</div>
				</div>
				<Button onClick={runBacktest} className="flex items-center space-x-2">
					<PlayCircle className="w-4 h-4" />
					<span>Run Simulation</span>
				</Button>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				<div className="lg:col-span-1 space-y-6">
					<Card>
						<h2 className="text-lg font-semibold text-white mb-4">Dataset & Strategy</h2>
						<div className="space-y-3">
							<select className="input-field w-full" value={dataset} onChange={e => setDataset(e.target.value)}>
								<option value="BTC">BTC-USD (mock)</option>
								<option value="ETH">ETH-USD (mock)</option>
								<option value="SYN">Synthetic</option>
							</select>
							<div className="grid grid-cols-2 gap-3">
								<input className="input-field" placeholder="Fast MA" value={fast} onChange={e => setFast(e.target.value)} />
								<input className="input-field" placeholder="Slow MA" value={slow} onChange={e => setSlow(e.target.value)} />
							</div>
							<div className="grid grid-cols-2 gap-3">
								<input className="input-field" placeholder="Initial Capital ($)" value={capital} onChange={e => setCapital(e.target.value)} />
								<input className="input-field" placeholder="Fee (%)" value={fee} onChange={e => setFee(e.target.value)} />
							</div>
						</div>
					</Card>
					<Card>
						<h2 className="text-lg font-semibold text-white mb-4">Upload CSV</h2>
						<input type="file" accept=".csv" className="block text-sm text-dark-300" onChange={(e) => {
							const file = e.target.files?.[0];
							if (!file) return;
							const reader = new FileReader();
							reader.onload = () => {
								try {
									const text = reader.result;
									const lines = String(text).trim().split(/\r?\n/);
									const parsed = lines.slice(1).map(l => {
										const [date, price] = l.split(',');
										return { date, price: Number(price) };
									});
									// Temporary: replace in-memory dataset
									setDataset('SYN');
									// Overwrite generator to return uploaded data
									// For simplicity, we won't store it globally; just run immediately
									const res = simpleSmaCrossover(parsed, parseInt(fast,10), parseInt(slow,10), parseFloat(capital), parseFloat(fee)/100);
									setResult(res);
								} catch (e) { console.error(e); }
							};
							reader.readAsText(file);
						}} />
					</Card>
				</div>

				<div className="lg:col-span-2 space-y-6">
					<Card className="h-72">
						<h2 className="text-lg font-semibold text-white mb-4">Equity Curve</h2>
						<div className="h-56">
							<ResponsiveContainer width="100%" height="100%">
								<AreaChart data={result?.equity || []}>
									<defs>
										<linearGradient id="colorEq" x1="0" y1="0" x2="0" y2="1">
											<stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
											<stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
										</linearGradient>
									</defs>
									<CartesianGrid strokeDasharray="3 3" stroke="#334155" />
									<XAxis dataKey="date" stroke="#64748b" fontSize={12} />
									<YAxis stroke="#64748b" fontSize={12} tickFormatter={(v)=>`$${(v/1000).toFixed(0)}k`} />
									<Tooltip content={<CustomTooltip />} />
									<Area type="monotone" dataKey="value" stroke="#0ea5e9" strokeWidth={2} fill="url(#colorEq)" />
								</AreaChart>
							</ResponsiveContainer>
						</div>
					</Card>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
						<Card>
							<div className="text-sm text-dark-400">Total Return</div>
							<div className="text-2xl font-bold text-white">{result ? `${(result.summary.totalReturn*100).toFixed(2)}%` : '-'}</div>
						</Card>
						<Card>
							<div className="text-sm text-dark-400">Max Drawdown</div>
							<div className="text-2xl font-bold text-white">{result ? `${(result.summary.maxDrawdown*100).toFixed(2)}%` : '-'}</div>
						</Card>
						<Card>
							<div className="text-sm text-dark-400">Win Rate</div>
							<div className="text-2xl font-bold text-white">{result ? `${(result.summary.winRate*100).toFixed(2)}%` : '-'}</div>
						</Card>
					</div>
					<Card className="h-56">Trade Log (placeholder)</Card>
				</div>
			</div>
		</div>
	);
};

export default Backtesting;
