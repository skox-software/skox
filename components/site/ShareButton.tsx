'use client';
import { useState } from 'react';
import { site } from '@/content/site';
import { track } from '@/lib/track';

const LINK = `${site.url}/plan?utm_source=share`;

/** Opens the phone's share sheet. Where there isn't one, it copies the link. */
export function ShareButton() {
  const [said, setSaid] = useState('');
  async function share() {
    track('plan_shared');
    if (navigator.share) { await navigator.share({ title: 'What’s eating your time?', text: 'Tell UnBusy what’s eating your time and they’ll send you a free plan to get it back.', url: LINK }).catch(() => {}); return; }
    try { await navigator.clipboard.writeText(LINK); setSaid('Link copied.'); } catch { setSaid(`Copy this link: ${LINK}`); }
  }
  return <><button className="btn" type="button" onClick={share}>Share the free plan</button><span role="status">{said}</span></>;
}
