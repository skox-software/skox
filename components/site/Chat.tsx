import Link from 'next/link';
import { CALL, callAnswers } from '@/content/pages/copy';
import { ChatForm } from './ChatForm';

export const Chat = () => (
  <section className="talk split booking">
    <div>
      <h1>Bring us anything</h1>
      <p className="lead">Pick a time for your {CALL}. It’s free, and it’s twenty minutes by phone. By the end you’ll know:</p>
      <ul className="answers">{callAnswers.map((a) => <li key={a}>{a}</li>)}</ul>
      <p className="lead">If we can’t help, we say so. If it’s not for you, tell us once. We won’t chase you.</p>
      <p className="lead">Rather not talk? <Link href="/plan">Get a free plan by email</Link>, or write to <a href="mailto:founders@gounbusy.com">founders@gounbusy.com</a>.</p>
      <p className="lead quiet">Already a client? <a href="https://gounbusy.com/portal">Sign in here</a>.</p>
    </div>
    <ChatForm />
  </section>
);
