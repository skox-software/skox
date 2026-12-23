import type { Metadata } from 'next';
import { ReviewPage } from '@/components/site/Services';

export const metadata: Metadata = {
  title: { absolute: 'Find what’s eating your time | UnBusy' },
  description: 'The $500 review: we watch the work, then hand you a written plan of what each problem costs and which to fix first.',
  alternates: { canonical: '/services/review' },
};

export default ReviewPage;
