"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRAND_SUPPORT_EMAIL, EXPATDE_SITE_URL } from "@/shared/config/brand";

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

const footerColumns: Array<{
  num: string;
  label: string;
  items: FooterLink[];
}> = [
  {
    num: "01",
    label: "Career Tools",
    items: [
      {
        label: "German Lebenslauf Builder",
        href: "/onboarding/select-template",
      },
      { label: "DIN 5008 Anschreiben", href: "/cover-letters" },
      { label: "ATS Match Scorer", href: "/ats-scorer" },
      { label: "Germany Interview Prep", href: "/interview" },
      { label: "Job Application Tracker", href: "/jobs" },
    ],
  },
  {
    num: "02",
    label: "Germany Relocation",
    items: [
      {
        label: "EU Blue Card Calculator",
        href: `${EXPATDE_SITE_URL}/tools/eu-blue-card-calculator`,
        external: true,
      },
      {
        label: "Chancenkarte Calculator",
        href: `${EXPATDE_SITE_URL}/tools/chancenkarte-points-calculator`,
        external: true,
      },
      {
        label: "Blocked Account Compare",
        href: `${EXPATDE_SITE_URL}/compare/best-blocked-account-germany`,
        external: true,
      },
      {
        label: "Visa Route Finder",
        href: `${EXPATDE_SITE_URL}/route`,
        external: true,
      },
    ],
  },
  {
    num: "03",
    label: "Explore",
    items: [
      { label: "CV Templates", href: "/templates" },
      { label: "Pricing (EUR)", href: "/pricing" },
      { label: "Dashboard", href: "/dashboard" },
      {
        label: "Latest Germany Guides",
        href: `${EXPATDE_SITE_URL}/blog`,
        external: true,
      },
    ],
  },
  {
    num: "04",
    label: "Legal",
    items: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
      { label: "Cookie Preferences", href: "/cookie-preferences" },
      {
        label: "Impressum",
        href: `${EXPATDE_SITE_URL}/impressum`,
        external: true,
      },
    ],
  },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-content-primary text-content-inverse">
      {/* 2px ExpatDE signal-orange structural rule */}
      <div className="h-0.5 bg-primary" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 pt-14 pb-10 sm:px-6 lg:px-8 lg:pt-20 lg:pb-12">
        {/* Top editorial band */}
        <div className="grid grid-cols-1 gap-10 border-b border-content-inverse/15 pb-14 lg:grid-cols-12 lg:gap-16 lg:pb-16">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-4 text-primary">ExpatDE Career Suite</p>
            <h2 className="editorial-display max-w-2xl text-3xl text-content-inverse sm:text-4xl lg:text-5xl">
              From visa eligibility to a signed German offer.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-content-inverse/65 sm:text-base">
              Build an authentic tabular German Lebenslauf, generate DIN 5008
              Anschreiben, score against German tech job descriptions, and
              prepare for relocation interviews — connected directly with{" "}
              <a
                href={EXPATDE_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-content-inverse underline decoration-content-inverse/30 underline-offset-4 hover:decoration-primary"
              >
                expatde.com
              </a>
              .
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/onboarding/select-template"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-content-inverse transition-colors hover:bg-primary/90"
              >
                Build German Lebenslauf
              </Link>
              <a
                href={EXPATDE_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-content-inverse/20 px-5 py-2.5 text-sm font-semibold text-content-inverse/85 transition-colors hover:border-content-inverse/45 hover:text-content-inverse"
              >
                Visit expatde.com
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-content-inverse/15 lg:pl-10">
            <p className="eyebrow mb-4 text-content-inverse/50">
              Built for Germany
            </p>
            <ol className="border-y border-content-inverse/15">
              <li className="grid grid-cols-[2.25rem_1fr] gap-3 py-3.5">
                <span className="meta-tech text-xs text-primary">01</span>
                <div>
                  <p className="text-sm font-semibold text-content-inverse">
                    Tabular Lebenslauf
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-content-inverse/60">
                    MM/YYYY left date rail, bilingual headings &amp; clean A4
                    PDF export.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[2.25rem_1fr] gap-3 border-t border-content-inverse/15 py-3.5">
                <span className="meta-tech text-xs text-primary">02</span>
                <div>
                  <p className="text-sm font-semibold text-content-inverse">
                    DIN 5008 Anschreiben
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-content-inverse/60">
                    Subject line, Eintrittstermin &amp; Gehaltsvorstellung with
                    A4 print preview.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[2.25rem_1fr] gap-3 border-t border-content-inverse/15 py-3.5">
                <span className="meta-tech text-xs text-primary">03</span>
                <div>
                  <p className="text-sm font-semibold text-content-inverse">
                    Primary-source visa links
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-content-inverse/60">
                    Paired directly with official-law Blue Card &amp;
                    Chancenkarte tools.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>

        {/* 4 numbered link columns */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-b border-content-inverse/15 py-12 md:grid-cols-4 lg:py-14">
          {footerColumns.map((col) => (
            <div key={col.num}>
              <p className="eyebrow mb-4 text-content-inverse/50">
                <span className="meta-tech text-primary">{col.num}</span>
                <span className="ml-2 text-content-inverse/85">
                  {col.label}
                </span>
              </p>
              <ul className="space-y-2.5">
                {col.items.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-content-inverse/70 transition-colors hover:text-content-inverse"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-content-inverse/70 transition-colors hover:text-content-inverse"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Massive ExpatDE bottom wordmark + legal bar */}
        <div className="pt-10 lg:pt-14">
          <Link
            href="/"
            className="block overflow-hidden"
            aria-label="ExpatDE Career home"
          >
            <span className="footer-wordmark block text-[18vw] leading-[0.82] text-content-inverse sm:text-[13vw] lg:text-[9.5rem] xl:text-[11rem]">
              Expat<span className="flag-de flag-de--on-dark">DE</span>
            </span>
          </Link>

          <div className="mt-8 flex flex-col gap-4 border-t border-content-inverse/15 pt-6 text-xs text-content-inverse/55 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-x-4 gap-y-1.5 sm:flex-row sm:flex-wrap">
              <a
                href={`mailto:${BRAND_SUPPORT_EMAIL}`}
                className="text-content-inverse/75 transition-colors hover:text-content-inverse"
              >
                {BRAND_SUPPORT_EMAIL}
              </a>
              <span
                className="hidden text-content-inverse/30 sm:inline"
                aria-hidden="true"
              >
                ·
              </span>
              <span>
                Part of the{" "}
                <a
                  href={EXPATDE_SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-content-inverse/75 underline transition-colors hover:text-content-inverse"
                >
                  ExpatDE
                </a>{" "}
                ecosystem in Germany.
              </span>
            </div>
            <p>&copy; {currentYear} ExpatDE Career</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
