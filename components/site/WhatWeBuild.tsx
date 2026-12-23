import Link from 'next/link';
import { builds, toolPrice, training } from '@/content/pages/copy';
import { Sheet } from './Sheets';

/** Everything on offer in one look: each name under a sample of what the owner gets back. */
export const WhatWeBuild = () => (
  <section id="what-we-build">
    <h2>What we build</h2>
    <p className="lead">Five kinds of tool, and training for your team. If yours isn’t here, bring it anyway.</p>
    <ul className="shelf">
      {[...builds, training].map(({ slug, name, text }) => (
        <li key={slug}><Sheet slug={slug} /><h3><Link href={`/examples#${slug}`}>{name}</Link></h3><p>{text}</p></li>
      ))}
    </ul>
    <p className="total-line">{toolPrice}</p>
    <p className="quiet aside">The sheets show made-up details.</p>
  </section>
);
