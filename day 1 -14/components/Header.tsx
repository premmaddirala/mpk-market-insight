import { Activity, Clock3 } from 'lucide-react';
export default function Header() {
  return <header className="flex flex-col gap-3 border-b border-borderSoft bg-panel2 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-6">
    <div><h1 className="text-xl font-bold tracking-tight md:text-2xl">🇮🇳 MPK Market Insights Pro</h1><p className="text-sm text-slate-400">Indian market dashboard · Day 1 foundation</p></div>
    <div className="flex gap-3 text-sm"><span className="flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-2 text-green-300"><Activity size={16}/> Market status</span><span className="flex items-center gap-2 rounded-full border border-borderSoft px-3 py-2 text-slate-300"><Clock3 size={16}/> 09:15 - 15:30 IST</span></div>
  </header>
}
