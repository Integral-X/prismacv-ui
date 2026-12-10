"use client";

import Image from "next/image";

const CheckIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="flex-shrink-0"
  >
    <circle cx="12" cy="12" r="10" className="fill-primary" fillOpacity="0.2" />
    <circle cx="12" cy="12" r="8" className="fill-primary" />
    <path
      d="M8 12L11 15L16 9"
      stroke="currentColor"
      className="text-primary-foreground"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const customizationFeatures = [
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        <text
          x="6"
          y="18"
          fontSize="16"
          className="fill-primary"
          fontWeight="bold"
        >
          T
        </text>
      </svg>
    ),
    title: "Tabular Lebenslauf & Two-Column Layouts",
    description:
      "Switch between our German tabular Lebenslauf, single-column classic, and two-column templates without re-entering data.",
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        <circle
          cx="12"
          cy="12"
          r="8"
          fill="none"
          className="stroke-primary"
          strokeWidth="2"
        />
        <circle cx="8" cy="12" r="2" className="fill-primary" />
        <circle cx="16" cy="12" r="2" className="fill-feedback-warning" />
      </svg>
    ),
    title: "Section Ordering & Visibility",
    description:
      "Reorder sections, rename headings for German or English roles, and hide sections that are not relevant.",
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        <circle
          cx="12"
          cy="12"
          r="8"
          fill="none"
          className="stroke-primary"
          strokeWidth="2"
        />
        <path
          d="M12 8V12L15 15"
          className="stroke-primary"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
    title: "Clean A4 PDF Export",
    description:
      "Export print-ready A4 PDFs with consistent margins, readable text layers, and a shareable public link.",
  },
];

const atsFeatures = [
  "Compare your CV against any German or English job description to see matched and missing keywords.",
  "Structured plain-text hierarchy parsed cleanly by Personio, Workday, and Greenhouse.",
  "Actionable section-by-section feedback instead of vague scores.",
];

const resumeSections = [
  {
    text: "Core career sections: ",
    highlights: ["Work Experience", "Education", "Skills", "Summary"],
  },
  {
    text: "Technical and project proof: ",
    highlights: ["Projects", "Certifications", "Custom Sections"],
  },
  {
    text: "German-market essentials: ",
    highlights: ["Languages (CEFR)", "MM/YYYY Date Rail"],
    extraText: " and ",
    extraHighlights: ["Place & Date Footer"],
  },
];

export const Features4 = () => {
  return (
    <div className="py-16 md:py-20">
      {/* Feature 5 - Customize Every Detail */}
      <section className="mx-auto mb-24 w-full max-w-7xl px-4 sm:px-6 md:mb-32 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight">
              Control Layout Without Fighting Word
            </h2>
            <p className="text-lg text-muted-foreground">
              Edit structured fields once and render clean A4 pages that stay
              aligned when you add or reorder roles.
            </p>
            <ul className="space-y-6">
              {customizationFeatures.map((feature, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="mt-1">{feature.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-base md:text-lg font-semibold mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Image */}
          <div className="relative">
            <Image
              src="/images/landing-page/frame_5.svg"
              alt="Customization tools interface"
              width={573}
              height={511}
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Feature 6 - ATS Score */}
      <section className="mx-auto mb-24 w-full max-w-7xl px-4 sm:px-6 md:mb-32 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Image */}
          <div className="relative order-2 lg:order-1">
            <Image
              src="/images/landing-page/frame_6.svg"
              alt="ATS score optimization interface"
              width={573}
              height={511}
              className="w-full h-auto"
            />
          </div>

          {/* Right Content */}
          <div className="space-y-6 order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight">
              Check ATS Keyword Coverage
            </h2>
            <p className="text-lg text-muted-foreground">
              Verify how your Lebenslauf matches the job description before you
              submit through a German recruiter portal.
            </p>
            <ul className="space-y-4">
              {atsFeatures.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckIcon />
                  <span className="text-base md:text-lg">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Feature 7 - Resume Sections */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight">
              Structured Sections Expected by German Recruiters
            </h2>
            <ul className="space-y-4">
              {resumeSections.map((section, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckIcon />
                  <div className="text-base md:text-lg">
                    <span className="text-muted-foreground">
                      {section.text}
                    </span>
                    {section.highlights.map((highlight, idx) => (
                      <span key={idx}>
                        <span className="text-primary font-medium">
                          {highlight}
                        </span>
                        {idx < section.highlights.length - 1 && (
                          <span className="text-muted-foreground">, </span>
                        )}
                      </span>
                    ))}
                    {section.extraText && (
                      <>
                        <span className="text-muted-foreground">
                          {section.extraText}
                        </span>
                        {section.extraHighlights?.map((highlight, idx) => (
                          <span key={idx} className="text-primary font-medium">
                            {highlight}
                          </span>
                        ))}
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Image */}
          <div className="relative">
            <Image
              src="/images/landing-page/frame_7.svg"
              alt="Resume sections interface"
              width={573}
              height={511}
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
