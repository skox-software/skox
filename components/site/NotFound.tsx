import Link from 'next/link';

export const NotFound = () => (
  <section className="pagehead">
    <h1>This page isn’t here.</h1>
    <p className="lead">It moved or never existed. Everything else is on the home page.</p>
    <div className="links"><Link className="btn" href="/">Go to the home page</Link></div>
  </section>
);
