'use client';

import { useEffect, useState } from 'react';
import { Signal, MarketData, ASSETS, TIMEFRAMES } from '@/lib/trading-engine';

export default function Home() {
  const [signals, setSignals] = useState<Signal[]>([]);
  const [marketData, setMarketData] = useState<MarketData[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedTimeframe, setSelectedTimeframe] = useState<number>(60);
  const [isLive, setIsLive] = useState(true);
  const [stats, setStats] = useState({
    totalSignals: 0,
    buySignals: 0,
    sellSignals: 0,
    avgConfidence: 0
  });

  useEffect(() => {
    fetchSignals();
    fetchMarketData();

    const signalInterval = setInterval(() => {
      if (isLive) {
        fetchSignals();
      }
    }, 3000);

    const marketInterval = setInterval(() => {
      if (isLive) {
        fetchMarketData();
      }
    }, 2000);

    return () => {
      clearInterval(signalInterval);
      clearInterval(marketInterval);
    };
  }, [isLive, selectedTimeframe]);

  const fetchSignals = async () => {
    try {
      const response = await fetch('/api/signals');
      const data = await response.json();
      setSignals(data);
      
      const buyCount = data.filter((s: Signal) => s.type === 'BUY').length;
      const sellCount = data.filter((s: Signal) => s.type === 'SELL').length;
      const avgConf = data.reduce((acc: number, s: Signal) => acc + s.aiConfidence, 0) / data.length;
      
      setStats({
        totalSignals: data.length,
        buySignals: buyCount,
        sellSignals: sellCount,
        avgConfidence: avgConf
      });
    } catch (error) {
      console.error('Error fetching signals:', error);
    }
  };

  const fetchMarketData = async () => {
    try {
      const response = await fetch('/api/market');
      const data = await response.json();
      setMarketData(data);
    } catch (error) {
      console.error('Error fetching market data:', error);
    }
  };

  const categories = ['All', ...Array.from(new Set(ASSETS.map(a => a.category)))];

  const filteredSignals = signals.filter(signal => {
    if (selectedCategory === 'All') return true;
    const asset = ASSETS.find(a => a.symbol === signal.asset);
    return asset?.category === selectedCategory;
  });

  const getSignalColor = (type: string) => {
    switch (type) {
      case 'BUY': return 'text-green-500';
      case 'SELL': return 'text-red-500';
      default: return 'text-yellow-500';
    }
  };

  const getSignalBg = (type: string) => {
    switch (type) {
      case 'BUY': return 'bg-green-500/10 border-green-500/20';
      case 'SELL': return 'bg-red-500/10 border-red-500/20';
      default: return 'bg-yellow-500/10 border-yellow-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                QX-Server-Engine
              </h1>
              <p className="text-slate-400">
                AI Trading Signal Engine - 100+ Assets Across All Timeframes
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${isLive ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                <span className="text-white font-medium">{isLive ? 'LIVE' : 'PAUSED'}</span>
              </div>
              <button
                onClick={() => setIsLive(!isLive)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                {isLive ? 'Pause' : 'Resume'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6">
              <div className="text-slate-400 text-sm mb-1">Total Signals</div>
              <div className="text-3xl font-bold text-white">{stats.totalSignals}</div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6">
              <div className="text-slate-400 text-sm mb-1">Buy Signals</div>
              <div className="text-3xl font-bold text-green-500">{stats.buySignals}</div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6">
              <div className="text-slate-400 text-sm mb-1">Sell Signals</div>
              <div className="text-3xl font-bold text-red-500">{stats.sellSignals}</div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6">
              <div className="text-slate-400 text-sm mb-1">Avg Confidence</div>
              <div className="text-3xl font-bold text-blue-500">{stats.avgConfidence.toFixed(1)}%</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              {TIMEFRAMES.map(tf => (
                <button
                  key={tf}
                  onClick={() => setSelectedTimeframe(tf)}
                  className={`px-3 py-2 rounded-lg transition-colors text-sm ${
                    selectedTimeframe === tf
                      ? 'bg-purple-600 text-white'
                      : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  {tf}s
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6">
              <h2 className="text-xl font-bold text-white mb-4">Active Signals</h2>
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {filteredSignals.map((signal) => {
                  const asset = ASSETS.find(a => a.symbol === signal.asset);
                  return (
                    <div
                      key={signal.id}
                      className={`border rounded-lg p-4 ${getSignalBg(signal.type)}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`text-2xl font-bold ${getSignalColor(signal.type)}`}>
                            {signal.type}
                          </div>
                          <div>
                            <div className="text-white font-semibold">{signal.asset}</div>
                            <div className="text-slate-400 text-sm">{asset?.name}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-white font-semibold">${signal.price.toFixed(2)}</div>
                          <div className="text-slate-400 text-sm">{signal.timeframe}s</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-slate-700/50">
                        <div>
                          <div className="text-slate-400 text-xs">AI Confidence</div>
                          <div className="text-white font-semibold">{signal.aiConfidence.toFixed(1)}%</div>
                        </div>
                        <div>
                          <div className="text-slate-400 text-xs">Strength</div>
                          <div className="text-white font-semibold">{signal.strength.toFixed(1)}</div>
                        </div>
                        <div>
                          <div className="text-slate-400 text-xs">RSI</div>
                          <div className="text-white font-semibold">{signal.indicators.rsi.toFixed(1)}</div>
                        </div>
                        <div>
                          <div className="text-slate-400 text-xs">MACD</div>
                          <div className="text-white font-semibold">{signal.indicators.macd.toFixed(2)}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6">
              <h2 className="text-xl font-bold text-white mb-4">Market Overview</h2>
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {marketData.slice(0, 20).map((data) => {
                  const asset = ASSETS.find(a => a.symbol === data.asset);
                  return (
                    <div key={data.asset} className="border border-slate-700 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <div className="text-white font-semibold text-sm">{data.asset}</div>
                          <div className="text-slate-400 text-xs">{asset?.category}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-white font-semibold">${data.price.toFixed(2)}</div>
                          <div className={`text-xs ${data.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {data.change >= 0 ? '+' : ''}{data.change.toFixed(2)}%
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-slate-400">H: </span>
                          <span className="text-white">${data.high24h.toFixed(2)}</span>
                        </div>
                        <div>
                          <span className="text-slate-400">L: </span>
                          <span className="text-white">${data.low24h.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6">
              <h2 className="text-xl font-bold text-white mb-4">Engine Status</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">Total Assets</span>
                  <span className="text-white font-semibold">{ASSETS.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Timeframes</span>
                  <span className="text-white font-semibold">{TIMEFRAMES.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Update Rate</span>
                  <span className="text-white font-semibold">2-3s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Status</span>
                  <span className="text-green-500 font-semibold">OPERATIONAL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
