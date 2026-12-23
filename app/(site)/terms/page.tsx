import type { Metadata } from 'next';
import { Terms } from '@/components/site/Legal';

export const metadata: Metadata = {
  title: { absolute: 'Terms | UnBusy' },
  description: 'Terms of use for gounbusy.com.',
  alternates: { canonical: '/terms' },
};

export default Terms;
