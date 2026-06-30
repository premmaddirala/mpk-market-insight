'use client';
import { useEffect, useRef } from 'react';
import { createChart, ColorType } from 'lightweight-charts';
import { candles } from '@/lib/marketData';
export default function ChartPanel() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const chart = createChart(ref.current, { layout: { background: { type: ColorType.Solid, color: '#0b1220' }, textColor: '#cbd5e1' }, grid: { vertLines: { color: '#1f2937' }, horzLines: { color: '#1f2937' } }, width: ref.current.clientWidth, height: 460, rightPriceScale: { borderColor: '#263244' }, timeScale: { borderColor: '#263244' } });
    const series = chart.addCandlestickSeries({ upColor: '#22c55e', downColor: '#ef4444', borderVisible: false, wickUpColor: '#22c55e', wickDownColor: '#ef4444' });
    series.setData(candles as any);
    chart.timeScale().fitContent();
    const resize = () => ref.current && chart.applyOptions({ width: ref.current.clientWidth });
    window.addEventListener('resize', resize);
    return () => { window.removeEventListener('resize', resize); chart.remove(); };
  }, []);
  return <section className="card p-4"><div className="mb-3 flex items-center justify-between"><h2 className="font-semibold">Candlestick Chart</h2><div className="flex gap-2 text-xs text-slate-400"><span>1m</span><span>5m</span><span>15m</span><span>1D</span></div></div><div ref={ref} className="min-h-[460px] w-full" /></section>;
}
