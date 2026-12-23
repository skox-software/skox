'use client';
import { useEffect, useState } from 'react';
import { jobs } from '@/content/pages/jobs';
import { Closing, PageHead } from './Shell';
import { TalkButton } from './TalkButton';

const List = ({ title, items }: { title: string; items: string[] }) => <div><h4>{title}</h4><ul>{items.map((i) => <li key={i}>{i}</li>)}</ul></div>;

export function Examples() {
  /* Old industry pages link here with their name after the #. */
  const [open, setOpen] = useState('');
  useEffect(() => {
    const go = () => { const slug = location.hash.slice(1); if (jobs.some((j) => j.slug === slug)) { setOpen(slug); requestAnimationFrame(() => document.getElementById(slug)?.scrollIntoView()); } };
    go(); addEventListener('hashchange', go);
    return () => removeEventListener('hashchange', go);
  }, []);
  return (
    <>
      <PageHead title="Examples by kind of business">Nine ways a tool could look in a real office. Yours doesn’t have to be on the list.</PageHead>
      <section className="sounds">
        <div>{jobs.map((j) => (
          <details key={j.slug} id={j.slug} open={open === j.slug} onToggle={(e) => { if (e.currentTarget.open) setOpen(j.slug); else setOpen((o) => (o === j.slug ? '' : o)); }}>
            <summary>{j.trade}<small>{j.title}</small></summary>
            <div className="job">
              <List title="What comes in" items={j.comesIn} />
              <List title="What the tool does" items={j.steps} />
              <List title="What stays with your team" items={j.stays} />
              <TalkButton topic={`something like “${j.title}”`}>Talk about a job like this</TalkButton>
            </div>
          </details>
        ))}</div>
        <p className="quiet aside">The surveying tool is in use today. The others are examples of what we could build, not past work.</p>
      </section>
      <Closing title="Got something odder?" line="Good. Bring it to the call and we’ll think it through together." />
    </>
  );
}
