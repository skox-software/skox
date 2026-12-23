import type { Metadata } from 'next';
import { ToolsPage } from '@/components/site/Services';

export const metadata: Metadata = {
  title: { absolute: 'Build the tool | UnBusy' },
  description: 'Five kinds of AI tool we build for small businesses. From $3,500, plus upkeep from $500 a month.',
  alternates: { canonical: '/services/tools' },
};

export default ToolsPage;
