import type { Metadata } from 'next';
import { ToolsPage } from '@/components/site/Services';

export const metadata: Metadata = {
  title: { absolute: 'Take it off your plate | UnBusy' },
  description: 'Pick the job you’re tired of doing. We build the AI tool that does it, and you approve the work. From $3,500, plus upkeep from $500 a month.',
  alternates: { canonical: '/services/tools' },
};

export default ToolsPage;
