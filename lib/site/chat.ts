import { captureAttribution, formatAttribution, readAttribution, readJourney } from '@/lib/attribution';
import { seenHeadline } from '@/lib/site/headline';
import { formatLead, type Lead } from '@/lib/leads';

export type ChatRequest = { name: string; email: string; phone: string; day: string; time: string; about: string; work: string; website: string };

/** The chat form in the shape /api/contact takes: it emails us, files the lead in the portal and tells the ad platforms. */
export function toLead({ name, email, phone, day, time, about, work, website }: ChatRequest): Lead {
  captureAttribution();
  const headline = seenHeadline();
  return {
    name, email, phone, website, company: '', projectType: 'free_chat',
    broken: [about && `Wants to talk about ${about}.`, work.trim()].filter(Boolean).join('\n') || 'Left blank.',
    timeline: day ? `Call ${day} at ${time} Eastern` : '',
    attribution: [headline && `Headline they saw: ${headline}`, formatAttribution(readAttribution())].filter(Boolean).join('\n'),
  };
}

/** The same request as an email the visitor can send themselves if ours fails. */
export const asEmail = (request: ChatRequest) =>
  `mailto:founders@gounbusy.com?subject=${encodeURIComponent(`Free chat: ${request.name}`)}&body=${encodeURIComponent(formatLead(toLead(request)))}`;

/** True only when the request really reached our inbox. */
export async function sendChat(request: ChatRequest): Promise<boolean> {
  const response = await fetch('/api/contact', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(15000),
    body: JSON.stringify({ ...toLead(request), context: JSON.stringify(readJourney()) }),
  });
  return response.ok && (await response.json()).delivered === 'email';
}
