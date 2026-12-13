import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { DeskMockup } from "@/components/site/DeskMockup";
import Link from "next/link";
import { Figures, ReadyList, ReviewSection, SectionHead, Steps } from "@/components/site/Bits";
import { home, nav, review, site, stills } from "@/content/site";
import { industries, industryBySlug } from "@/content/industries";
import { SampleForm } from "@/components/site/SampleForm";
import { TrackedLink } from "@/components/site/TrackedLink";
import { RunVideo } from "@/components/site/RunVideo";

/** One question page per industry, from content/industries.ts. */
export const dynamicParams = false;
export function generateStaticParams() {
  return industries.map((industry) => ({ industry: industry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ industry: string }> }): Promise<Metadata> {
  const { industry: slug } = await params;
  const industry = industryBySlug(slug);
  if (!industry) return {};
  const title = industry.seoTitle ?? industry.question;
  const still = stills[industry.slug as keyof typeof stills] ?? stills.home;
  return {
    title,
    description: industry.description,
    alternates: { canonical: `/${industry.slug}` },
    openGraph: { title: `${title} — ${site.name}`, description: industry.description, url: `/${industry.slug}`, images: [{ url: still.src, alt: still.alt }] },
    twitter: { card: "summary_large_image", title: `${title} — ${site.name}`, description: industry.description, images: [still.src] },
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ industry: string }> }) {
  const { industry: slug } = await params;
  const industry = industryBySlug(slug);
  if (!industry) notFound();
  const reviewHref = `/review?industry=${encodeURIComponent(industry.trade)}`;
  const still = stills[industry.slug as keyof typeof stills] ?? stills.home;

  return (
    <div className="ub">
      <Header />
      <main id="top" tabIndex={-1}>
        <div className="mock-hero">
          <span className="hero-stroke" aria-hidden />
          <div className="wrap grid">
            <div className="c1-5">
              <div className="inner">
                <p className="q">
                  {industry.trade}: {industry.desk}
                </p>
                <h1>{industry.headline ?? industry.question}</h1>
                <p className="lead">{industry.lead}</p>
                {industry.sample?.cta ? (
                  <div className="actions">
                    <TrackedLink className="btn paper" href="#sample" from={`${industry.slug}_hero`} cta="sample">
                      {industry.sample.cta} <span className="dot" />
                    </TrackedLink>
                    <TrackedLink className="link" href={reviewHref} from={`${industry.slug}_hero`} cta="review">
                      {industry.sample.review ?? nav.action.label}
                    </TrackedLink>
                  </div>
                ) : (
                <div className="actions">
                  <Link className="btn paper" href={reviewHref} data-cta="hero">
                    {nav.action.label} <span className="dot" />
                  </Link>
                  {industry.sample ? (
                    <Link className="link" href="#sample" data-cta="hero-sample">
                      {industry.sample.link}
                    </Link>
                  ) : (
                    <Link className="link" href="#job">
                      See the whole job
                    </Link>
                  )}
                </div>
                )}
              </div>
            </div>
            <div className="c6-12">
              {industry.run ? (
                <figure className="run-screen">
                  <RunVideo video={industry.run} />
                  <figcaption>{industry.run.caption}</figcaption>
                </figure>
              ) : (
                <DeskMockup mock={industry.mock} />
              )}
            </div>
          </div>
        </div>

        {industry.sample && (
          <section id="sample" className="sample">
            <div className="wrap grid">
              <div className="c1-5 sample-copy">
                <p className="q">Free sample</p>
                <h2>{industry.sample.title}</h2>
                <p className="intro">{industry.sample.intro}</p>
                <Steps steps={industry.sample.steps} />
                <p className="small sample-proof">{industry.sample.proof}</p>
              </div>
              <div className="c7-12">
                <SampleForm />
              </div>
            </div>
          </section>
        )}

        <section id="job">
          <div className="wrap">
            <SectionHead title={industry.job.title} gap={40} />
            <Steps steps={industry.job.steps} />
          </div>
        </section>

        <section id="stops" className="dark">
          <div className="wrap">
            <SectionHead title={industry.stops.title} intro={industry.stops.intro} gap={48} />
            <div className="qs">
              {industry.stops.items.map((item) => (
                <div className="q-row" key={item}>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="break" aria-hidden>
          <Image src={still.src} alt="" fill sizes="100vw" style={{ objectPosition: "80% 100%" }} />
        </div>

        <section id="math">
          <div className="wrap">
            <SectionHead title={home.math.title} intro={home.math.intro} gap={40} />
            <Figures hire={industry.math.hire} desk={industry.math.desk} source={industry.math.source} />
          </div>
        </section>

        <ReviewSection
          href={reviewHref}
          title={home.review.title}
          intro={industry.review.intro}
          steps={industry.review.steps}
          cta={home.review.cta}
          proofTitle={home.review.proofTitle}
          proof={industry.review.proof}
        />

        <section id="data" className="trade-data">
          <div className="wrap">
            <div className="trade-data-list">
              <ReadyList {...review.data} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
