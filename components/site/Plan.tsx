import Link from 'next/link';
import { BUILD, CALL, UPKEEP, usd } from '@/content/pages/copy';
import { inPlan, PLAN, sample } from '@/content/pages/plan';
import { PlanForm } from './PlanForm';
import { ShareButton } from './ShareButton';

/** A made-up plan, on white paper. Its header says it's a sample. On a phone the home page skips the parts marked `more`. */
export const SamplePlan = () => (
  <article className="report" aria-label={`Sample ${PLAN}`}>
    <header><b>{PLAN}</b><span>{sample.who}</span></header>
    <p className="said">“{sample.said}”</p>
    <dl>{sample.parts.map(([term, text, more]) => <div key={term} className={more}><dt>{term}</dt><dd>{text}</dd></div>)}
      <div><dt>Rough price</dt><dd>From {usd(BUILD)} to build, plus upkeep from {usd(UPKEEP)} a month.</dd></div></dl>
  </article>
);

export const Plan = () => (
  <>
    <section className="talk split booking">
      <div>
        <h1>What’s eating your time?</h1>
        <p className="lead">Tell us, and we’ll email you a free {PLAN}: half a page on what to fix first, how we’d do it and roughly what it costs.</p>
        <p className="lead">If AI won’t help, it’ll say so.</p>
        <p className="lead quiet">Rather talk? <Link href="/chat">Book a free {CALL}</Link>.</p>
      </div>
      <PlanForm />
    </section>
    <section className="split plan">
      <div>
        <h2>What lands in your inbox</h2>
        <ul className="rows">{inPlan.map(({ title, text }) => <li key={title}><b>{title}</b>{text}</li>)}</ul>
        <p className="quiet aside">Written for your business and checked by one of the two people who’d build it. Yours to keep, whoever does the work.</p>
      </div>
      <SamplePlan />
    </section>
  </>
);

export const PlanSent = () => (
  <section className="pagehead">
    <h1>Got it. Your plan is next.</h1>
    <p className="lead">We’ll email your {PLAN} within one business day. If you don’t see it, check your spam folder or write to <a href="mailto:founders@gounbusy.com">founders@gounbusy.com</a>.</p>
    <h2 className="pass">Know someone who’s always the last one out?</h2>
    <p className="lead">Send them this. It’s free for them too.</p>
    <div className="links"><ShareButton /><Link href="/chat">Or book a call now</Link></div>
  </section>
);
