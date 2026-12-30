'use client';
import { useEffect, useState } from 'react';
import { jobs, type Job } from '@/content/pages/jobs';
import { Closing, PageHead } from './Shell';
import { TalkButton } from './TalkButton';

const List = ({ title, items }: { title: string; items: string[] }) => <div><h3>{title}</h3><ul>{items.map((i) => <li key={i}>{i}</li>)}</ul></div>;

/** What goes in, what the tool does and what a person keeps. Also used on /isp. */
export const JobDetail = ({ job, topic }: { job: Job; topic: string }) => (
  <div className="job">
    <List title="What comes in" items={job.comesIn} />
    <List title="What the tool does" items={job.steps} />
    <List title="What stays with your team" items={job.stays} />
    <TalkButton topic={topic}>Talk about a job like this</TalkButton>
  </div>
);

/** Opening one closes the one above it, which can carry the new one off the top of a phone. */
const bringBack = (el: HTMLElement) => requestAnimationFrame(() => requestAnimationFrame(() => { if (el.getBoundingClientRect().top < 80) el.scrollIntoView(); }));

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
          <details key={j.slug} id={j.slug} open={open === j.slug} onToggle={(e) => { const el = e.currentTarget; if (el.open) { setOpen(j.slug); bringBack(el); } else setOpen((o) => (o === j.slug ? '' : o)); }}>
            <summary><h2>{j.trade}</h2><small>{j.title}</small></summary>
            <JobDetail job={j} topic={`something like “${j.title}”`} />
          </details>
        ))}</div>
        <p className="quiet aside">The surveying tool is in use today. The others are examples of what we could build, not past work.</p>
      </section>
      <Closing title="Got something odder?" line="Good. Bring it to the call and we’ll think it through together." />
    </>
  );
}
