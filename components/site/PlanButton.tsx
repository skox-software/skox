'use client';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { saveNotes, type Notes } from '@/lib/site/notes';

/** The main button on the home page. Opens the free plan with whatever they were looking at already filled in. */
export const PlanButton = ({ note, children = 'Get my free plan' }: { note?: Partial<Notes>; children?: ReactNode }) => (
  <Link className="btn" href="/plan" onClick={() => { if (note) saveNotes(note); }}>{children}</Link>
);
