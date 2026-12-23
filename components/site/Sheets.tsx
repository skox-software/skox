import type { ReactNode } from 'react';
import { office, SHEET, usd } from '@/content/pages/copy';

/** One made-up sample per offer, on the same white paper as the live examples. Blue is what needs a person. */
const week = [['Mon', 5200], ['Tue', 7900], ['Wed', 4100], ['Thu', 8600], ['Fri', 5600]] as const; // adds up to $31,400

const sheets: Record<string, ReactNode> = {
  review: <>
    <b>What it costs you a year</b>
    <ul className="lines">{office.slice(0, 4).map((o, i) => <li key={o.job} className={i ? undefined : 'you'}>{o.job}<span>{i ? '' : 'Fix first, '}{usd(o.sheets * SHEET)}</span></li>)}</ul>
  </>,
  paperwork: <>
    <b>114 Oak Street</b>
    <ul className="lines"><li>Signed contract</li><li>City permit</li><li>Invoice 2207</li><li className="you">Scan 0412<span>Which job?</span></li></ul>
  </>,
  quotes: <>
    <b>Quote for a new deck</b>
    <ul className="lines"><li>Deck boards, 340 sq ft<span>$4,080</span></li><li>Railing, 42 ft<span>$1,890</span></li><li className="you">Stairs<span>How many steps?</span></li></ul>
    <p className="sheet-sum">So far<span>$5,970</span></p>
  </>,
  typing: <>
    <p className="sheet-quote">“Hi, can we get <mark>40 boxes</mark> by <mark>Friday</mark>? PO is <mark>8813</mark>.”</p>
    <ul className="lines"><li>Quantity<span>40 boxes</span></li><li>Ship by<span>Friday</span></li><li>PO number<span>8813</span></li></ul>
  </>,
  answers: <>
    <p className="sheet-ask">Do we charge for a second site visit?</p>
    <p className="sheet-quote">Yes. The first is free, and each one after that is $85.</p>
    <p className="sheet-from">From your price list, page 3</p>
  </>,
  numbers: <>
    <b>Billed this week</b>
    <p className="sheet-big">$31,400</p>
    <ul className="bars">{week.map(([day, n]) => <li key={day}><i style={{ height: `${n / 110}%` }} />{day}</li>)}</ul>
  </>,
  training: <>
    <b>Your half day</b>
    <ul className="lines"><li>Bring a task you dislike<span>9:00</span></li><li>Work through it together<span>9:30</span></li><li>Build your own version<span>11:00</span></li><li>Take it back to work<span>12:30</span></li></ul>
  </>,
};

export const Sheet = ({ slug, read }: { slug: string; read?: boolean }) => <div className={`sheet sheet-${slug}`} aria-hidden={!read}>{sheets[slug]}</div>;
