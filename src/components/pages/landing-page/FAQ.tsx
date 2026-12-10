"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "../../ui/button";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "How is a German Lebenslauf different from a US resume?",
    answer:
      "German employers expect a clean, reverse-chronological tabular Lebenslauf with MM/YYYY dates on the left, concise factual impact points, language proficiency (CEFR levels), and an optional date/signature line. ExpatDE Career includes a dedicated German Lebenslauf template designed for both German Mittelstand and international tech teams.",
  },
  {
    question: "What is a DIN 5008 Anschreiben and do I still need one?",
    answer:
      "An Anschreiben is a structured German cover letter following DIN 5008 conventions — clear subject line, concise motivation, earliest start date (Eintrittstermin), and annual gross salary expectation (Gehaltsvorstellung). While some startups make it optional, German enterprises and Mittelstand recruiters still weigh it heavily.",
  },
  {
    question: "What does an ATS-friendly German CV mean?",
    answer:
      "Applicant Tracking Systems (like Personio, Workday, and Greenhouse used by German tech companies) parse plain text and standard headings. Our templates avoid broken multi-layer graphics and let you score your CV directly against any German or English job description.",
  },
  {
    question: "What file format can I export my Lebenslauf and Anschreiben in?",
    answer:
      "You can export print-ready A4 PDFs directly from ExpatDE Career, share a clean public link with recruiters, or print/save your DIN 5008 Anschreiben as an A4 PDF with one click.",
  },
  {
    question:
      "How does ExpatDE Career connect with EU Blue Card & Chancenkarte?",
    answer:
      "ExpatDE Career is part of the ExpatDE relocation ecosystem. Alongside your CV, Anschreiben, and Germany Tech & Relocation interview prep, you have direct access to our free EU Blue Card salary calculator, Chancenkarte points calculator, and blocked account comparison on expatde.com.",
  },
  {
    question: "Should I tailor my Lebenslauf for every German job application?",
    answer:
      "Yes. German recruiters screen closely for role-specific tech stack keywords, seniority alignment, and visa clarity. Use our ATS Scorer and Job Tracker to tailor each version and track applications from Saved to Offer.",
  },
  {
    question:
      "What makes ExpatDE Career different from generic resume builders?",
    answer:
      "Instead of generic US templates, ExpatDE Career is purpose-built for international professionals targeting Germany — combining tabular Lebenslauf PDFs, DIN 5008 Anschreiben generation, ATS scoring, and Germany-specific HR & relocation interview questions in one workspace.",
  },
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-20 bg-background" id="faq">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-center mb-12 md:mb-16">
          Frequently Asked Questions
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left - FAQ List */}
          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <div
                key={faq.question}
                className="border border-border-subtle rounded-lg overflow-hidden transition-all duration-300 hover:shadow-md"
              >
                <button
                  id={`faq-btn-${index}`}
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={openIndex === index ? "true" : "false"}
                  aria-controls={`faq-answer-${index}`}
                  className="w-full px-6 py-4 flex items-center justify-between text-left bg-surface-card hover:bg-surface-page transition-colors cursor-pointer"
                >
                  <span className="text-base md:text-lg font-medium pr-4">
                    {faq.question}
                  </span>
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center transition-transform duration-300 ${
                      openIndex === index ? "rotate-45" : ""
                    }`}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="text-primary"
                    >
                      <path
                        d="M8 3V13M3 8H13"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </button>
                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-btn-${index}`}
                  aria-hidden={openIndex !== index ? "true" : "false"}
                  className={`grid transition-all duration-300 ease-in-out ${
                    openIndex === index
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 py-4 bg-surface-page border-t border-border-subtle">
                      <p className="text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right - Illustration and Contact */}
          <div className="flex flex-col items-center lg:items-start">
            {/* FAQ Illustration */}
            <div className="mb-8">
              <Image
                src="/images/landing-page/faq.svg"
                alt="FAQ illustration"
                width={365}
                height={370}
                className="w-full h-auto max-w-md"
              />
            </div>

            {/* Contact Section */}
            <div className="text-center lg:text-left max-w-md">
              <p className="text-base md:text-lg text-muted-foreground mb-6">
                Can&apos;t find the answer to your question? Send us an email
                and we&apos;ll get back to you as soon as possible
              </p>
              <Button
                className="bg-primary hover:bg-primary/90 text-content-inverse px-8 py-3 rounded-md"
                asChild
              >
                <a href="mailto:hello@expatde.com">Ask Anything</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
