import Link from "next/link";
import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ScrollTop } from "./ScrollTop";

export type LegalSection = { heading: string; body: ReactNode };

/** Shared shell for the policy pages (privacy, terms, returns, shipping). */
export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="sr-titleband">
        <div className="wrap">
          <div className="sr-crumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span className="crumb-now">{title}</span>
          </div>
          <div className="sr-resulthead">
            <h1>{title}</h1>
          </div>
        </div>
      </section>

      <div className="wrap">
        <article className="legal">
          <p className="legal-updated">Last updated: {updated}</p>
          <p className="legal-intro">{intro}</p>
          {sections.map((s, i) => (
            <section key={s.heading}>
              <h2>
                {i + 1}. {s.heading}
              </h2>
              {s.body}
            </section>
          ))}
        </article>
      </div>

      <Footer />
      <ScrollTop />
    </div>
  );
}
