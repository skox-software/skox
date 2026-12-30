import Link from 'next/link';
import { CALL, services } from '@/content/pages/copy';
import { cases, faq, jobs, leaveAlone, others, software } from '@/content/pages/isp';
import { Cost } from './Cost';
import { Demo } from './Demo';
import { JobDetail } from './Examples';
import { PlanButton } from './PlanButton';
import { Closing } from './Shell';

const tools = services.find((s) => s.slug === 'tools')!;

const Rows = ({ items }: { items: string[][] }) => <ul className="rows">{items.map(([name, text, link]) => <li key={name}><b>{name}</b>{text}{link && <> <a href={link} aria-label={`Read the story: ${name}`}>Read the story</a></>}</li>)}</ul>;

/** The page we send to small internet providers. */
export const Isp = () => (
  <>
    <section className="pagehead">
      <h1>Your ISP shouldn’t run on copy and paste</h1>
      <p className="lead">Leads retyped into Sonar, or whatever you bill from. Homes online with no bill. Contractor invoices nobody has time to check. Pick the one that keeps you late, and we’ll build the AI tool that does it.</p>
      <div className="links"><PlanButton note={{ work: 'We copy leads by hand between our lead system and our billing system.' }} /><Link href="/chat">Or book a free {CALL}</Link></div>
    </section>
    <Demo cases={cases} title="It does the typing. You make the call." />
    <section className="split">
      <div>
        <h2>Other ISPs have already fixed this</h2>
        <p className="quiet aside">We didn’t do this work. These are published stories, mostly told by the companies that did. They show you don’t have to live with it.</p>
      </div>
      <Rows items={others} />
    </section>
    <section className="sounds">
      <h2>Which one is costing you?</h2>
      <p className="lead">Open one to see what we’d build. Yours doesn’t have to be on the list.</p>
      <div>{jobs.map((j, i) => (
        <details key={j.slug} id={j.slug} name="isp-jobs" open={i === 0}>
          <summary><h3>{j.trade}</h3><small>{j.title}</small></summary>
          <JobDetail job={j} topic={`“${j.trade}”`} />
        </details>
      ))}</div>
      <p className="quiet aside">These are examples of what we could build, not past work. On that FCC filing: in 2024 it <a href="https://broadbandbreakfast.com/fcc-cracks-down-on-isps-for-not-filing-broadband-data/">proposed fines for nine providers</a> over missing data, most of them $30,000.</p>
      <p className="total-line">{tools.price}. You pay half to start and half when the tool does the job.</p>
      <div className="links"><Link href="/pricing#included">See what’s included</Link></div>
    </section>
    <Cost />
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
    <Closing title="What’s your ISP still doing by hand?" line="Bring it to the call. In twenty minutes, we’ll tell you if a tool is worth building." />
  </>
);
