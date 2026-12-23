import Link from 'next/link';
import { builds, CALL, services } from '@/content/pages/copy';
import { PlanButton } from './PlanButton';
import { Review } from './Review';
import { Sheet } from './Sheets';
import { Closing, PageHead } from './Shell';
import { TalkButton } from './TalkButton';

const [review, tools, training] = services;

/** The home page section: the build first, with the promise that goes with paying for it, then the two smaller offers. */
export const Services = () => (
  <section id="services">
    <h2>We figure it out and get it done</h2>
    <p className="lead">You want it done, and you want your time back. How it gets done is our problem.</p>
    <div className="main-offer">
      <div>
        <h3>{tools.name}</h3>
        <p>{tools.text}</p>
        <p className="price">{tools.price}</p>
        <div className="links"><PlanButton /><Link href={`/services/${tools.slug}`}>See what we could build</Link></div>
      </div>
      <Sheet slug="paperwork" />
    </div>
    <Safe />
    <OfferList items={[review, training]} />
    <p className="quiet aside">The sheet shows made-up details.</p>
  </section>
);

/** What an owner risks by saying yes, answered before they have to ask. Every line is already in the offer. */
const Safe = () => (
  <div className="promise" id="safe">
    <h3>You don’t pay the second half until it works</h3>
    <ul>
      <li><b>The job is in writing</b>We agree on what the tool has to do before we build it.</li>
      <li><b>So are the price and the date</b>Both go in the contract before you pay for a build.</li>
      <li><b>Half to start, half when it does the job</b>The monthly upkeep doesn’t start until then either.</li>
      <li><b>A person approves the work</b>Your team checks it before it goes out.</li>
    </ul>
  </div>
);

const OfferList = ({ items }: { items: typeof services }) => (
  <ul className="others">{items.map(({ slug, name, text, price }) => <li key={slug}><h3><Link href={`/services/${slug}`}>{name}</Link></h3><p>{text}</p><p className="price">{price}</p></li>)}</ul>
);

/** The foot of each service page: the other two, so nobody has to go back to the menu. */
const Others = ({ not }: { not: string }) => (
  <section>
    <h2>The other two</h2>
    <OfferList items={services.filter(({ slug }) => slug !== not)} />
  </section>
);

export const ReviewPage = () => (
  <>
    <PageHead title={review.name}>You get a clear answer on where your time and money go, and what to fix first. We call this the review.</PageHead>
    <Review />
    <section className="split">
      <h2>How it goes</h2>
      <ul className="rows">
        <li><b>We talk first</b>A free 20-minute {CALL}. If we can’t help, we say so and you’ve spent nothing.</li>
        <li><b>We watch the work</b>In your office or over a screen share, with the people who do it every day.</li>
        <li><b>You get the plan in writing</b>What each problem costs a year, what to fix first, what to leave alone, and a fixed price for the first fix.</li>
        <li><b>You decide</b>Build it with us, build it with someone else, or do nothing. The plan is yours either way.</li>
      </ul>
    </section>
    <Others not={review.slug} />
    <Closing title="Not sure what’s slowing you down?" line="That’s a fine place to start. Tell us how your week goes." />
  </>
);

export const ToolsPage = () => (
  <>
    <PageHead title={tools.name}>Tell us the job you’re tired of doing. We build the tool that does it, in the software you already use. Here are five we could build for you. Yours doesn’t have to be on the list.</PageHead>
    <section className="services">
      {builds.map((b) => (
        <article key={b.slug} id={b.slug}>
          <div>
            <h2>{b.name}</h2>
            <p className="lead">{b.text}</p>
            <dl><dt>What you give us</dt><dd>{b.give}</dd><dt>What you still check</dt><dd>{b.check}</dd></dl>
            <TalkButton topic={`“${b.name}”`}>Talk about this one</TalkButton>
          </div>
          <Sheet slug={b.slug} />
        </article>
      ))}
      <p className="total-line">{tools.price}. You pay half to start and half when the tool does the job.</p>
      <div className="links"><Link href="/pricing#included">See what’s included</Link><Link href="/examples">See examples by kind of business</Link></div>
      <p className="quiet aside">The sheets show made-up details. They’re examples of what we could build, not past work.</p>
    </section>
    <Others not={tools.slug} />
    <Closing title="Got something odder?" line="Good. Bring it to the call and we’ll think it through together." />
  </>
);

export const TrainingPage = () => (
  <>
    <PageHead title={training.name}>{training.text}</PageHead>
    <section className="services">
      <article>
        <div>
          <h2>Real tasks, not slides</h2>
          <dl>
            <dt>What you give us</dt><dd>A room or a video call, and a real task from each person.</dd>
            <dt>What we cover</dt><dd>Getting useful work out of an AI tool, checking what it gives you, and what’s safe to put into one.</dd>
            <dt>What everyone leaves with</dt><dd>One task of their own that AI now helps with.</dd>
            <dt>What it costs</dt><dd>{training.price}.</dd>
          </dl>
          <TalkButton topic="training for your team">Talk about training</TalkButton>
        </div>
        <Sheet slug="training" read />
      </article>
      <p className="quiet aside">A sample half day. We’d set the times around yours.</p>
    </section>
    <Others not={training.slug} />
    <Closing title="Not sure your team is ready?" line="Tell us what they do all day and we’ll say honestly if a half day would help." />
  </>
);
