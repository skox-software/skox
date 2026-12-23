import { Plan } from '@/components/site/Plan';
import { page } from '@/lib/site/page';

const title = 'What’s eating your time? Get a free Time Back Plan';
const description = 'Tell us what’s eating your time. Within one business day we’ll email you half a page on what to fix first, how, and roughly what it costs. Free, no call needed.';

export const metadata = page('/plan', title, description, true);

export default Plan;
