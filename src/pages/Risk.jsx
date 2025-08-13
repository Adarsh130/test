import React, { useState } from 'react';
import { Shield } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const Risk = () => {
	const [accountSize, setAccountSize] = useState('');
	const [riskPercent, setRiskPercent] = useState('');
	const [stopPercent, setStopPercent] = useState('');
	const [positionSize, setPositionSize] = useState(null);

	const [posSizeForLev, setPosSizeForLev] = useState('');
	const [margin, setMargin] = useState('');
	const [leverage, setLeverage] = useState(null);

	const [entry, setEntry] = useState('');
	const [stop, setStop] = useState('');
	const [target, setTarget] = useState('');
	const [rr, setRr] = useState(null);

	const calculatePositionSize = () => {
		const acc = parseFloat(accountSize);
		const rp = parseFloat(riskPercent) / 100;
		const sp = parseFloat(stopPercent) / 100;
		if (acc > 0 && rp > 0 && sp > 0) {
			const riskAmount = acc * rp;
			const size = riskAmount / sp;
			setPositionSize(size);
		}
	};

	const calculateLeverage = () => {
		const size = parseFloat(posSizeForLev);
		const m = parseFloat(margin);
		if (size > 0 && m > 0) {
			setLeverage(size / m);
		}
	};

	const calculateRR = () => {
		const e = parseFloat(entry);
		const s = parseFloat(stop);
		const t = parseFloat(target);
		if (e > 0 && s > 0 && t > 0) {
			const risk = Math.abs(e - s);
			const reward = Math.abs(t - e);
			setRr(reward / risk);
		}
	};

	return (
		<div>
			<div className="flex items-center space-x-3 mb-6">
				<div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
					<Shield className="w-5 h-5 text-white" />
				</div>
				<div>
					<h1 className="text-2xl font-bold text-white">Risk Management</h1>
					<p className="text-sm text-dark-400">Calculate and manage your trading risk</p>
				</div>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
				<Card>
					<h2 className="text-lg font-semibold text-white mb-4">Position Sizing</h2>
					<div className="space-y-3">
						<input className="input-field w-full" placeholder="Account Size ($)" value={accountSize} onChange={e => setAccountSize(e.target.value)} />
						<input className="input-field w-full" placeholder="Risk per Trade (%)" value={riskPercent} onChange={e => setRiskPercent(e.target.value)} />
						<input className="input-field w-full" placeholder="Stop-loss Distance (%)" value={stopPercent} onChange={e => setStopPercent(e.target.value)} />
						<Button onClick={calculatePositionSize} className="w-full">Calculate Size</Button>
						{positionSize !== null && (
							<div className="bg-dark-700/50 rounded-lg p-3 text-sm"><span className="text-dark-400">Position Size:</span> <span className="text-white font-semibold">${positionSize.toFixed(2)}</span></div>
						)}
					</div>
				</Card>

				<Card>
					<h2 className="text-lg font-semibold text-white mb-4">Leverage Calculator</h2>
					<div className="space-y-3">
						<input className="input-field w-full" placeholder="Position Size ($)" value={posSizeForLev} onChange={e => setPosSizeForLev(e.target.value)} />
						<input className="input-field w-full" placeholder="Available Margin ($)" value={margin} onChange={e => setMargin(e.target.value)} />
						<Button variant="secondary" onClick={calculateLeverage} className="w-full">Compute Leverage</Button>
						{leverage !== null && (
							<div className="bg-dark-700/50 rounded-lg p-3 text-sm"><span className="text-dark-400">Leverage:</span> <span className="text-white font-semibold">{leverage.toFixed(2)}x</span></div>
						)}
					</div>
				</Card>

				<Card>
					<h2 className="text-lg font-semibold text-white mb-4">Risk/Reward</h2>
					<div className="space-y-3">
						<input className="input-field w-full" placeholder="Entry Price" value={entry} onChange={e => setEntry(e.target.value)} />
						<input className="input-field w-full" placeholder="Stop-loss" value={stop} onChange={e => setStop(e.target.value)} />
						<input className="input-field w-full" placeholder="Target" value={target} onChange={e => setTarget(e.target.value)} />
						<Button variant="secondary" onClick={calculateRR} className="w-full">Compute R:R</Button>
						{rr !== null && (
							<div className="bg-dark-700/50 rounded-lg p-3 text-sm"><span className="text-dark-400">R:R:</span> <span className="text-white font-semibold">{rr.toFixed(2)}</span></div>
						)}
					</div>
				</Card>
			</div>
		</div>
	);
};

export default Risk;
