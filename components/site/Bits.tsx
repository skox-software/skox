import Link from "next/link";

/** The brand device: a blue line drawn through the word, once, on load. */
export function Strike({ children, now = false }: { children: React.ReactNode; now?: boolean }) {
  return <span className={now ? "strike now" : "strike"}>{children}</span>;
}

/** Title in columns 1–6, intro bottom-aligned in 7–12: the head of every section. */
export function SectionHead({ title, intro, gap = 56 }: { title: string; intro?: string; gap?: number }) {
  return (
    <div className="grid sec" style={{ marginBottom: gap }}>
      <div className="c1-6">
        <h2>{title}</h2>
      </div>
      {intro && (
        <div className="c7-12" style={{ alignSelf: "end" }}>
          <p className="intro">{intro}</p>
        </div>
      )}
    </div>
  );
}

export function Steps({ steps }: { steps: readonly { title: string; body?: string }[] }) {
  return (
    <ol className="steps">
      {steps.map((step) => (
        <li key={step.title}>
          <div>
            <h3>{step.title}</h3>
            {step.body && <p>{step.body}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

type Fig = { amount: string; unit: string; title: string; points: readonly string[] };

export function Figures({ hire, desk, source }: { hire: Fig; desk: Fig; source: string }) {
  return (
    <>
      <div className="ledger-lines">
        {[hire, desk].map((fig, i) => (
          <div className={i ? "line desk" : "line"} key={fig.title}>
            <div>
              <h3>{fig.title}</h3>
              <ul>
                {fig.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <div className="amt num">
              {fig.amount}
              <small>{fig.unit}</small>
            </div>
          </div>
        ))}
      </div>
      <p className="small source">{source}</p>
    </>
  );
}

/** The review, as the closing section of the home and industry pages. */
export function ReviewSection({ title, intro, steps, cta, proofTitle, proof, href = "/review" }: {
  title: string;
  intro: string;
  steps: readonly { title: string; body?: string }[];
  cta: string;
  proofTitle: string;
  proof: string;
  /** Where the button goes; trade pages pass the trade so the form knows it. */
  href?: string;
}) {
  return (
    <section id="live" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHead title={title} intro={intro} />
        <div className="grid">
          <div className="c1-6">
            <Steps steps={steps} />
            <div style={{ marginTop: 32 }}>
              <Link className="btn blue" href={href} data-cta="review-section">
                {cta} <span className="dot" />
              </Link>
            </div>
          </div>
          <div className="c7-12 proof">
            <h3>{proofTitle}</h3>
            <p>{proof}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A numbered list of short items: what to have ready, what you get. */
export function ReadyList({ title, items }: { title: string; items: readonly { title: string; body: string }[] }) {
  return (
    <div className="ready">
      <h2 className="ready-title">{title}</h2>
      <ol>
        {items.map((item) => (
          <li key={item.title}>
            <div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export type FaqItem = { q: string; a: string; more: string };

/** "Questions owners ask": the list, plus FAQPage markup built from the same items. */
export function FaqSection({ title, items }: { title: string; items: readonly FaqItem[] }) {
  return (
    <section id="faq">
      <div className="wrap">
        <SectionHead title={title} gap={40} />
        <dl className="faq">
          {items.map((item) => (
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
            mainEntity: items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: `${item.a} ${item.more}` } })),
          }),
        }}
      />
    </section>
  );
}
