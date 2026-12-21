import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { DemoDesk } from "@/components/site/DemoDesk";
import { ReviewSection, SectionHead } from "@/components/site/Bits";
import { home, nav, site } from "@/content/site";
import { demos, demoBySlug } from "@/content/demos";

/**
 * The demo pages the Instagram DMs link to (gounbusy.com/demo/<slug>).
 * Sample desks with invented data. Kept out of search and the sitemap: the
 * trade pages are the ones meant to rank, and these repeat their samples.
 */
export const dynamicParams = false;
export function generateStaticParams() {
  return demos.map((demo) => ({ slug: demo.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const demo = demoBySlug(slug);
  if (!demo) return {};
  return {
    title: demo.title,
    description: demo.description,
    alternates: { canonical: `/demo/${demo.slug}` },
    robots: { index: false, follow: true },
    openGraph: { title: `${demo.title} — ${site.name}`, description: demo.description, url: `/demo/${demo.slug}` },
  };
}

export default async function DemoPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ tab?: string }> }) {
  const { slug } = await params;
  const { tab } = await searchParams;
  const demo = demoBySlug(slug);
  if (!demo) notFound();
  const initial = Math.max(0, demo.scenarios.findIndex((s) => s.key === (typeof tab === "string" ? tab.toLowerCase() : "")));
  const reviewHref = demo.trade ? `/review?industry=${encodeURIComponent(demo.trade)}` : "/review";
  const others = demos.filter((d) => d.slug !== demo.slug);

  return (
    <div className="ub">
      <Header />
      <main id="top" tabIndex={-1}>
        <div className="mock-hero demo-hero">
          <span className="hero-stroke" aria-hidden />
          <div className="wrap grid">
            <div className="c1-5">
              <div className="inner">
                <p className="q">{demo.eyebrow}</p>
                <h1>{demo.h1}</h1>
                <p className="lead">{demo.lead}</p>
                <p className="demo-note">Sample desk. Invented data, not a client&apos;s system.</p>
                <div className="actions">
                  <Link className="btn paper" href={reviewHref} data-cta="hero">
                    {nav.action.label} <span className="dot" />
                  </Link>
                </div>
              </div>
            </div>
            <div className="c6-12">
              <DemoDesk demo={demo.slug} scenarios={demo.scenarios} initial={initial} />
            </div>
          </div>
        </div>

        <section id="stops" className="dark">
          <div className="wrap">
            <SectionHead title="Where it stops." intro="These stay with a person, every time." gap={40} />
            <div className="qs">
              {demo.stops.map((item) => (
                <div className="q-row" key={item}>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="more" className="demo-more">
          <div className="wrap">
            <SectionHead title="More sample desks." gap={32} />
            <ul className="demo-list">
              {others.map((d) => (
                <li key={d.slug}>
                  <Link href={`/demo/${d.slug}`}>
                    <b>{d.h1}</b>
                    <span>{d.eyebrow}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ReviewSection
          href={reviewHref}
          title={home.review.title}
          intro={home.review.intro}
          steps={home.review.steps}
          cta={home.review.cta}
          proofTitle={home.review.proofTitle}
          proof={home.review.proof}
        />
      </main>
      <Footer />
    </div>
  );
}
