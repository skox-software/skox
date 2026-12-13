"use client";

import Link from "next/link";
import { track } from "@/lib/track";

/**
 * A link that says where a click came from. It sends one `cta_click` event
 * through the site's own track() (the same consent-gated tags as every other
 * event), so the hero buttons can be compared with the forms they lead to.
 */
export function TrackedLink({ from, cta, href, className, children }: { from: string; cta: string; href: string; className?: string; children: React.ReactNode }) {
  return (
    <Link className={className} href={href} data-cta={from} onClick={() => track("cta_click", { from, cta, to: href })}>
      {children}
    </Link>
  );
}
