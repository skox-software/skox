'use client';
import { useState } from 'react';
import Link from 'next/link';
import { FIRST_YEAR, UPKEEP, WEEKS, usd } from '@/content/pages/copy';
import { saveNotes } from '@/lib/site/notes';

const LATER_YEAR = UPKEEP * 12;
const amount = (text: string, max: number) => Math.min(max, Math.max(0, Number(text) || 0));
const verdict = (n: number) => !n ? 'Fill in both numbers to see yours.'
  : n > FIRST_YEAR ? `A build plus its first year of upkeep starts at ${usd(FIRST_YEAR)}. If the tool takes most of that work, it could pay for itself in the first year.`
  : n > LATER_YEAR ? `Borderline. A build plus its first year of upkeep starts at ${usd(FIRST_YEAR)}, so it would take more than a year to pay back.`
  : 'Keep doing this one by hand. It costs less than we would.';

export function Cost() {
  const [hours, setHours] = useState('10'), [rate, setRate] = useState('30');
  const total = amount(hours, 200) * amount(rate, 500) * WEEKS, text = usd(total);
  return (
    <section id="cost" className="cost">
      <h2>What’s it costing you?</h2>
      <p className="sentence">It takes us <label><span className="sr">Hours a week</span><input id="hours" type="number" inputMode="decimal" min="1" max="200" value={hours} onChange={(e) => setHours(e.target.value)} /></label> hours a week, and an hour of that time costs me <label>$<span className="sr">Cost of an hour in dollars</span><input id="rate" type="number" inputMode="decimal" min="1" max="500" value={rate} onChange={(e) => setRate(e.target.value)} /></label></p>
      <p className="total"><output htmlFor="hours rate" style={{ fontSize: `min(${(150 / text.length).toFixed(1)}vw, 260px)` }}>{text}</output><span>a year, every year</span></p>
      <p className="verdict" role="status">{verdict(total)}</p>
      {total > LATER_YEAR && <Link className="btn" href="/chat" onClick={() => saveNotes({ cost: text })}>Book a chat about this</Link>}
      <p className="quiet aside">Losing sales instead of hours? Tell us what happens and we’ll work out the number together.</p>
    </section>
  );
}
