import type { Metadata } from 'next';
import { Examples } from '@/components/site/Examples';

export const metadata: Metadata = {
  title: { absolute: 'Examples | UnBusy' },
  description: 'Nine examples, step by step: what the tool does, and what stays with your team.',
  alternates: { canonical: '/examples' },
};

export default Examples;
