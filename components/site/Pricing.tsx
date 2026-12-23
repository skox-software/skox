import Link from 'next/link';
import { faq } from '@/content/pages/copy';
import { Cost } from './Cost';
import { Included, Offers } from './Offers';
import { Review } from './Review';
import { BookButton, Closing, PageHead } from './Shell';

export const Pricing = () => (
  <>
    <PageHead title="Prices, up front">You know the price and the finish date before we build anything.</PageHead>
    <section>
      <Offers />
      <div className="links"><BookButton /><Link href="/pricing#cost">Check if yours is worth it</Link></div>
    </section>
    <Review />
    <Cost />
    <Included />
    <section className="split">
      <h2>Want your team better with AI?</h2>
      <div className="prose">
        <p>Training is a half day of using AI on your team’s own tasks. Everyone leaves with one thing that works. It starts at $750, and you don’t need a build to book it.</p>
        <p className="quiet">Ask about it on the free chat.</p>
      </div>
    </section>
    <section className="split">
      <h2>More questions</h2>
      <div>{faq.filter(({ home }) => !home).map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>
    <Closing title="Not sure which one you need?" line="Start with the free chat. Twenty minutes, by phone." />
  </>
);
