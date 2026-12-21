import type { Metadata } from "next";
import Link from "next/link";
import { company, site, terms } from "@/content/site";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const metadata: Metadata = {
  title: terms.title,
  description: terms.description,
  alternates: { canonical: "/terms" },
  openGraph: { title: `${terms.title} — UnBusy`, description: terms.description, url: "/terms", images: ["/opengraph-image"] },
};

export default function Terms() {
  return (
    <div className="ub">
      <Header />
      <main id="top" tabIndex={-1} className="page">
        <div>
          <Link href="/" className="back">
            ← UnBusy
          </Link>

          <h1>{terms.headline}</h1>
          <p className="meta">Last updated {terms.updated}</p>

          <div className="prose">
            {terms.blocks.map((block) => (
              <section key={block.title}>
                <h2>{block.title}</h2>
                <p>
                  {block.body}
                  {block.title === "Who we are" && company.legalName && ` The registered company is ${company.legalName}.`}
                  {block.title === "Privacy" && <> <Link href="/privacy">Privacy</Link></>}
                </p>
              </section>
            ))}

            {company.governingState && (
              <section>
                <h2>{terms.law.title}</h2>
                <p>These terms are governed by the laws of the State of {company.governingState}.</p>
              </section>
            )}

            <section>
              <h2>{terms.contact.title}</h2>
              <p>
                Email <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
