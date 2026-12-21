import type { Metadata } from "next";
import Link from "next/link";
import { company, contact, site } from "@/content/site";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const metadata: Metadata = {
  title: contact.title,
  description: contact.description,
  alternates: { canonical: "/contact" },
  openGraph: { title: `${contact.title} — UnBusy`, description: contact.description, url: "/contact", images: ["/opengraph-image"] },
};

export default function Contact() {
  const b = contact.blocks;
  return (
    <div className="ub">
      <Header />
      <main id="top" tabIndex={-1} className="page">
        <div>
          <Link href="/" className="back">
            ← UnBusy
          </Link>

          <h1>{contact.headline}</h1>
          <p className="lead">{contact.lead}</p>

          <div className="prose">
            <section>
              <h2>{b.email.title}</h2>
              <p>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            </section>

            <section>
              <h2>{b.review.title}</h2>
              <p>
                {b.review.body} <Link href={b.review.href}>{b.review.link}</Link>
              </p>
            </section>

            <section>
              <h2>{b.clients.title}</h2>
              <p>
                {/* The portal is another app behind a rewrite; a plain anchor keeps Next from prefetching it. */}
                {b.clients.body} <a href={b.clients.href}>{b.clients.link}</a>
              </p>
            </section>

            <section>
              <h2>{b.privacy.title}</h2>
              <p>
                {b.privacy.body} <Link href={b.privacy.href}>{b.privacy.link}</Link>
              </p>
            </section>

            <section>
              <h2>{b.where.title}</h2>
              <p>
                {company.location.city}, {company.location.region}. Reviews are in your office in Central Florida, or on a screen share anywhere in the United States.
              </p>
            </section>

            {company.address.length > 0 && (
              <section>
                <h2>{b.mail.title}</h2>
                <p>
                  {company.legalName || site.name}
                  {company.address.map((line) => (
                    <span key={line}><br />{line}</span>
                  ))}
                </p>
              </section>
            )}

            {company.social.length > 0 && (
              <section>
                <h2>Elsewhere</h2>
                <p>
                  {company.social.map((s, i) => (
                    <span key={s.href}>{i > 0 && " · "}<a href={s.href} rel="noopener">{s.label}</a></span>
                  ))}
                </p>
              </section>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
