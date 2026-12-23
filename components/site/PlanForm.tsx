'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { problems } from '@/content/pages/copy';
import { hours, PLAN, weeksFor } from '@/content/pages/plan';
import { asEmail, sendLead, toPlanLead, typedEarly, type PlanRequest } from '@/lib/site/chat';
import { EMAIL } from '@/lib/leads';
import { readNotes, saveNotes } from '@/lib/site/notes';
import { identify, track } from '@/lib/track';

const blank: PlanRequest = { work: '', hours: '', name: '', email: '', business: '', website: '' };
const checks = {
  work: (v: string) => (v.trim() ? '' : 'Tell us what’s eating your time. One sentence is enough.'),
  name: (v: string) => (v.trim() ? '' : 'Add your name so we know who we’re writing to.'),
  email: (v: string) => (EMAIL.test(v.trim()) ? '' : 'Add the email address to send your plan to, like name@company.com.'),
};
type Checked = keyof typeof checks;

export function PlanForm() {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const started = useRef(false);
  const [v, setV] = useState(blank);
  const [tried, setTried] = useState(false);
  const [state, setState] = useState<'loading' | 'ready' | 'sending' | 'failed'>('loading');

  useEffect(() => {
    const first = requestAnimationFrame(() => {
      const { work, hours } = readNotes(), early = typedEarly(form.current);
      setV((old) => ({ ...old, ...(work ? { work } : {}), ...(hours ? { hours } : {}), ...early }));
      setState('ready');
    });
    return () => cancelAnimationFrame(first);
  }, []);

  const set = (patch: Partial<PlanRequest>) => setV((old) => ({ ...old, ...patch }));
  const field = (id: keyof PlanRequest) => ({ id, name: id, value: v[id], onChange: (e: { target: { value: string } }) => set({ [id]: e.target.value }) });
  const checked = (id: Checked) => ({ ...field(id), required: true, 'aria-invalid': tried && Boolean(checks[id](v[id])), 'aria-describedby': `${id}-error` });
  const error = (id: Checked) => <p className="err" id={`${id}-error`}>{tried && checks[id](v[id])}</p>;

  function start() {
    if (started.current) return;
    started.current = true;
    track('review_form_started', { page: location.pathname });
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (state === 'sending') return;
    setTried(true);
    const bad = (Object.keys(checks) as Checked[]).find((id) => checks[id](v[id]));
    if (bad) { track('review_form_invalid', { fields: bad }); form.current?.querySelector<HTMLElement>(`#${bad}`)?.focus(); return; }
    setState('sending');
    if (!(await sendLead(toPlanLead(v)).catch(() => false))) { track('review_request_failed', { from: 'plan' }); setState('failed'); return; }
    identify(v.email);
    track('review_request', { from: 'plan', industry: 'unspecified' });
    saveNotes({ work: v.work.trim(), hours: '' }); // kept, so it's filled in if they go on to book a call
    router.push('/plan/sent');
  }

  return (
    <form ref={form} method="post" action="/api/contact" onSubmit={submit} onFocusCapture={start} data-clarity-mask="true" noValidate>
      <label htmlFor="work">What’s eating your time?</label>
      <textarea {...checked('work')} rows={3} maxLength={3000} placeholder="Every Sunday night I’m still…" />{error('work')}
      <div className="chips" role="group" aria-label="Common answers">{problems.map((p) => (
        <button key={p.chip} type="button" aria-pressed={v.work === p.say} onClick={() => set({ work: v.work === p.say ? '' : p.say })}>{p.chip}</button>
      ))}</div>
      <fieldset><legend>Hours a week it takes <span>(a guess is fine)</span></legend><div className="picks hours">{hours.map((h) => (
        <label key={h}><input type="radio" name="hours" value={h} checked={v.hours === h} onChange={() => set({ hours: h })} /><span>{h}</span></label>
      ))}</div><p className="adds" role="status">{v.hours && `Over a year, that’s ${weeksFor[v.hours]}.`}</p></fieldset>
      <label htmlFor="business">What kind of business? <span className="optional">(optional)</span></label><input {...field('business')} maxLength={120} autoComplete="off" placeholder="Roofing, 12 people" />
      <label htmlFor="name">Your name</label><input {...checked('name')} maxLength={120} autoComplete="name" />{error('name')}
      <label htmlFor="email">Where should we send it?</label><input {...checked('email')} maxLength={254} type="email" autoComplete="email" placeholder="name@company.com" />{error('email')}
      <div className="trap" aria-hidden="true"><label htmlFor="website">Website</label><input {...field('website')} tabIndex={-1} autoComplete="off" /></div>
      <p className="err" role="alert">{state === 'failed' && <>That didn’t send. Try again, or <a href={asEmail(PLAN, toPlanLead(v))} onClick={() => track('review_email_fallback')}>email it to founders@gounbusy.com</a>.</>}</p>
      <noscript><p className="err">This form needs JavaScript. You can email us at founders@gounbusy.com instead.</p></noscript>
      <button className="btn" type="submit" disabled={state === 'loading'} aria-disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : `Send me my ${PLAN}`}</button>
      <p className="next">Free, by email, within one business day. We won’t call you or add you to a mailing list.</p>
    </form>
  );
}
