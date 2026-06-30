export const instruments = [
  { symbol: 'NIFTY', name: 'NIFTY 50', price: '24,150.20', change: '+0.42%', signal: 'BUY' },
  { symbol: 'BANKNIFTY', name: 'BANK NIFTY', price: '52,820.40', change: '-0.18%', signal: 'WAIT' },
  { symbol: 'FINNIFTY', name: 'FIN NIFTY', price: '23,612.10', change: '+0.31%', signal: 'BUY' },
  { symbol: 'MIDCPNIFTY', name: 'MIDCP NIFTY', price: '12,105.75', change: '+0.08%', signal: 'WAIT' },
  { symbol: 'SENSEX', name: 'SENSEX', price: '79,540.60', change: '-0.11%', signal: 'SELL' }
];

export const candles = Array.from({ length: 42 }).map((_, i) => {
  const base = 24100 + Math.sin(i / 4) * 80 + i * 2;
  return { time: `${i + 1}`, open: base, high: base + 35, low: base - 30, close: base + (i % 2 ? 18 : -12) };
});
