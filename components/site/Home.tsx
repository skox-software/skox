import Link from 'next/link';
import { faq } from '@/content/pages/copy';
import { Ask } from './Ask';
import { ChatForm } from './ChatForm';
import { Demo } from './Demo';
import { Offers } from './Offers';
import { WhatWeBuild } from './WhatWeBuild';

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
    <WhatWeBuild />
    <section id="price">
      <h2>First we look. Then we build.</h2>
      <Offers />
      <div className="links"><Link href="/pricing#review">See a sample review</Link><Link href="/pricing#included">See what’s included</Link></div>
    </section>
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
    <section className="talk split" id="talk">
      <div>
        <h2>Bring us anything</h2>
        <p className="lead">A rough idea is enough. Pick a time and we’ll call you to think it through. It’s free, and if we can’t help, we say so.</p>
      </div>
      <ChatForm />
    </section>
  </>
);
