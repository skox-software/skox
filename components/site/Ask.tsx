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
  const picked = problems.find((p) => p.say === text);

  useEffect(() => {
    if (text || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setExample((n) => (n + 1) % examples.length), 3200);
    return () => clearInterval(timer);
  }, [text]);

  function submit(e: FormEvent) {
    e.preventDefault();
    saveNotes({ work: text.trim(), topic: '', cost: '' });
    track('question_asked', { from: picked?.chip ?? (text.trim() ? 'own words' : 'blank') });
    router.push('/chat');
  }

  return (
    <section className="ask">
      <Dots calm={text.trim() !== ''} />
      <h1><label htmlFor="ask">What’s keeping you late?</label></h1>
      <p>You didn’t start a business to miss dinner. Tell us what’s eating your nights and weekends. We’ll think it through with you, then build an AI tool to take it on, for a fixed price.</p>
      <form className="box" action="/chat" onSubmit={submit} data-clarity-mask="true">
        <textarea id="ask" value={text} placeholder={examples[example]} onChange={(e) => setText(e.target.value)} />
        <footer>
          <p role="status">{picked ? <><b>Where we’d start:</b> {picked.look}</> : 'A free 20-minute Get It Done call. If we can’t help, we say so.'}</p>
          <button className="btn" type="submit">Talk it through with us</button>
        </footer>
      </form>
      <div className="chips" role="group" aria-label="Common problems">{problems.map((p) => (
        <button key={p.chip} type="button" aria-pressed={p === picked} onClick={() => setText(p === picked ? '' : p.say)}>{p.chip}</button>
      ))}</div>
    </section>
  );
}
