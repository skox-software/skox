import type { Metadata } from 'next';
import { Plan } from '@/components/site/Plan';

const title = 'What’s eating your time? Get a free Time Back Plan';
const description = 'Tell us what’s eating your time. Within one business day we’ll email you half a page on what to fix first, how, and roughly what it costs. Free, no call needed.';

export const metadata: Metadata = {
  title: { absolute: `${title} | UnBusy` },
  description,
  alternates: { canonical: '/plan' },
  openGraph: { title, description, url: '/plan', siteName: 'UnBusy', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
};

export default Plan;
