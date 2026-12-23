'use client';
import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { examples, problems } from '@/content/pages/copy';
import { Dots } from './Dots';
import { saveNotes } from '@/lib/site/notes';
import { track } from '@/lib/track';

/** The opening question. Whatever is typed goes with the visitor into the booking form. */
export function Ask() {
  const router = useRouter();
  const [text, setText] = useState('');
  const [example, setExample] = useState(0);
  const [still, setStill] = useState(false);
  const picked = problems.find((p) => p.say === text);

  useEffect(() => {
    if (still || text || example === examples.length - 1 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => setExample(example + 1), 1600); // once through, done inside five seconds
    return () => clearTimeout(timer);
  }, [text, still, example]);

  function submit(e: FormEvent) {
    e.preventDefault();
    saveNotes({ work: text.trim(), topic: '', cost: '', hours: '' });
    track('question_asked', { from: picked?.chip ?? (text.trim() ? 'own words' : 'blank') });
    router.push('/plan');
  }

  return (
    <section className="ask">
      <Dots calm={text.trim() !== ''} />
      <h1><label htmlFor="ask">What’s holding your business back?</label></h1>
      <p className="back">Get your time back.</p>
      <p>Tell us what’s eating your nights and weekends. We build AI tools for small businesses that take it off your plate, for a fixed price.</p>
      <form className="box" action="/plan" onSubmit={submit} data-clarity-mask="true">
        <textarea id="ask" value={text} maxLength={3000} placeholder={examples[example]} onFocus={() => setStill(true)} onChange={(e) => setText(e.target.value)} />
        <footer>
          <p role="status">{picked ? <><b>Where we’d start:</b> {picked.look}</> : 'We’ll email you a free plan to get it back. No call needed.'}</p>
          <button className="btn" type="submit">Get my free plan</button>
        </footer>
      </form>
      <div className="chips" role="group" aria-label="Common problems">{problems.map((p) => (
        <button key={p.chip} type="button" aria-pressed={p === picked} onClick={() => setText(p === picked ? '' : p.say)}>{p.chip}</button>
      ))}</div>
    </section>
  );
}
