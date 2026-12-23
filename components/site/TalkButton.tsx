'use client';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { saveNotes } from '@/lib/site/notes';

/** Opens the chat page with what they were reading about already filled in. */
export const TalkButton = ({ topic, children }: { topic: string; children: ReactNode }) => <Link className="btn" href="/chat" onClick={() => saveNotes({ topic })}>{children}</Link>;
