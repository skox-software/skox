'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CALL, services as offers } from '@/content/pages/copy';
import { Logo } from './Logo';

const links = [['/plan', 'Free plan'], ['/pricing', 'Pricing'], ['/about', 'About']];

export function Shell({ className = '', children }: { className?: string; children: ReactNode }) {
  const path = usePathname();
  const top = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [services, setServices] = useState(false);
  const drop = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const close = () => { setOpen(false); setServices(false); };
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); setServices(false); menu.current?.focus(); } };
    const onFocus = (e: FocusEvent) => { if (e.target instanceof Node && !top.current?.contains(e.target)) { setOpen(false); setServices(false); } };
    addEventListener('keydown', onKey); addEventListener('focusin', onFocus);
    return () => { removeEventListener('keydown', onKey); removeEventListener('focusin', onFocus); };
  }, [open]);
  useEffect(() => {
    const onScroll = () => top.current?.classList.toggle('solid', scrollY > 20);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, [path]);
  useEffect(() => {
    if (!services) return;
    /* On a phone the list opens inside the menu, so moving on to another link shouldn't fold it up mid-tap. */
    const outside = (t: EventTarget | null) => { if (innerWidth >= 900 && t instanceof Node && !drop.current?.contains(t)) setServices(false); };
    const onDown = (e: PointerEvent) => outside(e.target), onFocus = (e: FocusEvent) => outside(e.target);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setServices(false); if (innerWidth >= 900) drop.current?.querySelector('button')?.focus(); } };
    addEventListener('pointerdown', onDown); addEventListener('focusin', onFocus); addEventListener('keydown', onKey);
    return () => { removeEventListener('pointerdown', onDown); removeEventListener('focusin', onFocus); removeEventListener('keydown', onKey); };
  }, [services]);

  return (
    <div className={`ub ${className}`}>
      <header className="top" ref={top}>
        <Link className="logo" href="/" onClick={close} aria-label="UnBusy home"><Logo /></Link>
        <button ref={menu} className="menu" type="button" aria-label="Menu" aria-expanded={open} aria-controls="site-nav" onClick={() => { setOpen(!open); setServices(false); }}><i /></button>
        <nav id="site-nav" aria-label="Main" className={open ? 'open' : ''}>
          <div className="drop" ref={drop}>
            <button type="button" aria-expanded={services} aria-controls="services-menu" data-here={path.startsWith('/services/') || undefined} onClick={() => setServices(!services)}>Services<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" /></svg></button>
            <div id="services-menu" hidden={!services}>
              <ul>{offers.map((o) => <li key={o.slug}><Link href={`/services/${o.slug}`} onClick={close} aria-current={path === `/services/${o.slug}` ? 'page' : undefined}><b>{o.name}</b><small>{o.text}</small><small className="price">{o.price}</small></Link></li>)}</ul>
              <p><Link href="/examples" onClick={close}>See examples by kind of business</Link></p>
            </div>
          </div>
          {links.map(([href, label]) => <Link key={href} href={href} onClick={close} aria-current={href === path ? 'page' : undefined}>{label}</Link>)}
        </nav>
        <Link className="btn" href="/chat" onClick={close}>Book a call</Link>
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

export const BookButton = () => <Link className="btn" href="/chat">Book a free {CALL}</Link>;

export const PageHead = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="pagehead"><h1>{title}</h1><p className="lead">{children}</p></section>
);

export const Closing = ({ title, line }: { title: string; line: string }) => (
  <section><h2>{title}</h2><p className="lead">{line}</p><div className="links"><BookButton /><Link href="/plan">Or get a free plan by email</Link></div></section>
);
