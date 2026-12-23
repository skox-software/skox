import { BUILD, office, SHEET, UPKEEP, usd } from '@/content/pages/copy';
import { BookButton } from './Shell';

export const Review = () => (
  <section id="review" className="review split">
    <div>
      <h2>See it on paper first</h2>
      <p>The review costs $500. We watch the work get done, then hand you a written plan: what each problem costs a year, which to fix first, what to leave alone, and a fixed price for the first one.</p>
      <p>It’s yours to keep, whoever builds it. If we do, the $500 comes off the price.</p>
      <p className="quiet">In your office around Central Florida, or by screen share anywhere in the US.</p>
      <p className="links"><BookButton /></p>
    </div>
    <article className="report" aria-label="Sample business review">
      <header><b>Business review</b><span>Sample business</span></header>
      <table>
        <thead><tr><th>Problem</th><th>Why it costs you</th><th>Cost a year</th><th>What to do</th></tr></thead>
        <tbody>{office.map((o, i) => <tr key={o.job} className={i ? undefined : 'first'}><td>{o.job}<small>{o.why}</small></td><td>{o.why}</td><td>{usd(o.sheets * SHEET)}</td><td>{o.todo}</td></tr>)}</tbody>
      </table>
      <dl>
        <div><dt>Fix first</dt><dd>{office[0].job}</dd></div>
        <div><dt>Fixed price</dt><dd>{usd(BUILD)}, plus {usd(UPKEEP)} a month</dd></div>
        <div><dt>Finished by</dt><dd>March 12</dd></div>
      </dl>
      <p>Next 90 days: build the first fix, run it beside the old way until your team trusts it, then price the second.</p>
    </article>
  </section>
);
