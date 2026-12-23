import Link from 'next/link';
import { CALL, faq } from '@/content/pages/copy';
import { Ask } from './Ask';
import { Cost } from './Cost';
import { Demo } from './Demo';
import { SamplePlan } from './Plan';
import { PlanButton } from './PlanButton';
import { Services } from './Services';
import { Trades } from './Trades';

const short = faq.filter(({ home }) => home);
const faqData = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: short.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
};

export const Home = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
    <Ask />
    <Demo />
    <Trades />
    <Services />
    <Cost />
    <section className="split people">
      <h2>You talk to the two people who build it</h2>
      <div className="prose">
        <p>UnBusy is two people in Winter Park, Florida. Whoever answers your first call builds your tool and answers your email after.</p>
        <p>Around Central Florida, we come to your office. Anywhere else in the US, we work over a screen share.</p>
        <p><Link href="/about">More about us</Link></p>
      </div>
    </section>
    <section className="split" id="questions">
      <h2>Before you ask</h2>
      <div>{short.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>
    <section className="split plan" id="talk">
      <div>
        <h2>What would you do with your evenings back?</h2>
        <p className="lead">Tell us what’s in the way. Within one business day, we’ll email you a plan like this one. It’s free, and if AI won’t help, it’ll say so.</p>
        <div className="links"><PlanButton /><Link href="/chat">Or book a free {CALL}</Link></div>
      </div>
      <SamplePlan />
    </section>
  </>
);
