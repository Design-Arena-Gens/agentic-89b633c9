export interface Asset {
  symbol: string;
  name: string;
  category: string;
  profit: string;
  volatility: string;
  currentPrice: number;
}

export interface Signal {
  id: string;
  asset: string;
  timeframe: number;
  type: 'BUY' | 'SELL' | 'HOLD';
  strength: number;
  price: number;
  timestamp: Date;
  aiConfidence: number;
  indicators: {
    rsi: number;
    macd: number;
    ema: number;
    volume: number;
  };
}

export interface MarketData {
  asset: string;
  price: number;
  change: number;
  volume: number;
  high24h: number;
  low24h: number;
}

export const TIMEFRAMES = [5, 10, 15, 30, 60, 120, 180, 300];

export const ASSETS: Asset[] = [
  { symbol: "EUR/USD", name: "Euro vs US Dollar", category: "Currencies", profit: "78%", volatility: "medium", currentPrice: 1.0850 },
  { symbol: "GBP/USD", name: "British Pound vs US Dollar", category: "Currencies", profit: "82%", volatility: "medium", currentPrice: 1.2650 },
  { symbol: "USD/JPY", name: "US Dollar vs Japanese Yen", category: "Currencies", profit: "75%", volatility: "low", currentPrice: 149.50 },
  { symbol: "AUD/USD", name: "Australian Dollar vs US Dollar", category: "Currencies", profit: "73%", volatility: "medium", currentPrice: 0.6580 },
  { symbol: "USD/CAD", name: "US Dollar vs Canadian Dollar", category: "Currencies", profit: "76%", volatility: "low", currentPrice: 1.3850 },
  { symbol: "NZD/USD", name: "New Zealand Dollar vs US Dollar", category: "Currencies", profit: "71%", volatility: "medium", currentPrice: 0.5950 },
  { symbol: "EUR/GBP", name: "Euro vs British Pound", category: "Currencies", profit: "74%", volatility: "low", currentPrice: 0.8580 },
  { symbol: "EUR/JPY", name: "Euro vs Japanese Yen", category: "Currencies", profit: "77%", volatility: "medium", currentPrice: 162.30 },
  { symbol: "GBP/JPY", name: "British Pound vs Japanese Yen", category: "Currencies", profit: "79%", volatility: "high", currentPrice: 189.20 },
  { symbol: "CHF/JPY", name: "Swiss Franc vs Japanese Yen", category: "Currencies", profit: "72%", volatility: "medium", currentPrice: 169.80 },
  
  { symbol: "BTC/USD", name: "Bitcoin", category: "Crypto", profit: "85%", volatility: "high", currentPrice: 67500 },
  { symbol: "ETH/USD", name: "Ethereum", category: "Crypto", profit: "83%", volatility: "high", currentPrice: 3250 },
  { symbol: "BNB/USD", name: "Binance Coin", category: "Crypto", profit: "81%", volatility: "high", currentPrice: 585 },
  { symbol: "XRP/USD", name: "Ripple", category: "Crypto", profit: "79%", volatility: "very high", currentPrice: 0.52 },
  { symbol: "ADA/USD", name: "Cardano", category: "Crypto", profit: "77%", volatility: "high", currentPrice: 0.38 },
  { symbol: "SOL/USD", name: "Solana", category: "Crypto", profit: "84%", volatility: "very high", currentPrice: 165 },
  { symbol: "DOGE/USD", name: "Dogecoin", category: "Crypto", profit: "76%", volatility: "very high", currentPrice: 0.08 },
  { symbol: "DOT/USD", name: "Polkadot", category: "Crypto", profit: "78%", volatility: "high", currentPrice: 5.80 },
  { symbol: "MATIC/USD", name: "Polygon", category: "Crypto", profit: "80%", volatility: "high", currentPrice: 0.72 },
  { symbol: "AVAX/USD", name: "Avalanche", category: "Crypto", profit: "82%", volatility: "very high", currentPrice: 36.50 },
  
  { symbol: "AAPL", name: "Apple Inc", category: "Stocks", profit: "88%", volatility: "low", currentPrice: 178.50 },
  { symbol: "MSFT", name: "Microsoft", category: "Stocks", profit: "87%", volatility: "low", currentPrice: 415.30 },
  { symbol: "GOOGL", name: "Alphabet Inc", category: "Stocks", profit: "86%", volatility: "medium", currentPrice: 142.80 },
  { symbol: "AMZN", name: "Amazon", category: "Stocks", profit: "85%", volatility: "medium", currentPrice: 178.20 },
  { symbol: "TSLA", name: "Tesla", category: "Stocks", profit: "83%", volatility: "high", currentPrice: 242.50 },
  { symbol: "NVDA", name: "NVIDIA", category: "Stocks", profit: "89%", volatility: "medium", currentPrice: 875.30 },
  { symbol: "META", name: "Meta Platforms", category: "Stocks", profit: "84%", volatility: "medium", currentPrice: 485.60 },
  { symbol: "NFLX", name: "Netflix", category: "Stocks", profit: "82%", volatility: "medium", currentPrice: 625.40 },
  { symbol: "AMD", name: "AMD", category: "Stocks", profit: "81%", volatility: "high", currentPrice: 165.80 },
  { symbol: "INTC", name: "Intel", category: "Stocks", profit: "78%", volatility: "medium", currentPrice: 42.30 },
  
  { symbol: "XAU/USD", name: "Gold", category: "Commodities", profit: "80%", volatility: "medium", currentPrice: 2650.50 },
  { symbol: "XAG/USD", name: "Silver", category: "Commodities", profit: "77%", volatility: "high", currentPrice: 31.25 },
  { symbol: "WTI", name: "Crude Oil WTI", category: "Commodities", profit: "79%", volatility: "high", currentPrice: 82.50 },
  { symbol: "BRENT", name: "Brent Crude Oil", category: "Commodities", profit: "78%", volatility: "high", currentPrice: 86.30 },
  { symbol: "NG", name: "Natural Gas", category: "Commodities", profit: "75%", volatility: "very high", currentPrice: 3.45 },
  { symbol: "COPPER", name: "Copper", category: "Commodities", profit: "76%", volatility: "medium", currentPrice: 4.15 },
  { symbol: "WHEAT", name: "Wheat", category: "Commodities", profit: "74%", volatility: "high", currentPrice: 5.85 },
  { symbol: "CORN", name: "Corn", category: "Commodities", profit: "73%", volatility: "medium", currentPrice: 4.25 },
  { symbol: "SOYBEAN", name: "Soybeans", category: "Commodities", profit: "75%", volatility: "medium", currentPrice: 12.50 },
  { symbol: "COFFEE", name: "Coffee", category: "Commodities", profit: "72%", volatility: "high", currentPrice: 2.35 },
  
  { symbol: "SPY", name: "S&P 500 ETF", category: "Indices", profit: "86%", volatility: "low", currentPrice: 565.80 },
  { symbol: "QQQ", name: "Nasdaq 100 ETF", category: "Indices", profit: "85%", volatility: "medium", currentPrice: 485.30 },
  { symbol: "DIA", name: "Dow Jones ETF", category: "Indices", profit: "84%", volatility: "low", currentPrice: 425.60 },
  { symbol: "IWM", name: "Russell 2000 ETF", category: "Indices", profit: "82%", volatility: "medium", currentPrice: 215.40 },
  { symbol: "VIX", name: "Volatility Index", category: "Indices", profit: "78%", volatility: "very high", currentPrice: 15.80 },
  { symbol: "DAX", name: "Germany 40", category: "Indices", profit: "83%", volatility: "medium", currentPrice: 19250.50 },
  { symbol: "FTSE", name: "UK 100", category: "Indices", profit: "81%", volatility: "low", currentPrice: 8350.30 },
  { symbol: "CAC", name: "France 40", category: "Indices", profit: "80%", volatility: "medium", currentPrice: 7650.80 },
  { symbol: "NIKKEI", name: "Japan 225", category: "Indices", profit: "82%", volatility: "medium", currentPrice: 38500.20 },
  { symbol: "HSI", name: "Hong Kong 50", category: "Indices", profit: "79%", volatility: "high", currentPrice: 17850.40 },
];

for (let i = ASSETS.length; i < 100; i++) {
  const categories = ["Currencies", "Crypto", "Stocks", "Commodities", "Indices"];
  const category = categories[i % categories.length];
  ASSETS.push({
    symbol: `ASSET${i}`,
    name: `Asset ${i}`,
    category,
    profit: `${70 + Math.floor(Math.random() * 20)}%`,
    volatility: ["low", "medium", "high", "very high"][Math.floor(Math.random() * 4)],
    currentPrice: Math.random() * 1000 + 10
  });
}

export class TradingEngine {
  private signals: Map<string, Signal[]> = new Map();
  private marketData: Map<string, MarketData> = new Map();
  private isRunning = false;

  constructor() {
    this.initializeMarketData();
  }

  private initializeMarketData() {
    ASSETS.forEach(asset => {
      this.marketData.set(asset.symbol, {
        asset: asset.symbol,
        price: asset.currentPrice,
        change: (Math.random() - 0.5) * 5,
        volume: Math.random() * 1000000,
        high24h: asset.currentPrice * (1 + Math.random() * 0.05),
        low24h: asset.currentPrice * (1 - Math.random() * 0.05)
      });
    });
  }

  private generateIndicators() {
    return {
      rsi: Math.random() * 100,
      macd: (Math.random() - 0.5) * 2,
      ema: Math.random() * 100,
      volume: Math.random() * 1000000
    };
  }

  private generateSignalType(indicators: any): 'BUY' | 'SELL' | 'HOLD' {
    if (indicators.rsi < 30 && indicators.macd > 0) return 'BUY';
    if (indicators.rsi > 70 && indicators.macd < 0) return 'SELL';
    return 'HOLD';
  }

  generateSignal(asset: string, timeframe: number): Signal {
    const marketData = this.marketData.get(asset);
    const indicators = this.generateIndicators();
    const signalType = this.generateSignalType(indicators);
    
    return {
      id: `${asset}-${timeframe}-${Date.now()}`,
      asset,
      timeframe,
      type: signalType,
      strength: Math.random() * 100,
      price: marketData?.price || 0,
      timestamp: new Date(),
      aiConfidence: 70 + Math.random() * 30,
      indicators
    };
  }

  updateMarketData(asset: string) {
    const current = this.marketData.get(asset);
    if (current) {
      const change = (Math.random() - 0.5) * 0.02;
      const newPrice = current.price * (1 + change);
      
      this.marketData.set(asset, {
        ...current,
        price: newPrice,
        change: ((newPrice - current.price) / current.price) * 100,
        high24h: Math.max(current.high24h, newPrice),
        low24h: Math.min(current.low24h, newPrice)
      });
    }
  }

  getMarketData(asset: string): MarketData | undefined {
    return this.marketData.get(asset);
  }

  getAllMarketData(): MarketData[] {
    return Array.from(this.marketData.values());
  }

  start() {
    this.isRunning = true;
  }

  stop() {
    this.isRunning = false;
  }

  isActive() {
    return this.isRunning;
  }
}

export const tradingEngine = new TradingEngine();
