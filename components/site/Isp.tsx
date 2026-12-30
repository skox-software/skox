import Link from 'next/link';
import { BUILD, CALL, UPKEEP, usd } from '@/content/pages/copy';
import { cards, faq, others, type Card } from '@/content/pages/isp';
import { PlanButton } from './PlanButton';

const Rows = ({ rows }: { rows: Card['rows'] }) => <ul>{rows.map((r) => <li key={r.left} className={r.mark && 'mark'}><span>{r.left}</span><b>{r.right}</b></li>)}</ul>;
const Call = () => <Link href="/chat">Book a free {CALL}</Link>;

/** The page we send to small internet providers. White and blue, one picture per job, very few words. */
export const Isp = () => (
  <>
    <section className="isp-top">
      <div>
        <h1>Stop typing every lead in twice</h1>
        <p className="lead">We build AI tools for internet providers. They do the typing and the checking. You approve it.</p>
        <div className="links"><PlanButton note={{ work: 'We type in leads by hand from phone calls, door hangers, events and email.' }} /><Call /></div>
      </div>
      <div className="isp-move">
        <div className="isp-card"><small>Leads come in from everywhere</small><p className="isp-from">{['Phone call', 'Door hanger', 'Community event', 'Email'].map((f) => <span key={f}>{f}</span>)}</p></div>
        <svg viewBox="0 0 24 40" aria-hidden="true"><path d="M12 2v34M3 27l9 9 9-9" /></svg>
        <div className="isp-card"><small>It’s in Sonar, Splynx or whatever you use</small><Rows rows={[{ left: 'Customer', right: 'Marcus Hale' }, { left: 'Address', right: '212 Quarry Ln' }, { left: 'Plan', right: '500 Mbps' }, { left: 'Typed by you', right: 'Nothing', mark: true }]} /></div>
      </div>
    </section>
    <section className="day">
      <h2>What else we can take off your team</h2>
      <ul className="isp-cards">
        {cards.map((c) => <li key={c.title} className="isp-card"><h3>{c.title}</h3><Rows rows={c.rows} /></li>)}
        <li className="isp-card isp-yours"><h3>Something else you still do by hand?</h3><PlanButton>Tell us what it is</PlanButton></li>
      </ul>
      <p className="quiet aside">Examples of what we could build, with made-up details.</p>
    </section>
    <section className="day isp-proof">
      <h2>Other ISPs already fixed this</h2>
      <ul>{others.map((o) => <li key={o.who}><strong>{o.big}</strong><p>{o.text}</p><a href={o.href}>{o.who}</a></li>)}</ul>
      <p className="quiet aside">Other companies did this work, not us. The numbers are theirs.</p>
    </section>
    <section className="day split" id="questions">
      <h2>Quick answers</h2>
      <div>{faq.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>
    <section className="isp-price">
      <h2>From {usd(BUILD)}. Half now, half when it works.</h2>
      <p className="lead">Upkeep starts at {usd(UPKEEP)} a month. You keep the software you have.</p>
      <div className="links"><PlanButton /><Call /></div>
    </section>
  </>
);
