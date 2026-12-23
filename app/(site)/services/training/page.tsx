import type { Metadata } from 'next';
import { TrainingPage } from '@/components/site/Services';

export const metadata: Metadata = {
  title: { absolute: 'Train your team | UnBusy' },
  description: 'A half day of using AI on your team’s own tasks. From $750, with no build needed.',
  alternates: { canonical: '/services/training' },
};

export default TrainingPage;
