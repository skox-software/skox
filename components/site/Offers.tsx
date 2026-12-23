import Link from 'next/link';
import { BUILD, CALL, FIRST_YEAR, TRAINING, UPKEEP, included, usd } from '@/content/pages/copy';
import { BookButton } from './Shell';

/** The build first, with what it takes to start and what waits until it works. The full first year sits in the same panel, never further down. */
export const Offers = () => (
  <>
    <div className="buy">
      <div className="buy-top">
        <div>
          <h2>One job off your plate</h2>
          <p>Pick the job you’re tired of doing. We build the AI tool that does it, inside the software you already use. You approve the work.</p>
        </div>
        <p className="buy-price"><strong><small>from</small> {usd(BUILD)}</strong><span>to build it, plus upkeep from {usd(UPKEEP)} a month</span></p>
      </div>
      <ol className="pay">
        <li><h3>To start</h3><strong><small>from</small> {usd(BUILD / 2)}</strong><p>The job, the price and the finish date are in the contract before you pay.</p></li>
        <li><h3>When the tool does the job</h3><strong><small>from</small> {usd(BUILD / 2)}</strong><p>If it doesn’t do the job, you don’t pay this half. The monthly upkeep starts now too, not before.</p></li>
      </ol>
      <p className="buy-year">A build plus its first year of upkeep starts at {usd(FIRST_YEAR)}. Upkeep comes with every build.</p>
      <div className="links"><BookButton /><Link href="/services/tools">See what we can build</Link></div>
    </div>
    <h2 className="smaller">Not ready for a build?</h2>
    <ul className="offers">
      <li><h3><Link href="/services/training">Train your team</Link></h3><p>A half day of using AI on your team’s own tasks. Everyone leaves with one thing that works.</p><strong><small>from</small> {usd(TRAINING)}</strong></li>
      <li><h3><Link href="/services/review">The review</Link></h3><p>We watch the work, then hand you a written plan of what to fix and what it’s worth. Comes off the price of a build.</p><strong>$500</strong></li>
      <li><h3><Link href="/chat">{CALL}</Link></h3><p>Twenty minutes by phone, about any problem in your business. If we can’t help, we say so.</p><strong>Free</strong></li>
    </ul>
  </>
);

export const Included = () => (
  <section id="included">
    <h2>What’s included</h2>
    <div className="three">{included.map(({ title, items }) => <div key={title}><h3>{title}</h3><ul>{items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}</div>
    <p className="quiet aside">If something could go either way, we tell you which it is and give you a price before we do any work.</p>
  </section>
);
