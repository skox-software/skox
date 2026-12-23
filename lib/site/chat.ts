import { captureAttribution, formatAttribution, readAttribution, readJourney } from '@/lib/attribution';
import { formatLead, type Lead } from '@/lib/leads';

export type ChatRequest = { name: string; email: string; phone: string; day: string; time: string; about: string; work: string; website: string };
export type PlanRequest = { work: string; hours: string; name: string; email: string; business: string; website: string };

/** Both forms use the shape /api/contact takes: it emails us, files the lead in the portal and tells the ad platforms. */
export function toLead({ name, email, phone, day, time, about, work, website }: ChatRequest): Lead {
  captureAttribution();
  return {
    name, email, phone, website, company: '', projectType: 'free_chat',
    broken: [about && `Wants to talk about ${about}.`, work.trim()].filter(Boolean).join('\n') || 'Left blank.',
    timeline: day ? `Call ${day} at ${time} Eastern` : '',
    attribution: formatAttribution(readAttribution()),
  };
}
export function toPlanLead({ work, hours, name, email, business, website }: PlanRequest): Lead {
  captureAttribution();
  return {
    name, email, website, company: '', projectType: 'time_back_plan', industry: business.trim() || undefined,
    // The portal shows the kind of business in place of the project type, so the message says what they asked for.
    broken: `Wants a Time Back Plan.\nTakes: ${hours ? `${hours} hours a week` : 'not said'}\n\n${work.trim()}`,
    timeline: 'Plan by email',
    attribution: formatAttribution(readAttribution()),
  };
}

/** What someone typed or picked on a slow phone before the page was ready to listen. */
export function typedEarly(form: HTMLFormElement | null): Record<string, string> {
  if (!form) return {};
  return Object.fromEntries([...new FormData(form)].filter((entry): entry is [string, string] => typeof entry[1] === 'string' && entry[1] !== ''));
}

/** The same request as an email the visitor can send themselves if ours fails. */
export const asEmail = (subject: string, lead: Lead) =>
  `mailto:founders@gounbusy.com?subject=${encodeURIComponent(`${subject}: ${lead.name}`)}&body=${encodeURIComponent(formatLead({ ...lead, projectType: subject }))}`;

/** True only when the request really reached our inbox. */
export async function sendLead(lead: Lead): Promise<boolean> {
  const response = await fetch('/api/contact', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(15000),
    body: JSON.stringify({ ...lead, context: JSON.stringify(readJourney()) }),
  });
  return response.ok && (await response.json()).delivered === 'email';
}
