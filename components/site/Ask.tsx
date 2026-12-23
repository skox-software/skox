'use client';
import { useEffect, useState, useSyncExternalStore, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { examples, problems } from '@/content/pages/copy';
import { Dots } from './Dots';
import { headlines, headlineScript, pickHeadline, showHeadline } from '@/lib/site/headline';
import { saveNotes } from '@/lib/site/notes';
import { track } from '@/lib/track';

/** Only on private previews: step through the headlines being tested. Visitors never see it. */
const onPreview = () => /(^localhost|\.vercel\.app)$/.test(location.hostname);

/** The opening question. Whatever is typed goes with the visitor into the booking form. */
export function Ask() {
  const router = useRouter();
  const [text, setText] = useState('');
  const [example, setExample] = useState(0);
  const [headline, setHeadline] = useState(pickHeadline);
  const preview = useSyncExternalStore(() => () => {}, onPreview, () => false);
  const picked = problems.find((p) => p.say === text);

  useEffect(() => {
    if (text || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setExample((n) => (n + 1) % examples.length), 3200);
    return () => clearInterval(timer);
  }, [text]);

  useEffect(() => { track('headline_seen', { headline: pickHeadline() }); }, []);

  function next() {
    const to = headlines[(headlines.indexOf(headline) + 1) % headlines.length];
    showHeadline(to);
    setHeadline(to);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    saveNotes({ work: text.trim(), topic: '', cost: '' });
    track('question_asked', { from: picked?.chip ?? (text.trim() ? 'own words' : 'blank') });
    router.push('/chat');
  }

  return (
    <section className="ask">
      <Dots calm={text.trim() !== ''} />
      <h1 id="headline" suppressHydrationWarning>{headline}</h1>
      {/* Sets this visitor's headline before the page paints. React runs it on the server only: see preventing-flash-before-hydration in the Next docs. */}
      <script type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: headlineScript('headline') }} />
      <p>You didn’t start a business to miss dinner. Tell us what’s eating your nights and weekends. We build AI tools that take it off your plate, for a fixed price.</p>
      <form className="box" action="/chat" onSubmit={submit} data-clarity-mask="true">
        <textarea id="ask" aria-label="What’s eating your time?" value={text} placeholder={examples[example]} onChange={(e) => setText(e.target.value)} />
        <footer>
          <p role="status">{picked ? <><b>Where we’d start:</b> {picked.look}</> : 'A free 20-minute Get It Done call. If we can’t help, we say so.'}</p>
          <button className="btn" type="submit">Talk it through with us</button>
        </footer>
      </form>
      <div className="chips" role="group" aria-label="Common problems">{problems.map((p) => (
        <button key={p.chip} type="button" aria-pressed={p === picked} onClick={() => setText(p === picked ? '' : p.say)}>{p.chip}</button>
      ))}</div>
      {preview && <button className="btn switch" type="button" onClick={next}>Headline {headlines.indexOf(headline) + 1} of {headlines.length}. See the next one</button>}
    </section>
  );
}
