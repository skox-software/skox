import type { Metadata } from "next";
import Link from "next/link";
import { about, company, footer, home, site } from "@/content/site";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WorkCards } from "@/components/site/WorkCards";

export const metadata: Metadata = {
  title: about.title,
  description: about.description,
  alternates: { canonical: "/about" },
  openGraph: { title: `${about.title} — UnBusy`, description: about.description, url: "/about", images: ["/opengraph-image"] },
};

export default function About() {
  return (
    <div className="ub">
      <Header />
      <main id="top" tabIndex={-1} className="page">
        <div>
          <Link href="/" className="back">
            ← UnBusy
          </Link>

          <h1>{about.headline}</h1>
          <p className="lead">{about.lead}</p>

          <div className="prose">
            {about.blocks.map((block) => (
              <section key={block.title}>
                <h2>{block.title}</h2>
                <p>{block.body}</p>
              </section>
            ))}

            <section>
              <h2>{about.story.title}</h2>
              {about.story.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>

            <section>
              <h2>{about.where.title}</h2>
              <p>{about.where.body}</p>
            </section>

            <section>
              <h2>{about.people.title}</h2>
              <p>{about.people.body}</p>
              {company.people.length > 0 && (
                <ul className="people">
                  {company.people.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              )}
            </section>

            <section>
              <h2>{about.name.title}</h2>
              <p>{footer.formerly}</p>
            </section>

            <section>
              <h2>{about.work.title}</h2>
              <p>{about.work.body}</p>
              <WorkCards items={home.work.items} />
            </section>

            <section>
              <h2>Contact</h2>
              <p>
                <a href={`mailto:${site.email}`}>{site.email}</a>
                {company.legalName && <><br />{company.legalName}</>}
                <br />{company.location.city}, {company.location.region}
                {company.address.map((line) => (
                  <span key={line}><br />{line}</span>
                ))}
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
