import Link from 'next/link';
import { CALL, services } from '@/content/pages/copy';
import { cases, faq, jobs, leaveAlone, software } from '@/content/pages/isp';
import { Demo } from './Demo';
import { JobDetail } from './Examples';
import { PlanButton } from './PlanButton';
import { Closing } from './Shell';
import { Unbilled } from './Unbilled';

const tools = services.find((s) => s.slug === 'tools')!;

const Rows = ({ items }: { items: string[][] }) => <ul className="rows">{items.map(([name, text]) => <li key={name}><b>{name}</b>{text}</li>)}</ul>;

/** The page we send to small internet providers. */
export const Isp = () => (
  <>
    <section className="pagehead">
      <h1>Running an ISP shouldn’t mean nights in spreadsheets</h1>
      <p className="lead">Your software runs the network and sends the bills. Someone still has to check one against the other, and at a small provider that can mean you, after hours. We build the AI tool that does the checking, so you only look at what’s wrong.</p>
      <div className="links"><PlanButton /><Link href="/chat">Or book a free {CALL}</Link></div>
    </section>
    <Demo cases={cases} title="It does the checking. You make the call." />
    <section className="sounds">
      <h2>Five jobs we’d take off your plate</h2>
      <p className="lead">Pick one to start. Yours doesn’t have to be on the list.</p>
      <div>{jobs.map((j, i) => (
        <details key={j.slug} id={j.slug} name="isp-jobs" open={i === 0}>
          <summary><h3>{j.trade}</h3><small>{j.title}</small></summary>
          <JobDetail job={j} topic={`“${j.trade}”`} />
        </details>
      ))}</div>
      <p className="quiet aside">These are examples of what we could build, not past work.</p>
      <p className="total-line">{tools.price}. You pay half to start and half when the tool does the job.</p>
      <div className="links"><Link href="/pricing#included">See what’s included</Link></div>
    </section>
    <Unbilled />
    <section className="split">
      <div>
        <h2>You keep the software you have</h2>
        <p className="quiet aside">We’re not partners with any of these companies. We check yours before we quote a build.</p>
      </div>
      <Rows items={software} />
    </section>
    <section className="split">
      <h2>What we’d leave alone</h2>
      <Rows items={leaveAlone} />
    </section>
    <section className="split" id="questions">
      <h2>Before you ask</h2>
      <div>{faq.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>
    <Closing title="Which spreadsheet do you hate most?" line="Bring it to the call. In twenty minutes, we’ll tell you if a tool is worth building." />
  </>
);
