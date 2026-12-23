import type { Metadata } from 'next';
import { PlanSent } from '@/components/site/Plan';

export const metadata: Metadata = {
  title: { absolute: 'Your plan is next | UnBusy' },
  description: 'We have your request.',
  robots: { index: false },
};

export default PlanSent;
