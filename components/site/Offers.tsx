import Link from 'next/link';
import { CALL, FIRST_YEAR, included, usd } from '@/content/pages/copy';

export const Offers = () => (
  <>
    <ul className="offers">
      <li><h3>{CALL}</h3><p>Twenty minutes by phone, about any problem in your business. If we can’t help, we say so.</p><strong>$0</strong></li>
      <li><h3><Link href="/services/review">The review</Link></h3><p>We watch the work, then hand you a written plan of what to fix and what it’s worth. Comes off the price of a build.</p><strong>$500</strong></li>
      <li><h3><Link href="/services/tools">Build one job</Link></h3><p>Half to start, half when the tool does the job. The finish date goes in the contract.</p><strong><small>from</small> $3,500</strong></li>
      <li className="with"><h3>Plus upkeep, with every build</h3><p>We watch it, fix what breaks, and rerun past mistakes before we change anything. Starts when the tool does the job.</p><strong><small>from</small> $500<small>a month</small></strong></li>
    </ul>
    <p className="total-line">A build plus its first year of upkeep starts at {usd(FIRST_YEAR)}.</p>
  </>
);

export const Included = () => (
  <section id="included">
    <h2>What’s included</h2>
    <div className="three">{included.map(({ title, items }) => <div key={title}><h3>{title}</h3><ul>{items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}</div>
    <p className="quiet aside">If something could go either way, we tell you which it is and give you a price before we do any work.</p>
  </section>
);
