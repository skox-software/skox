'use client';
import { useState } from 'react';
import Link from 'next/link';
import { FIRST_YEAR, UPKEEP, WEEKS, usd } from '@/content/pages/copy';
import { saveNotes } from '@/lib/site/notes';

const START = { hours: '10', rate: '30' };
const LATER_YEAR = UPKEEP * 12;
const amount = (text: string, max: number) => Math.min(max, Math.max(0, Number(text) || 0));
const verdict = (n: number) => !n ? 'Fill in both numbers to see yours.'
  : n > FIRST_YEAR ? `A build plus its first year of upkeep starts at ${usd(FIRST_YEAR)}. If the tool takes most of that work, it could pay for itself in the first year.`
  : n > LATER_YEAR ? `Borderline. A build plus its first year of upkeep starts at ${usd(FIRST_YEAR)}, so it would take more than a year to pay back.`
  : 'Keep doing this one by hand. It costs less than we would.';

export function Cost() {
  const [hours, setHours] = useState(START.hours), [rate, setRate] = useState(START.rate);
  const total = amount(hours, 200) * amount(rate, 500) * WEEKS, text = usd(total);
  const weeks = Math.round(amount(hours, 200) * WEEKS / 40), big = `${weeks} ${weeks === 1 ? 'week' : 'weeks'}`; // a full-time week is 40 hours
  const theirs = hours !== START.hours || rate !== START.rate; // our starting numbers are only an example, so they never go to the form
  return (
    <section id="cost" className="cost">
      <h2>What is it taking from you?</h2>
      <p className="lead">Change the two numbers to yours.</p>
      <p className="sentence">It takes us <label><span className="sr">Hours a week</span><input id="hours" type="number" inputMode="decimal" min="1" max="200" value={hours} onChange={(e) => setHours(e.target.value)} /></label> hours a week, and an hour of that time costs me <label>$<span className="sr">Cost of an hour in dollars</span><input id="rate" type="number" inputMode="decimal" min="1" max="500" value={rate} onChange={(e) => setRate(e.target.value)} /></label></p>
      <p className="total"><output htmlFor="hours rate" style={{ fontSize: `min(${(128 / big.length).toFixed(1)}vw, 260px)` }}>{big}</output><span>of full-time work, every year</span></p>
      <p className="total-line">That’s {text} of time. What would you do with some of it back?</p>
      <p className="verdict" role="status">{verdict(total)}</p>
      {total > LATER_YEAR && <Link className="btn" href="/chat" onClick={() => { if (theirs) saveNotes({ cost: text }); }}>Book a call about this</Link>}
      <p className="quiet aside">Losing sales instead of hours? Tell us what happens and we’ll work out the number together.</p>
    </section>
  );
}
