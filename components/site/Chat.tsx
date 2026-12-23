import { ChatForm } from './ChatForm';

export const Chat = () => (
  <section className="talk split booking">
    <div>
      <h1>Bring us anything</h1>
      <p className="lead">Pick a time and we’ll call you for twenty minutes to think it through. It’s free, and if we can’t help, we say so.</p>
      <p className="lead">Rather write? <a href="mailto:founders@gounbusy.com">founders@gounbusy.com</a></p>
      <p className="lead quiet">Already a client? <a href="https://gounbusy.com/portal">Sign in here</a>.</p>
    </div>
    <ChatForm />
  </section>
);
