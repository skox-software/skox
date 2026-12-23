'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { asEmail, sendChat, type ChatRequest } from '@/lib/site/chat';
import { seenHeadline } from '@/lib/site/headline';
import { readNotes, saveNotes } from '@/lib/site/notes';
import { identify, track } from '@/lib/track';

const TIMES = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM'];
const HOLIDAYS = ['12-25', '1-1'];
const blank: ChatRequest = { name: '', email: '', phone: '', day: '', time: '', about: '', work: '', website: '' };
const checks = {
  name: (v: string) => (v.trim() ? '' : 'Add your name so we know who to ask for.'),
  email: (v: string) => (/^\S+@\S+\.\S+$/.test(v.trim()) ? '' : 'Add an email address we can reply to, like name@company.com.'),
  phone: (v: string) => (v.replace(/\D/g, '').length >= 10 ? '' : 'Add a phone number with its area code.'),
};
type Checked = keyof typeof checks;

/** The next five working days after today, by the visitor's clock. */
function nextDays() {
  const days: Date[] = [], d = new Date();
  while (days.length < 5) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() % 6 && !HOLIDAYS.includes(`${d.getMonth() + 1}-${d.getDate()}`)) days.push(new Date(d));
  }
  return days;
}
const write = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-US', o);

export function ChatForm() {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const started = useRef(false);
  const [v, setV] = useState(blank);
  const [days, setDays] = useState<Date[]>([]);
  const [notes, setNotes] = useState({ topic: '', cost: '' });
  const [tried, setTried] = useState(false);
  const [state, setState] = useState<'ready' | 'sending' | 'failed'>('ready');

  useEffect(() => {
    const read = () => { const { topic, cost, work } = readNotes(); setNotes({ topic, cost }); if (work) setV((old) => ({ ...old, work })); };
    const first = requestAnimationFrame(() => { setDays(nextDays()); read(); }); // the visitor's clock, so never rendered on the server
    addEventListener('unbusy-notes', read);
    return () => { cancelAnimationFrame(first); removeEventListener('unbusy-notes', read); };
  }, []);

  const { topic, cost } = notes;
  const about = topic ? `${topic}${cost ? `, and the ${cost} a year it costs you` : ''}` : cost ? `what’s costing you ${cost} a year` : '';
  const missing = [!v.day && 'a day', !v.time && 'a time'].filter(Boolean).join(' and ');
  const set = (patch: Partial<ChatRequest>) => setV((old) => ({ ...old, ...patch }));
  const field = (id: Checked | 'work' | 'website') => ({ id, name: id, value: v[id], onChange: (e: { target: { value: string } }) => set({ [id]: e.target.value }) });
  const checked = (id: Checked) => ({ ...field(id), required: true, 'aria-invalid': tried && Boolean(checks[id](v[id])), 'aria-describedby': `${id}-error` });
  const error = (id: Checked) => <p className="err" id={`${id}-error`}>{tried && checks[id](v[id])}</p>;

  function start() {
    if (started.current) return;
    started.current = true;
    track('review_form_started', { page: location.pathname });
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setTried(true);
    const bad = !v.day ? '[name=day]' : !v.time ? '[name=time]' : (Object.keys(checks) as Checked[]).filter((id) => checks[id](v[id])).map((id) => `#${id}`)[0];
    if (bad) { track('review_form_invalid', { fields: bad }); form.current?.querySelector<HTMLInputElement>(bad)?.focus(); return; }
    setState('sending');
    if (!(await sendChat({ ...v, about }).catch(() => false))) { track('review_request_failed', { from: 'chat' }); setState('failed'); return; }
    identify(v.email);
    track('review_request', { from: 'chat', industry: 'unspecified', headline: seenHeadline() || 'none' });
    saveNotes({ work: '', topic: '', cost: '', when: `${v.day} at ${v.time} Eastern` });
    router.push('/review/booked');
  }

  return (
    <form ref={form} method="post" action="/api/contact" onSubmit={submit} onFocusCapture={start} data-clarity-mask="true" noValidate>
      {about && <p className="carried"><span>We’ll talk about {about}.</span><button type="button" onClick={() => saveNotes({ topic: '', cost: '' })}>Remove</button></p>}
      <fieldset aria-describedby="slot-error"><legend>Pick a day</legend><div className="picks days">{days.map((d) => {
        const full = write(d, { weekday: 'long', month: 'long', day: 'numeric' });
        return <label key={full}><input type="radio" name="day" aria-label={full} checked={v.day === full} onChange={() => set({ day: full })} /><span><small>{write(d, { weekday: 'short' })}</small> <b>{d.getDate()}</b></span></label>;
      })}</div></fieldset>
      <fieldset aria-describedby="slot-error"><legend>Pick a time <span>(Eastern)</span></legend><div className="picks times">{TIMES.map((t) => (
        <label key={t}><input type="radio" name="time" checked={v.time === t} onChange={() => set({ time: t })} /><span>{t}</span></label>
      ))}</div></fieldset>
      <p className="err" id="slot-error">{tried && missing ? `Pick ${missing} for the call.` : ''}</p>
      <label htmlFor="name">Your name</label><input {...checked('name')} autoComplete="name" />{error('name')}
      <label htmlFor="email">Email</label><input {...checked('email')} type="email" autoComplete="email" />{error('email')}
      <label htmlFor="phone">Phone number to call</label><input {...checked('phone')} type="tel" autoComplete="tel" />{error('phone')}
      <label htmlFor="work">What’s going on? <span className="optional">(optional)</span></label><textarea {...field('work')} rows={3} placeholder="“Not sure” is fine" />
      <div className="trap" aria-hidden="true"><label htmlFor="website">Website</label><input {...field('website')} tabIndex={-1} autoComplete="off" /></div>
      <button className="btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Ask for this time'}</button>
      <p className="next">We’ll email you within one business day to confirm. There’s nothing to pay or prepare.</p>
      <p className="err" role="alert">{state === 'failed' && <>That didn’t send. Try again, or <a href={asEmail({ ...v, about })} onClick={() => track('review_email_fallback')}>email it to us</a>.</>}</p>
    </form>
  );
}
