import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'MPK Market Insights Pro', description: 'Indian market trading dashboard' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
