import { Closing, PageHead } from './Shell';

const built = [
  ['For a Florida land survey firm', 'Type an address, and the county records for the job land in its folder. In use.'],
  ['For our own office', 'New leads file themselves, and unsubscribes take care of themselves. In use.'],
  ['Our own classroom app', 'Students tap in, and professors see who’s there. Live.'],
];

export const About = () => (
  <>
    <PageHead title="Two people. That’s the whole company.">We’re in Winter Park, Florida. We take work off small business owners’ plates, one job at a time, with AI tools we build ourselves.</PageHead>
    <section className="split">
      <h2>How we work with you</h2>
      <div className="prose">
        <p>You don’t need to care how any of this works. You need the job done and your time back. The rest is on us.</p>
        <p>Most owners we want to help already think AI could do something for them. They just can’t say what. So we look first and build second. We watch the work, put a yearly cost on it, and only then talk about a tool.</p>
        <p>We’d rather finish one job than start ten. If AI is the wrong fix, we’ll tell you, and you keep what we found.</p>
        <p>The people on your first call build your tool and answer your email.</p>
      </div>
    </section>
    <section className="split">
      <h2>Things we’ve built</h2>
      <div>
        <ul className="rows">{built.map(([who, what]) => <li key={who}><b>{who}</b>{what}{who === 'Our own classroom app' && <> <a href="https://www.focustap.org/">focustap.org</a></>}</li>)}</ul>
        <p className="quiet aside">Real work, with no names until the owner says yes.</p>
      </div>
    </section>
    <section className="split">
      <h2>What we won’t do</h2>
      <ul className="rows">
        <li>Quote you hours saved that we haven’t measured.</li>
        <li>Name a client without their permission.</li>
        <li>Let a tool send work out before a person on your team approves it.</li>
        <li>Take your files before telling you in writing where they go.</li>
        <li>Take on work with patient records.</li>
      </ul>
    </section>
    <section className="split">
      <h2>Where we are</h2>
      <div className="prose"><p>In Central Florida, we do the review in your office. Anywhere else in the United States, we do it on a screen share.</p></div>
    </section>
    <Closing title="Come and talk to us" line="Twenty minutes, by phone. A rough idea is enough." />
  </>
);
