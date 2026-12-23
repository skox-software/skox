import type { Metadata } from 'next';
import { Pricing } from '@/components/site/Pricing';

export const metadata: Metadata = {
  title: { absolute: 'Pricing | UnBusy' },
  description: 'A free first call, a $500 review, builds from $3,500, and upkeep from $500 a month with every build. See what’s included.',
  alternates: { canonical: '/pricing' },
};

export default Pricing;
