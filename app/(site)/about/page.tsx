import type { Metadata } from 'next';
import { About } from '@/components/site/About';

export const metadata: Metadata = {
  title: { absolute: 'About | UnBusy' },
  description: 'UnBusy is two people in Winter Park, Florida, who build AI tools for small businesses, one job at a time.',
  alternates: { canonical: '/about' },
};

export default About;
