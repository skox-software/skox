import type { Metadata } from 'next';
import { Chat } from '@/components/site/Chat';

export const metadata: Metadata = {
  title: { absolute: 'Book a free Get It Done call | UnBusy' },
  description: 'Twenty minutes, by phone, free. Bring any problem in your business and we’ll think it through with you.',
  alternates: { canonical: '/chat' },
};

export default Chat;
