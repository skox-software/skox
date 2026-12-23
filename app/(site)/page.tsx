import type { Metadata } from 'next';
import { Home } from '@/components/site/Home';

export const metadata: Metadata = {
  title: { absolute: 'AI tools for small businesses, built for you | UnBusy' },
  description: 'Tell us what’s eating your nights and weekends. UnBusy builds AI tools that take it off a small business owner’s plate, for a fixed price.',
  alternates: { canonical: '/' },
};

export default Home;
