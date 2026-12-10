"use client";

import Link from "next/link";

const roadmapSteps = [
  {
    id: 1,
    title: "Build Your Lebenslauf",
    description:
      "Start from our German tabular Lebenslauf template or import your existing PDF or LinkedIn profile.",
    icon: (
      <svg
        className="w-8 h-8 text-content-inverse"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
        <circle cx="12" cy="12" r="3" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Draft DIN 5008 Anschreiben",
    description:
      "Generate a German-format cover letter with your start date and gross EUR salary expectation, then print to A4 PDF.",
    icon: (
      <svg
        className="w-8 h-8 text-content-inverse"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Score Against Job Ads",
    description:
      "Paste the job posting into the ATS Scorer to catch missing stack keywords and close skill gaps.",
    icon: (
      <svg
        className="w-8 h-8 text-content-inverse"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
        />
      </svg>
    ),
  },
  {
    id: 4,
    title: "Prepare for Interviews",
    description:
      "Practice Germany Tech & Relocation questions covering Gehaltsvorstellung, Kündigungsfrist, Probearbeit, and ANABIN.",
    icon: (
      <svg
        className="w-8 h-8 text-content-inverse"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
        />
      </svg>
    ),
  },
];

export const LearningRoadmap = () => {
  return (
    <section className="py-16 md:py-20 bg-surface-page">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-4">
            Four Steps From First Draft to Interview
          </h2>
          <p className="text-lg text-muted-foreground">
            One workflow for German applications: Lebenslauf, DIN 5008
            Anschreiben, ATS keyword check, and relocation interview prep.
          </p>
        </div>

        {/* Roadmap Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {roadmapSteps.map((step) => (
            <div
              key={step.id}
              className="bg-surface-card rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-border-subtle"
            >
              {/* Icon */}
              <div className="mb-6">
                <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center">
                  {step.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-3 text-content-primary">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {step.description}
              </p>

              {/* Learn More Link */}
              <Link
                href="/skills"
                className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all group"
              >
                Learn more
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
