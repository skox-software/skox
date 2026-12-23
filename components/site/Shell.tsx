'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from './Logo';

const links = [['/examples', 'What we build'], ['/pricing', 'Pricing'], ['/pricing#review', 'The review'], ['/about', 'About']];

export function Shell({ className = '', children }: { className?: string; children: ReactNode }) {
  const path = usePathname();
  const top = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const onScroll = () => top.current?.classList.toggle('solid', scrollY > 20);
    onScroll();
    addEventListener('keydown', onKey); addEventListener('scroll', onScroll, { passive: true });
    return () => { removeEventListener('keydown', onKey); removeEventListener('scroll', onScroll); };
  }, [path]);

  return (
    <div className={`ub ${className}`}>
      <header className="top" ref={top}>
        <Link className="logo" href="/" onClick={close} aria-label="UnBusy home"><Logo /></Link>
        <nav id="site-nav" aria-label="Main" className={open ? 'open' : ''}>
          {links.map(([href, label]) => <Link key={href} href={href} onClick={close} aria-current={href === path ? 'page' : undefined}>{label}</Link>)}
        </nav>
        <Link className="btn" href="/chat" onClick={close}>Book a chat</Link>
        <button className="menu" type="button" aria-label="Menu" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}><i /></button>
      </header>
      <main id="top" tabIndex={-1}>{children}</main>
      <footer>
        <span>UnBusy, Winter Park, Florida</span>
        <a href="mailto:founders@gounbusy.com">founders@gounbusy.com</a>
        <Link href="/terms">Terms</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/privacy#choices">Your privacy choices</Link>
        <a href="/portal">Client sign in</a>
        <span>UnBusy was SKOX Software until October 2026. Same people, same work, new name.</span>
      </footer>
    </div>
  );
}

export const BookButton = () => <Link className="btn" href="/chat">Book a free 20-minute chat</Link>;

export const PageHead = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="pagehead"><h1>{title}</h1><p className="lead">{children}</p></section>
);

export const Closing = ({ title, line }: { title: string; line: string }) => (
  <section><h2>{title}</h2><p className="lead">{line}</p><div className="links"><BookButton /></div></section>
);
