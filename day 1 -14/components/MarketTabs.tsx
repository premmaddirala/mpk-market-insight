'use client';
import { instruments } from '@/lib/marketData';
export default function MarketTabs({ selected, onSelect }: { selected: string; onSelect: (s: string) => void }) {
  return <div className="flex gap-2 overflow-x-auto border-b border-borderSoft bg-[#08101f] px-4 py-3 md:px-6">
    {instruments.map((item) => <button key={item.symbol} onClick={() => onSelect(item.symbol)} className={`whitespace-nowrap rounded-xl border px-4 py-2 text-sm font-semibold transition ${selected === item.symbol ? 'border-blue-400 bg-blue-500/15 text-blue-200' : 'border-borderSoft text-slate-300 hover:bg-white/5'}`}>{item.name}</button>)}
  </div>
}
