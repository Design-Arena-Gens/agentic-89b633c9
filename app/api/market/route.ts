import { NextResponse } from 'next/server';
import { tradingEngine, ASSETS } from '@/lib/trading-engine';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const asset = searchParams.get('asset');

  ASSETS.forEach(a => tradingEngine.updateMarketData(a.symbol));

  if (asset) {
    const marketData = tradingEngine.getMarketData(asset);
    return NextResponse.json(marketData);
  }

  const allMarketData = tradingEngine.getAllMarketData();
  return NextResponse.json(allMarketData);
}

export const dynamic = 'force-dynamic';
