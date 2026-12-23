import type { Metadata } from 'next';
import { Home } from '@/components/site/Home';

export const metadata: Metadata = {
  title: { absolute: 'UnBusy | What’s holding your business back?' },
  description: 'UnBusy builds AI tools for small businesses. Tell us the problem and we’ll think it through with you, then build the fix for a fixed price.',
  alternates: { canonical: '/' },
};

export default Home;
