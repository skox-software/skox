import type { Metadata } from 'next';
import { Examples } from '@/components/site/Examples';

export const metadata: Metadata = {
  title: { absolute: 'What we build | UnBusy' },
  description: 'Five kinds of tool we build for small businesses, training for your team, and nine examples by kind of business.',
  alternates: { canonical: '/examples' },
};

export default Examples;
