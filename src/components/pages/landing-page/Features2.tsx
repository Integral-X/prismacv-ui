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

const features1 = [
  "Checks wording, verb strength, and readability on every section",
  "Catches typos and punctuation issues before you export to A4 PDF",
  "Flags vague bullets and suggests concrete, measurable phrasing",
];

const features2 = [
  "Follows DIN 5008 structure: recipient header, date, and subject line",
  "Includes earliest start date (Eintrittstermin) and gross EUR salary range",
  "Preview on an A4 sheet, copy plain text, or print directly to PDF",
];

export const Features2 = () => {
  return (
    <div className="py-16 md:py-20">
      {/* Feature 1 - Grammar Checker */}
      <section className="mx-auto mb-24 w-full max-w-7xl px-4 sm:px-6 md:mb-32 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight">
              Check grammar and clarity before you send.
            </h2>
            <p className="text-lg text-muted-foreground">
              Run inline grammar and readability checks directly inside the CV
              and Anschreiben editors.
            </p>
            <ul className="space-y-4">
              {features1.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckIcon />
                  <span className="text-base md:text-lg">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Image */}
          <div className="relative">
            <Image
              src="/images/landing-page/frame_1.svg"
              alt="Grammar checking tool interface"
              width={573}
              height={511}
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Feature 2 - Personalize Resume */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Image */}
          <div className="relative order-2 lg:order-1">
            <Image
              src="/images/landing-page/frame_2.svg"
              alt="Resume personalization interface"
              width={573}
              height={511}
              className="w-full h-auto"
            />
          </div>

          {/* Right Content */}
          <div className="space-y-6 order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight">
              Draft DIN 5008 Anschreiben from your CV
            </h2>
            <p className="text-lg text-muted-foreground">
              Link a CV, paste the job description, and generate a structured
              German cover letter ready for Mittelstand and tech hiring teams.
            </p>
            <ul className="space-y-4">
              {features2.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckIcon />
                  <span className="text-base md:text-lg">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
