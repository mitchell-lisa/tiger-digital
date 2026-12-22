/**
 * Client case studies.
 *
 * Every figure here comes from the client's own reporting, and each study
 * carries the source line that says which system it came from and over what
 * dates. That matches how /services and the home results section already
 * handle numbers: the basis travels with the claim rather than sitting under
 * one blanket disclaimer.
 *
 * Clients stay anonymous unless they have agreed in writing to be named. The
 * industrial services study is published anonymously for that reason.
 */
export type CaseStudy = {
  slug: string;
  /** Page H1 and the heading on the index. */
  title: string;
  /** One line for the index and for internal links. Must stand alone. */
  teaser: string;
  /** Who the client is, in the terms we are allowed to publish. */
  client: string;
  /** Which service line this proves, matched to a services.ts slug. */
  service: { slug: string; name: string };
  period: string;
  headline: { value: string; claim: string; detail: string };
  challenge: string;
  work: { title: string; detail: string }[];
  results: { value: string; label: string }[];
  /** Shown verbatim under the results. Never paraphrase a source line. */
  source: string;
  metaDescription: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "industrial-services-organic-search",
    title: "How we helped an industrial services company turn organic search into revenue",
    teaser:
      "$190K+ in closed-won revenue attributed to organic search across 40+ deals, from 1,000+ city pages built around how technical buyers actually search.",
    client: "B2B industrial services company serving engineering and quality teams",
    service: { slug: "local-seo", name: "Local SEO & AI Visibility" },
    period: "January to December 2026",
    headline: {
      value: "$190K+",
      claim: "in closed-won revenue attributed to organic search",
      detail: "40+ closed deals, January to December 2026",
    },
    challenge:
      "One facility serving technical buyers nationwide. Buyers search by region and by the service they need, and they want a clear path to request a quote.",
    work: [
      {
        title: "Local SEO and geographic landing pages",
        detail: "1,000+ researched city pages, each with a direct quote path.",
      },
      {
        title: "Technical content development",
        detail: "Articles on the topics buyers research before requesting a quote.",
      },
      {
        title: "Technical SEO and structured data",
        detail: "Site health and schema so search engines read every page accurately.",
      },
      {
        title: "HubSpot lead and revenue attribution",
        detail: "Quote forms tied to HubSpot so closed deals trace back to their source.",
      },
    ],
    results: [
      { value: "250+", label: "Organic leads generated" },
      { value: "90+", label: "City markets generating leads" },
      { value: "60%+", label: "Of city-page leads became sales opportunities" },
    ],
    source:
      "Source: Client HubSpot CRM, January 1 to December 18, 2026. Revenue is closed-won deal value where the deal and contact original source is Organic Search. Based on HubSpot's original-source tracking.",
    metaDescription:
      "A B2B industrial services company attributed $190K+ in closed-won revenue to organic search over 2026, across 40+ deals, 250+ leads and 90+ city markets. Here is what we built.",
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

/** Studies that prove a given service line, for cross-links from /services. */
export const caseStudiesForService = (serviceSlug: string) =>
  caseStudies.filter((c) => c.service.slug === serviceSlug);
