import type { Metadata } from 'next';
import { Booked } from '@/components/site/Booked';

export const metadata: Metadata = {
  title: { absolute: 'Got it | UnBusy' },
  description: 'Your chat request.',
  robots: { index: false },
};

export default Booked;
