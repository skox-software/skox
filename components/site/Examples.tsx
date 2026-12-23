'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { builds, toolPrice, training } from '@/content/pages/copy';
import { jobs } from '@/content/pages/jobs';
import { saveNotes } from '@/lib/site/notes';
import { Sheet } from './Sheets';
import { Closing, PageHead } from './Shell';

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
      <PageHead title="What we build">Five kinds of tool, and a half day of training for your team. Yours doesn’t have to be on the list.</PageHead>
      <section className="services">
        {[...builds, training].map((b) => (
          <article key={b.slug} id={b.slug}>
            <div>
              <h2>{b.name}</h2>
              <p className="lead">{b.text}</p>
              <dl><dt>What you give us</dt><dd>{b.give}</dd><dt>{b === training ? 'What we cover' : 'What you still check'}</dt><dd>{b.check}</dd></dl>
              <Link className="btn" href="/chat" onClick={() => saveNotes({ topic: `“${b.name}”` })}>Talk about this one</Link>
            </div>
            <Sheet slug={b.slug} />
          </article>
        ))}
        <p className="total-line">{toolPrice}</p>
        <div className="links"><Link href="/pricing">See all prices</Link></div>
        <p className="quiet aside">The sheets show made-up details.</p>
      </section>
      <section className="sounds" id="by-business">
        <h2>By kind of business</h2>
        <div>{jobs.map((j) => (
          <details key={j.slug} id={j.slug} open={open === j.slug} onToggle={(e) => { if (e.currentTarget.open) setOpen(j.slug); else setOpen((o) => (o === j.slug ? '' : o)); }}>
            <summary>{j.trade}<small>{j.title}</small></summary>
            <div className="job">
              <List title="What comes in" items={j.comesIn} />
              <List title="What the tool does" items={j.steps} />
              <List title="What stays with your team" items={j.stays} />
              <Link className="btn" href="/chat" onClick={() => saveNotes({ topic: `something like “${j.title}”` })}>Talk about a job like this</Link>
            </div>
          </details>
        ))}</div>
        <p className="quiet aside">The surveying tool is in use today. The others are examples of what we could build, not past work.</p>
      </section>
      <Closing title="Got something odder?" line="Good. Bring it to the chat and we’ll think it through together." />
    </>
  );
}
