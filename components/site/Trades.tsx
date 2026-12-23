'use client';
import { useEffect, useRef, useState } from 'react';
import { jobs, type Job } from '@/content/pages/jobs';
import { PlanButton } from './PlanButton';

const FIRST = 'contractors', WIDE = '(min-width:1000px)';
const wish = ({ title }: Job) => `I’d like help with this: ${title[0].toLowerCase()}${title.slice(1)}.`;

/** So an owner can spot their own trade. These are samples, not clients, and the line under the list says so.
    On a phone the example opens under the name. On a wide screen it sits beside the list, so one is always open. */
export function Trades() {
  const list = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState('');
  useEffect(() => {
    const wide = matchMedia(WIDE);
    const fill = () => { if (wide.matches) setOpen((o) => o || FIRST); };
    const first = requestAnimationFrame(fill);
    wide.addEventListener('change', fill);
    return () => { cancelAnimationFrame(first); wide.removeEventListener('change', fill); };
  }, []);

  function pick(slug: string) {
    const wide = matchMedia(WIDE).matches;
    setOpen(open === slug && !wide ? '' : slug);
    /* Closing the one above can carry the new one off the top of a phone. */
    if (!wide) requestAnimationFrame(() => requestAnimationFrame(() => {
      const row = list.current?.querySelector(`#trade-${slug}`)?.parentElement;
      if (row && row.getBoundingClientRect().top < 80) row.scrollIntoView();
    }));
  }

  return (
    <section id="trades">
      <h2>What could it look like in your business?</h2>
      <ul className="trades" ref={list}>{jobs.map((j) => (
        <li key={j.slug}>
          <button type="button" id={`trade-${j.slug}`} aria-expanded={open === j.slug} aria-controls={`job-${j.slug}`} onClick={() => pick(j.slug)}>{j.trade}</button>
          <div className="trade" id={`job-${j.slug}`} role="region" aria-labelledby={`trade-${j.slug}`} hidden={open !== j.slug}>
            <h3>{j.title}</h3>
            <p>What the tool does</p>
            <ol>{j.steps.map((s) => <li key={s}>{s}</li>)}<li className="you">{j.yours}</li></ol>
            <PlanButton note={{ work: wish(j), topic: '', cost: '', hours: '' }}>Get a free plan for this</PlanButton>
          </div>
        </li>
      ))}</ul>
      <p className="quiet aside">Not on the list? Bring it anyway. The surveying tool is in use today. The others are examples of what we could build, not past work.</p>
    </section>
  );
}
