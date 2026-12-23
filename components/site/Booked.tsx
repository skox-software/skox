'use client';
import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { readNotes } from '@/lib/site/notes';

export function Booked() {
  const when = useSyncExternalStore(() => () => {}, () => readNotes().when, () => '');
  return (
    <section className="pagehead">
      <h1>Got it.</h1>
      <p className="lead">{when ? `You asked for ${when}.` : 'We have your request.'} We’ll confirm by email within one business day. Nothing to prepare.</p>
      <div className="links"><Link className="btn" href="/services/tools">See what we build while you wait</Link></div>
    </section>
  );
}
