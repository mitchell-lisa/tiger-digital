import type { Metadata } from "next";
import Link from "next/link";
import CTABand from "@/components/CTABand";
import { caseStudies } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Client campaigns with the numbers behind them: what the client sold, what we built, what it returned, and where each figure came from.",
  alternates: { canonical: "/case-studies" },
};

/**
 * Studies stack as full-width features rather than sitting in a grid of cards.
 * A grid reads as unfinished until it has four or more entries; a stack reads
 * the same whether there is one study or six, so this does not need rebuilding
 * as more are published.
 */
export default function CaseStudiesPage() {
  return (
    <>
      <section className="container-x pt-16 md:pt-24 pb-12">
        <div className="rule max-w-2xl">
          <p className="eyebrow text-swell">Case studies</p>
          <h1 className="display mt-3 text-3xl sm:text-5xl">The work, and what it returned.</h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            Each study below says what the client sells, what we built, and what came back. The
            numbers are pulled from the client&rsquo;s own reporting, and every one carries the
            source and the dates it covers.
          </p>
        </div>
      </section>

      <section className="container-x pb-20 md:pb-28 space-y-10">
        {caseStudies.map((c) => (
          <article key={c.slug} className="bg-paper border border-line rounded-xl overflow-hidden">
            <div className="bg-ink text-white p-7 md:p-10">
              <p className="eyebrow text-first-light">{c.service.name}</p>
              <h2 className="display mt-4 text-2xl sm:text-3xl max-w-3xl">
                <Link href={`/case-studies/${c.slug}`} className="hover:underline underline-offset-4 decoration-first-light/60">
                  {c.title}
                </Link>
              </h2>
              <p className="mt-4 text-white/70">{c.client}</p>

              <div className="mt-8 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                <p className="stat text-5xl sm:text-6xl text-first-light">{c.headline.value}</p>
                <div>
                  <p className="text-lg font-semibold">{c.headline.claim}</p>
                  <p className="mt-1 text-sm text-white/60">{c.headline.detail}</p>
                </div>
              </div>
            </div>

            <div className="p-7 md:p-10">
              <dl className="grid gap-6 sm:grid-cols-3">
                {c.results.map((r) => (
                  <div key={r.label} className="border-t-4 border-t-swell border border-line rounded-lg p-5">
                    <dd className="stat text-[2rem] text-ink">{r.value}</dd>
                    <dt className="mt-2 text-sm leading-snug text-muted">{r.label}</dt>
                  </div>
                ))}
              </dl>
              <Link
                href={`/case-studies/${c.slug}`}
                className="btn btn-primary mt-8"
                aria-label={`Read the full case study: ${c.title}`}
              >
                Read the full case study
              </Link>
            </div>
          </article>
        ))}
      </section>

      <CTABand />
    </>
  );
}
