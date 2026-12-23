import type { Metadata } from 'next';
import { Privacy } from '@/components/site/Legal';

export const metadata: Metadata = {
  title: { absolute: 'Privacy | UnBusy' },
  description: 'What UnBusy collects, why, who sees it, and how to opt out.',
  alternates: { canonical: '/privacy' },
};

export default Privacy;
