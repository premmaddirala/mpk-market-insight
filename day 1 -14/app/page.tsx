'use client';
import { useState } from 'react';
import Header from '@/components/Header';
import MarketTabs from '@/components/MarketTabs';
import ChartPanel from '@/components/ChartPanel';
import SignalCard from '@/components/SignalCard';
import Watchlist from '@/components/Watchlist';
import Indicators from '@/components/Indicators';
export default function Home() {
  const [selected, setSelected] = useState('NIFTY');
  return <main className="min-h-screen bg-[#050816]"><Header/><MarketTabs selected={selected} onSelect={setSelected}/><div className="grid gap-4 p-4 md:grid-cols-[1fr_360px] md:p-6"><div className="space-y-4"><ChartPanel/><Indicators/></div><aside className="space-y-4"><SignalCard selected={selected}/><Watchlist/></aside></div></main>;
}
