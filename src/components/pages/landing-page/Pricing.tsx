"use client";

import { useState } from "react";
import { Button } from "../../ui/button";

interface PricingTier {
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  buttonText: string;
  featured?: boolean;
}

const pricingTiers: PricingTier[] = [
  {
    name: "Free",
    description:
      "Start your German job search with our tabular Lebenslauf and core tools.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      "German Lebenslauf & all 12 CV templates",
      "A4 PDF export & shareable recruiter link",
      "Job application tracker (Saved → Offer)",
      "Germany Tech & Relocation interview bank",
      "Starter AI ATS & grammar checks",
    ],
    buttonText: "Start Free",
  },
  {
    name: "Pro",
    description:
      "Built for active EU Blue Card & Chancenkarte candidates applying every week.",
    monthlyPrice: 19,
    yearlyPrice: 14,
    features: [
      "Unlimited German Lebenslauf & role-specific CVs",
      "AI DIN 5008 Anschreiben generator & PDF export",
      "Unlimited ATS job-description scoring & rewrites",
      "AI bullet impact & German-market style feedback",
      "Role-based skill gap roadmap & learning tracker",
      "Priority PDF rendering with zero watermarks",
    ],
    buttonText: "Upgrade to Pro",
    featured: true,
  },
  {
    name: "Team",
    description:
      "For career coaches, relocation agencies, and bootcamps supporting multiple candidates.",
    monthlyPrice: 39,
    yearlyPrice: 29,
    features: [
      "Everything in Pro with highest AI monthly quotas",
      "Manage up to 150 candidate CVs & Anschreiben",
      "Batch ATS scoring across German tech job boards",
      "Shared recruiter-ready CV links & review workflow",
      "Dedicated onboarding & priority email support",
      "Early access to new ExpatDE Germany career tools",
    ],
    buttonText: "Upgrade to Team",
  },
];

const CheckIcon = ({ featured }: { featured?: boolean }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`flex-shrink-0 ${featured ? "text-content-inverse" : "text-primary"}`}
  >
    <circle cx="10" cy="10" r="10" fill="currentColor" fillOpacity="0.2" />
    <path
      d="M6 10L9 13L14 7"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Pricing = () => {
  const [isYearly, setIsYearly] = useState(true);

  const getTierHref = (tierName: string): string => {
    if (tierName === "Free") {
      return "/signup";
    }
    const cycle = isYearly ? "yearly" : "monthly";
    return tierName === "Pro"
      ? `/settings/billing?plan=PRO&cycle=${cycle}`
      : `/settings/billing?plan=TEAM&cycle=${cycle}`;
  };

  return (
    <section
      className="py-16 md:py-20 bg-linear-to-b from-background to-surface-page"
      id="pricing"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-4">
            Transparent EUR Pricing for Your Move to Germany
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Start free with the German Lebenslauf builder, or upgrade to ExpatDE
            Career Pro for full DIN 5008 Anschreiben drafts and unlimited ATS
            checks.
          </p>

          {/* Toggle Switch */}
          <div className="flex items-center justify-center relative">
            <div
              className="inline-flex items-center bg-surface-page rounded-full p-1"
              role="group"
              aria-label="Billing period"
            >
              <button
                type="button"
                onClick={() => setIsYearly(false)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  !isYearly
                    ? "bg-surface-card text-content-primary shadow-sm"
                    : "bg-transparent text-content-secondary"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setIsYearly(true)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  isYearly
                    ? "bg-primary text-content-inverse shadow-sm"
                    : "bg-transparent text-content-secondary"
                }`}
              >
                Yearly
              </button>
            </div>

            {/* Save 25% Badge - Positioned beside the tabs */}
            <div className="absolute left-1/2 flex items-center ml-44 mt-8">
              <img
                src="/images/landing-page/pricing_arrow.svg"
                alt=""
                className="absolute -left-20 -top-6 w-24 h-20"
                aria-hidden="true"
              />
              <span className="text-primary font-medium relative z-10 mt-4">
                Save 25%
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-8 transition-all duration-300 ${
                tier.featured
                  ? "bg-primary text-content-inverse scale-105 shadow-2xl"
                  : "bg-surface-card border-2 border-primary/20 shadow-lg hover:shadow-xl"
              }`}
            >
              {/* Card Header */}
              <div className="mb-6">
                <h3
                  className={`text-2xl font-semibold mb-2 ${tier.featured ? "text-content-inverse" : "text-content-primary"}`}
                >
                  {tier.name}
                </h3>
                <p
                  className={`text-sm ${tier.featured ? "text-content-inverse/80" : "text-muted-foreground"}`}
                >
                  {tier.description}
                </p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span
                    className={`text-5xl font-bold ${tier.featured ? "text-content-inverse" : "text-content-primary"}`}
                  >
                    €{isYearly ? tier.yearlyPrice : tier.monthlyPrice}
                  </span>
                  <span
                    className={`text-lg ${tier.featured ? "text-content-inverse/70" : "text-muted-foreground"}`}
                  >
                    / Month
                  </span>
                </div>
              </div>

              {/* CTA Button */}
              <Button
                className={`w-full mb-8 py-6 rounded-lg text-base font-medium transition-all ${
                  tier.featured
                    ? "bg-surface-card text-primary hover:bg-surface-page"
                    : "bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-content-inverse"
                }`}
                asChild
              >
                <a href={getTierHref(tier.name)}>{tier.buttonText}</a>
              </Button>

              {/* Features */}
              <ul className="space-y-4">
                {tier.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckIcon featured={tier.featured} />
                    <span
                      className={`text-sm ${tier.featured ? "text-content-inverse" : "text-content-secondary"}`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
