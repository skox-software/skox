import { Fragment, type ReactNode } from 'react';
import Link from 'next/link';
import { PrivacyChoices } from '@/components/PrivacyChoices';
import { terms, privacy } from '@/content/pages/legal';

const inline: Record<string, ReactNode> = {
  '{email}': <a href="mailto:founders@gounbusy.com">founders@gounbusy.com</a>,
  '{privacy}': <Link href="/privacy">privacy page</Link>,
  '{optout}': <a href="https://tools.google.com/dlpage/gaoptout">Analytics opt-out add-on</a>,
  '{choices}': <PrivacyChoices />,
};

function Legal({ title, updated, body }: { title: string; updated: string; body: string }) {
  return (
    <>
      <section className="pagehead"><h1>{title}</h1><p className="lead">Last updated {updated}</p></section>
      <section><div className="legal">{body.split('\n').map((line, i) => line.startsWith('## ')
        ? <h2 key={i} id={line === '## Your privacy choices' ? 'choices' : undefined}>{line.slice(3)}</h2>
        : <p key={i}>{line.split(/(\{\w+\})/).map((part, k) => <Fragment key={k}>{inline[part] ?? part}</Fragment>)}</p>)}</div></section>
    </>
  );
}

export const Terms = () => <Legal title="Terms of use" {...terms} />;
export const Privacy = () => <Legal title="Privacy" {...privacy} />;
