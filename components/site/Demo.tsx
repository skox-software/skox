'use client';
import { useEffect, useRef, useState } from 'react';
import { cases as samples } from '@/content/pages/demo';

/** The button that was pressed is gone, so the reader's place moves to what replaced it. */
const takeFocus = (el: HTMLElement | null) => el?.focus({ preventScroll: true });

/** A messy note on the left becomes finished work on the right, one line at a time. */
export function Demo({ cases = samples, title = 'Messy work goes in. Finished work comes out.' }) {
  const result = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState({ which: 0, id: 0 });
  const [step, setStep] = useState(0);
  const [seen, setSeen] = useState(false);
  const [approved, setApproved] = useState(false);
  const job = cases[run.which], last = job.rows.length + 1;

  /* Watches the finished paper, not the note: on a phone it sits below the note, and used to fill in before anyone got to it. */
  useEffect(() => {
    if (seen) return;
    const watch = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setSeen(true); watch.disconnect(); } }, { rootMargin: '0px 0px -35% 0px' });
    watch.observe(result.current!);
    return () => watch.disconnect();
  }, [seen]);
  useEffect(() => {
    if (!seen) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setInterval(() => setStep((n) => { if (still || n >= last) clearInterval(timer); return still ? last : Math.min(last, n + 1); }), still ? 0 : 950);
    return () => clearInterval(timer);
  }, [seen, run, last]);

  const on = (id: string) => { const row = job.rows.findIndex((r) => r.id === id); return step > (row < 0 ? job.rows.length : row) ? 'on' : ''; };

  return (
    <section id="demo">
      <div className="demo-head">
        <h2>{title}</h2>
        <div className="tabs" role="group" aria-label="Pick an example">{cases.map((c, i) => (
          <button key={c.tab} type="button" aria-pressed={i === run.which} onClick={() => { setSeen(false); setApproved(false); setStep(0); setRun({ which: i, id: run.id + 1 }); }}>{c.tab}</button>
        ))}</div>
      </div>
      <div className="papers">
        <div className="paper">
          <small>{job.from}</small><h3>{job.subject}</h3>
          <p className="note">{job.note.map((part, i) => typeof part === 'string' ? part : <mark key={`${run.id}-${i}`} className={on(part[0])}>{part[1]}</mark>)}</p>
        </div>
        <div className="paper" ref={result}>
          <small>What the tool made</small><h3>{job.made}</h3>
          <ul className="made">{job.rows.map((r) => <li key={r.id} className={`${on(r.id)}${r.flag ? ' flag' : ''}`}><b>{r.label}</b><span>{r.value}</span>{r.note && <small>{r.note}</small>}</li>)}</ul>
          <p className={`sum ${step >= last ? 'on' : ''}`}><span>{job.sum[0]}</span><span>{job.sum[1]}</span></p>
          <div className="okay" role="status">
            {approved ? <p className="done" tabIndex={-1} ref={takeFocus}>{job.done}</p> : <><p>{job.ask}</p><button className="btn" type="button" onClick={() => { setSeen(true); setStep(last); setApproved(true); }}>{job.button}</button></>}
          </div>
        </div>
      </div>
      <p className="quiet aside">Made-up businesses, to show what we could build for you.</p>
    </section>
  );
}
