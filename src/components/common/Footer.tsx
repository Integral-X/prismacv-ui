"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/common/brand-logo";
import { EXPATDE_SITE_URL } from "@/shared/config/brand";

const footerSections = [
  {
    title: "Career Tools",
    links: [
      {
        label: "German Lebenslauf Builder",
        href: "/onboarding/select-template",
        highlighted: true,
      },
      { label: "DIN 5008 Anschreiben", href: "/cover-letters" },
      { label: "ATS Match Scorer", href: "/ats-scorer" },
      { label: "Germany Interview Prep", href: "/interview" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Germany Relocation",
    links: [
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
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
      { label: "Cookie Preferences", href: "/cookie-preferences" },
    ],
  },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-surface-page pt-14 pb-8">
      <div className="container mx-auto px-4">
        <div className="mb-12 grid grid-cols-1 gap-8 border-b border-border-subtle pb-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="mb-4 inline-block">
              <BrandLogo />
            </Link>
            <p className="max-w-xs text-sm text-content-secondary">
              Build German-standard Lebenslauf CVs, DIN 5008 Anschreiben, and
              manage your German tech job search in one workspace.
            </p>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-lg font-semibold">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground transition-colors hover:text-primary"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className={`text-muted-foreground transition-colors hover:text-primary ${
                          "highlighted" in link && link.highlighted
                            ? "text-primary"
                            : ""
                        }`}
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

        <div className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
          <div className="flex items-center gap-2">
            <span className="text-lg">©</span>
            <span>{currentYear} ExpatDE Career. All rights reserved.</span>
          </div>
          <div className="flex gap-6 text-xs sm:text-sm">
            <Link
              href="/privacy-policy"
              className="hover:text-primary transition-colors"
            >
              Privacy policy
            </Link>
            <Link
              href="/terms-of-service"
              className="hover:text-primary transition-colors"
            >
              Terms of service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
