import { NextResponse } from 'next/server';
import { tradingEngine, ASSETS, TIMEFRAMES } from '@/lib/trading-engine';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const asset = searchParams.get('asset');
  const timeframe = searchParams.get('timeframe');

  if (asset && timeframe) {
    const signal = tradingEngine.generateSignal(asset, parseInt(timeframe));
    return NextResponse.json(signal);
  }

  const signals = ASSETS.slice(0, 20).map(asset => {
    const timeframe = TIMEFRAMES[Math.floor(Math.random() * TIMEFRAMES.length)];
    return tradingEngine.generateSignal(asset.symbol, timeframe);
  });

  return NextResponse.json(signals);
}

export const dynamic = 'force-dynamic';
