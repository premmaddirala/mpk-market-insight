import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { panel: '#111827', panel2: '#0b1220', borderSoft: '#263244' } } }, plugins: [] };
export default config;
