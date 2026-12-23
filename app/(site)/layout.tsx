import type { ReactNode } from 'react';
import localFont from 'next/font/local';
import { Shell } from '@/components/site/Shell';
import './site.css';

const hanken = localFont({ src: '../../fonts/hanken-grotesk.woff2', weight: '100 900', variable: '--font-ub' });

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <Shell className={hanken.variable}>{children}</Shell>;
}
