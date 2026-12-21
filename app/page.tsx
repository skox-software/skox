import Link from "next/link";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { RunVideo } from "@/components/site/RunVideo";
import { TrackedLink } from "@/components/site/TrackedLink";
import { HowDesk } from "@/components/site/HowDesk";
import { WorkCards } from "@/components/site/WorkCards";
import { SoftwarePicker } from "@/components/site/SoftwarePicker";
import { Figures, ReviewSection, SectionHead } from "@/components/site/Bits";
import { home } from "@/content/site";
import { industries } from "@/content/industries";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const { hero, how, math } = home;
  return (
    <div className="ub">
      <Header />
      <main id="top" tabIndex={-1}>
        <div className="run-hero" id="start">
          <div className="run-stage">
            <div className="wrap">
              <div className="run-copy">
                <h1>{hero.headline}</h1>
                <div className="run-side">
                  <p className="lead">{hero.lead}</p>
                  <div className="actions">
                    <TrackedLink className="btn blue" href={hero.primaryHref} from="home_hero" cta="sample">
                      {hero.primary} <span className="dot" />
                    </TrackedLink>
                    <TrackedLink className="btn paper" href="/review" from="home_hero" cta="review">
                      {hero.secondary}
                    </TrackedLink>
                  </div>
                </div>
              </div>
              <figure className="run-screen">
                <RunVideo video={hero.video} />
                <figcaption>{hero.video.caption}</figcaption>
              </figure>
            </div>
          </div>
        </div>

        <nav className="trades wrap" aria-label="Desks by trade">
          <span>{home.hero.trades}</span>
          <ul>
            {industries.map((t) => (
              <li key={t.slug}>
                <Link href={`/${t.slug}`} data-cta="trade-row">
                  {t.trade}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <section id="software">
          <div className="wrap">
            <SectionHead title={home.software.title} intro={home.software.intro} gap={40} />
            <SoftwarePicker items={home.software.items} cta={home.software.cta} />
          </div>
        </section>

        <section id="offer">
          <div className="wrap">
            <SectionHead title={home.offer.title} />
            <ol className="offers">
              {home.offer.steps.map((step, i) => (
                <li key={step.name}>
                  <span className="i num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{step.name}</h3>
                  <p>{step.what}</p>
                  <span className="price">{step.price}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="how">
          <div className="wrap">
            <SectionHead title={how.title} gap={40} />
            <HowDesk parts={how.parts} />
          </div>
        </section>

        <section id="work">
          <div className="wrap">
            <SectionHead title={home.work.title} intro={home.work.intro} gap={40} />
            <WorkCards items={home.work.items} />
            <div className="work-desks" id="desks">
              <h3 className="desks-title">{home.offer.desksTitle}</h3>
              <ul className="desk-lines">
                {home.offer.desks.map((d) => (
                  <li key={d.desk}>
                    <Link href={`/${d.slug}`} data-cta="desk-line">
                      <b>{d.desk}:</b> {d.output}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="small desks-note">{home.offer.desksNote}</p>
            </div>
          </div>
        </section>

        <section id="invite" className="invite">
          <div className="wrap">
            <div className="invite-band">
              <p>{home.invite.line}</p>
              <Link className="btn paper" href="/review" data-cta="invite">
                {home.invite.cta} <span className="dot" />
              </Link>
            </div>
          </div>
        </section>

        <section id="math">
          <div className="wrap">
            <SectionHead title={math.title} intro={math.intro} gap={40} />
            <Figures hire={math.hire} desk={math.desk} source={math.source} />
          </div>
        </section>

        <section id="faq">
          <div className="wrap">
            <SectionHead title={home.faq.title} gap={40} />
            <dl className="faq">
              {home.faq.items.map((item) => (
                <div key={item.q}>
                  <dt>{item.q}</dt>
                  <dd>
                    <p className="a">{item.a}</p>
                    <p className="more">{item.more}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: home.faq.items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: `${item.a} ${item.more}` } })),
              }),
            }}
          />
        </section>

        <ReviewSection title={home.review.title} intro={home.review.intro} steps={home.review.steps} cta={home.review.cta} proofTitle={home.review.proofTitle} proof={home.review.proof} />
      </main>
      <Footer />
    </div>
  );
}
