'use client';
import { useState } from 'react';
import { FIRST_YEAR, UPKEEP, usd } from '@/content/pages/copy';
import { PlanButton } from './PlanButton';

const START = { homes: '15', bill: '70' };
const amount = (text: string) => Math.max(0, Number(text) || 0);
const capped = (text: string, max: number) => (Number(text) > max ? String(max) : text.slice(0, 5));
const verdict = (year: number) => !year ? 'Fill in both numbers to see yours.'
  : year >= FIRST_YEAR ? `A build plus its first year of upkeep starts at ${usd(FIRST_YEAR)}. If you can bill them all, that could cover it.`
  : year >= UPKEEP * 12 ? `Borderline. A build plus its first year of upkeep starts at ${usd(FIRST_YEAR)}, which is more than you’d get back that year.`
  : 'Don’t buy a tool for this one. Compare the two lists by hand once, and fix what you find.';

/** What customers who are online but not billed add up to. The starting numbers are only an example, and the page says so. */
export function Unbilled() {
  const [homes, setHomes] = useState(START.homes), [bill, setBill] = useState(START.bill);
  const year = amount(homes) * amount(bill) * 12, text = usd(year);
  const theirs = homes !== START.homes || bill !== START.bill;
  return (
    <section id="cost" className="cost">
      <div>
        <h2>What’s slipping past your bills?</h2>
        <p className="lead">These numbers are only an example. Change them to yours.</p>
        <p className="sentence">Say <label><span className="sr">Customers online with no bill</span><input type="number" inputMode="numeric" min="0" max="9999" value={homes} onChange={(e) => setHomes(capped(e.target.value, 9999))} /></label> customers are online with no bill, at <label>$<span className="sr">Monthly price in dollars</span><input type="number" inputMode="decimal" min="0" max="500" value={bill} onChange={(e) => setBill(capped(e.target.value, 500))} /></label> a month.</p>
      </div>
      <div>
        {year > 0 && <p className="total"><output style={{ fontSize: `min(${(150 / text.length).toFixed(1)}cqi, 200px)` }}>{text}</output><span>a year you never see</span></p>}
        <p className="verdict" role="status">{verdict(year)}</p>
        {year >= UPKEEP * 12 && <PlanButton note={{ work: `I’d like to find customers who are online but not on a bill.${theirs ? ` My guess is ${amount(homes)} of them at $${amount(bill)} a month.` : ''}` }} />}
        <p className="quiet aside">Don’t know your number? Most of the work is finding it. Tell us which systems hold the two lists and we’ll start there.</p>
      </div>
    </section>
  );
}
