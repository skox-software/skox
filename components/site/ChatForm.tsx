'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { CALL } from '@/content/pages/copy';
import { asEmail, sendLead, toLead, typedEarly, type ChatRequest } from '@/lib/site/chat';
import { EMAIL } from '@/lib/leads';
import { callDays } from '@/lib/site/days';
import { readNotes, saveNotes } from '@/lib/site/notes';
import { identify, track } from '@/lib/track';

const TIMES = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM'];
const blank: ChatRequest = { name: '', email: '', phone: '', day: '', time: '', about: '', work: '', website: '' };
const checks = {
  name: (v: string) => (v.trim() ? '' : 'Add your name so we know who to ask for.'),
  email: (v: string) => (EMAIL.test(v.trim()) ? '' : 'Add an email address we can reply to, like name@company.com.'),
  phone: (v: string) => (v.replace(/\D/g, '').length >= 10 ? '' : 'Add a phone number with its area code.'),
};
type Checked = keyof typeof checks;

const write = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-US', o);
const full = (d: Date) => write(d, { weekday: 'long', month: 'long', day: 'numeric' });

export function ChatForm() {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const started = useRef(false);
  const [v, setV] = useState(blank);
  const [days, setDays] = useState<Date[]>([]);
  const [notes, setNotes] = useState({ topic: '', cost: '' });
  const [next, setNext] = useState(false);
  const [tried, setTried] = useState({ slot: false, details: false });
  const [state, setState] = useState<'loading' | 'ready' | 'sending' | 'failed'>('loading');

  useEffect(() => {
    const read = () => { const { topic, cost, work } = readNotes(); setNotes({ topic, cost }); if (work) setV((old) => ({ ...old, work })); };
    /* A page left open overnight still offers days we can confirm in time. */
    const fresh = () => { const next = callDays(); setDays(next); setV((old) => (next.some((d) => full(d) === old.day) ? old : { ...old, day: '' })); };
    const first = requestAnimationFrame(() => { // the visitor's clock, so never rendered on the server
      fresh(); read(); setV((old) => ({ ...old, ...typedEarly(form.current) })); setState('ready');
    });
    addEventListener('focus', fresh);
    addEventListener('unbusy-notes', read);
    return () => { cancelAnimationFrame(first); removeEventListener('focus', fresh); removeEventListener('unbusy-notes', read); };
  }, []);

  const details = next && Boolean(v.day && v.time); // a day that has gone stale brings the first step back
  useEffect(() => { if (details) form.current?.querySelector<HTMLInputElement>('#name')?.focus(); }, [details]);

  const { topic, cost } = notes;
  const about = topic ? `${topic}${cost ? `, and the ${cost} a year it costs you` : ''}` : cost ? `what’s costing you ${cost} a year` : '';
  const missing = [!v.day && 'a day', !v.time && 'a time'].filter(Boolean).join(' and ');
  const set = (patch: Partial<ChatRequest>) => setV((old) => ({ ...old, ...patch }));
  const field = (id: Checked | 'work' | 'website') => ({ id, name: id, value: v[id], onChange: (e: { target: { value: string } }) => set({ [id]: e.target.value }) });
  const checked = (id: Checked) => ({ ...field(id), required: true, 'aria-invalid': tried.details && Boolean(checks[id](v[id])), 'aria-describedby': `${id}-error` });
  const error = (id: Checked) => <p className="err" id={`${id}-error`}>{tried.details && checks[id](v[id])}</p>;

  function start() {
    if (started.current) return;
    started.current = true;
    track('review_form_started', { page: location.pathname });
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (state === 'sending') return;
    if (!details) {
      const open = !v.day ? '[name=day]' : !v.time ? '[name=time]' : '';
      setTried({ slot: Boolean(open), details: false });
      setNext(!open);
      if (open) { track('review_form_invalid', { fields: open }); form.current?.querySelector<HTMLInputElement>(open)?.focus(); }
      return;
    }
    setTried({ slot: false, details: true });
    const bad = (Object.keys(checks) as Checked[]).filter((id) => checks[id](v[id])).map((id) => `#${id}`)[0];
    if (bad) { track('review_form_invalid', { fields: bad }); form.current?.querySelector<HTMLInputElement>(bad)?.focus(); return; }
    setState('sending');
    if (!(await sendLead(toLead({ ...v, about })).catch(() => false))) { track('review_request_failed', { from: 'chat' }); setState('failed'); return; }
    identify(v.email);
    track('review_request', { from: 'chat', industry: 'unspecified' });
    saveNotes({ work: '', topic: '', cost: '', when: `${v.day} at ${v.time} Eastern` });
    router.push('/review/booked');
  }

  return (
    <form ref={form} method="post" action="/api/contact" onSubmit={submit} onFocusCapture={start} data-clarity-mask="true" noValidate>
      {about && <p className="carried"><span>We’ll talk about {about}.</span><button type="button" onClick={() => saveNotes({ topic: '', cost: '' })}>Remove</button></p>}
      <div hidden={details}>
      <fieldset aria-describedby="slot-error"><legend>Pick a day</legend><div className="picks days">{days.map((d) => (
        <label key={full(d)}><input type="radio" name="day" checked={v.day === full(d)} onChange={() => set({ day: full(d) })} /><span><small>{write(d, { weekday: 'short' })}</small> <b>{d.getDate()}</b> <small>{write(d, { month: 'short' })}</small></span></label>
      ))}</div></fieldset>
      <fieldset aria-describedby="slot-error"><legend>Pick a time <span>(Eastern)</span></legend><div className="picks times">{TIMES.map((t) => (
        <label key={t}><input type="radio" name="time" checked={v.time === t} onChange={() => set({ time: t })} /><span>{t}</span></label>
      ))}</div></fieldset>
      <p className="err" id="slot-error">{tried.slot && missing ? `Pick ${missing} for the call.` : ''}</p>
      </div>
      <div hidden={!details}>
      <p className="carried"><span>{v.day} at {v.time} Eastern</span><button type="button" onClick={() => { setNext(false); requestAnimationFrame(() => form.current?.querySelector<HTMLInputElement>('[name=day]:checked')?.focus()); }}>Change</button></p>
      <label htmlFor="name">Your name</label><input {...checked('name')} maxLength={120} autoComplete="name" />{error('name')}
      <label htmlFor="email">Email</label><input {...checked('email')} maxLength={254} type="email" autoComplete="email" />{error('email')}
      <label htmlFor="phone">Phone number to call</label><input {...checked('phone')} maxLength={40} type="tel" autoComplete="tel" />{error('phone')}
      <label htmlFor="work">What’s going on? <span className="optional">(optional)</span></label><textarea {...field('work')} rows={3} maxLength={3000} placeholder="“Not sure” is fine" />
      </div>
      <div className="trap" aria-hidden="true"><label htmlFor="website">Website</label><input {...field('website')} tabIndex={-1} autoComplete="off" /></div>
      <p className="err" role="alert">{state === 'failed' && <>That didn’t send. Try again, or <a href={asEmail(CALL, toLead({ ...v, about }))} onClick={() => track('review_email_fallback')}>email it to founders@gounbusy.com</a>.</>}</p>
      <noscript><p className="err">This form needs JavaScript. You can email us at founders@gounbusy.com instead.</p></noscript>
      <button className="btn" type="submit" disabled={state === 'loading'} aria-disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : details ? 'Ask for this time' : 'Next: your details'}</button>
      <p className="next">We’ll email you within one business day to confirm. There’s nothing to pay or prepare.</p>
    </form>
  );
}
