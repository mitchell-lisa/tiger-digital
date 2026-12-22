import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTABand from "@/components/CTABand";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.metaDescription,
    alternates: { canonical: `/case-studies/${study.slug}` },
    openGraph: {
      title: study.title,
      description: study.metaDescription,
      url: `${site.url}/case-studies/${study.slug}`,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <>
      <section className="bg-ink text-white">
        <div className="container-x py-16 md:py-24">
          <p className="eyebrow text-first-light fade-up">Case study · {study.service.name}</p>
          <h1 className="display mt-5 text-[2.1rem] sm:text-4xl lg:text-5xl max-w-4xl fade-up fade-up-2">
            {study.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70 leading-relaxed fade-up fade-up-3">
            {study.client}
          </p>

          <div className="mt-10 flex flex-wrap items-baseline gap-x-8 gap-y-3 fade-up fade-up-3">
            <p className="stat text-6xl sm:text-7xl text-first-light">{study.headline.value}</p>
            <div>
              <p className="text-xl font-semibold max-w-md leading-snug">{study.headline.claim}</p>
              <p className="mt-2 text-sm text-white/60">{study.headline.detail}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-16 md:py-24">
        <div className="rule max-w-2xl">
          <p className="eyebrow text-swell">The challenge</p>
          <h2 className="display mt-3 text-2xl sm:text-3xl">{study.challenge}</h2>
        </div>
      </section>

      <section className="border-y border-line bg-cream">
        <div className="container-x py-16 md:py-24">
          <div className="rule max-w-2xl">
            <p className="eyebrow text-swell">What we did</p>
            <h2 className="display mt-3 text-3xl sm:text-4xl">Four pieces, built to work together.</h2>
          </div>

          <ol className="mt-12 grid gap-6 md:grid-cols-2">
            {study.work.map((w, i) => (
              <li key={w.title} className="bg-paper border border-line rounded-lg p-6 flex gap-5">
                <span
                  className="shrink-0 w-9 h-9 rounded-full bg-ink text-white flex items-center justify-center text-sm font-semibold"
                  aria-hidden
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display font-bold tracking-tight text-lg">{w.title}</h3>
                  <p className="mt-2 text-muted leading-relaxed">{w.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x py-16 md:py-24">
        <div className="rule max-w-2xl">
          <p className="eyebrow text-swell">The results</p>
          <h2 className="display mt-3 text-3xl sm:text-4xl">{study.period}.</h2>
        </div>

        <dl className="mt-12 grid gap-5 sm:grid-cols-3">
          {study.results.map((r) => (
            <div
              key={r.label}
              className="bg-paper border border-line border-t-4 border-t-swell rounded-lg p-6"
            >
              <dd className="stat text-[2.15rem] sm:text-[2.5rem] text-ink">{r.value}</dd>
              <dt className="mt-3 leading-snug">{r.label}</dt>
            </div>
          ))}
        </dl>

        <p className="mt-8 text-xs text-muted leading-relaxed max-w-3xl">{study.source}</p>
        <p className="mt-3 text-xs text-muted leading-relaxed max-w-3xl">
          This is one client over one period. Your results will depend on your market, your pricing,
          and where your site is starting from.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-3">
          <Link href="/contact" className="btn btn-primary">
            Book a consultation
          </Link>
          <Link href={`/services#${study.service.slug}`} className="btn btn-outline">
            See how {study.service.name} works
          </Link>
        </div>
      </section>

      <CTABand />
    </>
  );
}
