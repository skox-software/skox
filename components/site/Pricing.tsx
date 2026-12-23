import { faq } from '@/content/pages/copy';
import { Cost } from './Cost';
import { Included, Offers } from './Offers';
import { Closing, PageHead } from './Shell';

export const Pricing = () => (
  <>
    <PageHead title="Prices, up front">You know the price and the finish date before we build anything, and you don’t pay the second half until it works.</PageHead>
    <section className="prices"><Offers /></section>
    <Cost />
    <Included />
    <section className="split">
      <h2>More questions</h2>
      <div>{faq.filter(({ home }) => !home).map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>
    <Closing title="Not sure which one you need?" line="Start with the free Get It Done call. Twenty minutes, by phone." />
  </>
);
