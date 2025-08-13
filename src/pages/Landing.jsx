import React, { useEffect, useState } from 'react';
import { SignIn, SignUp } from '@clerk/clerk-react';

const Landing = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [activeTab, setActiveTab] = useState('signin');
  const [hasShownOnce, setHasShownOnce] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (!hasShownOnce && window.scrollY > 200) {
        setShowAuthModal(true);
        setHasShownOnce(true);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [hasShownOnce]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900 text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 pt-24 pb-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                NeuroFi — Intelligent investing, simplified
              </h1>
              <p className="mt-6 text-dark-300 text-lg">
                Real-time market insights, AI-powered recommendations, and risk management — all in one platform.
              </p>
              <div className="mt-8 flex gap-4">
                <a href="#features" className="btn-secondary">Explore features</a>
                <button className="btn-primary" onClick={() => { setActiveTab('signup'); setShowAuthModal(true); }}>
                  Get started
                </button>
              </div>
              <div className="mt-6 flex items-center gap-6 text-sm text-dark-400">
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-primary-500"></span> Trusted by investors</div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-primary-500"></span> Secure and private</div>
              </div>
            </div>
            <div className="glass rounded-2xl p-6 shadow-xl">
              <img
                src="/hero-visual.png"
                alt="NeuroFi Overview"
                className="w-full h-auto rounded-lg opacity-90"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass rounded-xl p-4 text-center">
            <div className="text-3xl font-bold">50+ </div>
            <div className="text-dark-300 text-sm mt-1">Assets covered</div>
          </div>
          <div className="glass rounded-xl p-4 text-center">
            <div className="text-3xl font-bold">24/7</div>
            <div className="text-dark-300 text-sm mt-1">Signal monitoring</div>
          </div>
          <div className="glass rounded-xl p-4 text-center">
            <div className="text-3xl font-bold">ms</div>
            <div className="text-dark-300 text-sm mt-1">Low-latency data</div>
          </div>
          <div className="glass rounded-xl p-4 text-center">
            <div className="text-3xl font-bold">99.9%</div>
            <div className="text-dark-300 text-sm mt-1">Uptime</div>
          </div>
        </div>
      </section>

      {/* Assets Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold text-center">Built for modern crypto markets</h2>
        <p className="text-dark-300 text-center mt-3 max-w-2xl mx-auto">
          From large caps to emerging ecosystems — consistent analytics across chains and market regimes.
        </p>
        <div className="mt-10 grid grid-cols-3 md:grid-cols-6 gap-6 items-center">
          <img src="/crypto/bitcoin.svg" alt="Bitcoin" className="w-14 h-14 mx-auto opacity-90" />
          <img src="/crypto/ethereum.svg" alt="Ethereum" className="w-14 h-14 mx-auto opacity-90" />
          <img src="/crypto/solana.svg" alt="Solana" className="w-14 h-14 mx-auto opacity-90" />
          <img src="/crypto/cardano.svg" alt="Cardano" className="w-14 h-14 mx-auto opacity-90" />
          <img src="/crypto/binance.svg" alt="BNB" className="w-14 h-14 mx-auto opacity-90" />
          <img src="/crypto/dogecoin.svg" alt="Dogecoin" className="w-14 h-14 mx-auto opacity-90" />
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold text-center">How NeuroFi works</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <div className="card">
            <div className="text-sm uppercase tracking-wide text-primary-400">01</div>
            <h3 className="text-xl font-semibold mt-2">Ingest</h3>
            <p className="mt-2 text-dark-300">Aggregate market, on-chain, and sentiment data with normalization and de-duplication.</p>
          </div>
          <div className="card">
            <div className="text-sm uppercase tracking-wide text-primary-400">02</div>
            <h3 className="text-xl font-semibold mt-2">Model</h3>
            <p className="mt-2 text-dark-300">Apply ML models to score trends, volatility, and risk-adjusted opportunities.</p>
          </div>
          <div className="card">
            <div className="text-sm uppercase tracking-wide text-primary-400">03</div>
            <h3 className="text-xl font-semibold mt-2">Act</h3>
            <p className="mt-2 text-dark-300">Turn signals into decisions with backtests, alerts, and portfolio tooling.</p>
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="card">
            <h3 className="text-xl font-semibold">Security & privacy</h3>
            <ul className="mt-3 space-y-2 text-dark-300 list-disc list-inside">
              <li>Zero-knowledge password storage via Clerk</li>
              <li>Role-based access for portfolios and workspaces</li>
              <li>Audit trails for key actions</li>
            </ul>
          </div>
          <div className="card">
            <h3 className="text-xl font-semibold">Built for teams</h3>
            <ul className="mt-3 space-y-2 text-dark-300 list-disc list-inside">
              <li>Shared watchlists and alerts</li>
              <li>Exportable reports and metrics</li>
              <li>API access for automation</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold text-center">What our users say</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <div className="card">
            <p className="text-dark-300">“Signals are timely and easy to understand. Backtests helped us refine entries.”</p>
            <div className="mt-4 text-sm text-dark-400">— Quant lead, digital asset fund</div>
          </div>
          <div className="card">
            <p className="text-dark-300">“The portfolio risk toolkit is a must-have. Clean UI, fast workflows.”</p>
            <div className="mt-4 text-sm text-dark-400">— Proprietary trader</div>
          </div>
          <div className="card">
            <p className="text-dark-300">“Love the clarity on signal quality. Helps us focus on the right setups.”</p>
            <div className="mt-4 text-sm text-dark-400">— Retail investor</div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="glass rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-semibold">Ready to invest smarter?</h3>
          <p className="text-dark-300 mt-2">Start with a free account. Upgrade anytime.</p>
          <div className="mt-6 flex gap-4 justify-center">
            <button className="btn-secondary" onClick={() => { document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }); }}>Explore features</button>
            <button className="btn-primary" onClick={() => { setActiveTab('signup'); setShowAuthModal(true); }}>Create account</button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card">
            <h3 className="text-xl font-semibold">AI-driven recommendations</h3>
            <p className="mt-2 text-dark-300">Identify opportunities with signal quality, entries, and exits powered by machine learning.</p>
          </div>
          <div className="card">
            <h3 className="text-xl font-semibold">Backtesting you can trust</h3>
            <p className="mt-2 text-dark-300">Validate strategies on historical data with robust metrics and realistic assumptions.</p>
          </div>
          <div className="card">
            <h3 className="text-xl font-semibold">Built-in risk controls</h3>
            <p className="mt-2 text-dark-300">Position sizing, drawdown alerts, and risk budgets to keep your portfolio resilient.</p>
          </div>
        </div>
        <div className="mt-12 text-center">
          <button className="btn-primary" onClick={() => { setActiveTab('signin'); setShowAuthModal(true); }}>
            Sign in to continue
          </button>
        </div>
      </section>

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowAuthModal(false)} />
          <div className="relative glass rounded-2xl p-4 md:p-6 w-[95%] max-w-[880px] max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between">
              <div className="flex gap-2 bg-dark-800 rounded-lg p-1">
                <button
                  className={`px-4 py-2 rounded-md text-sm font-medium ${activeTab === 'signin' ? 'bg-primary-600' : 'text-dark-300'}`}
                  onClick={() => setActiveTab('signin')}
                >
                  Login
                </button>
                <button
                  className={`px-4 py-2 rounded-md text-sm font-medium ${activeTab === 'signup' ? 'bg-primary-600' : 'text-dark-300'}`}
                  onClick={() => setActiveTab('signup')}
                >
                  Create account
                </button>
              </div>
              <button className="text-dark-300 hover:text-white" onClick={() => setShowAuthModal(false)}>✕</button>
            </div>
            <div className="mt-4 grid md:grid-cols-2 gap-4">
              <div className="glass rounded-xl p-4">
                {activeTab === 'signin' ? (
                  <SignIn
                    signUpUrl="/signup"
                    redirectUrl="/dashboard"
                  />
                ) : (
                  <SignUp
                    signInUrl="/login"
                    redirectUrl="/dashboard"
                  />
                )}
              </div>
              <div className="hidden md:block self-stretch">
                <div className="card h-full">
                  <h4 className="text-lg font-semibold">Why choose NeuroFi</h4>
                  <ul className="mt-3 space-y-2 text-dark-300 list-disc list-inside">
                    <li>Timely AI alerts and clear signals</li>
                    <li>Deeper portfolio insights and analytics</li>
                    <li>Data-driven strategy with reliable backtests</li>
                  </ul>
                  <p className="mt-4 text-dark-400 text-sm">This modal auto-opens once when you scroll.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Landing;


