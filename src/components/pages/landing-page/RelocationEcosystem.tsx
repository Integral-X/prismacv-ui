import { ArrowUpRight, Compass } from "lucide-react";
import {
  EXPATDE_RELOCATION_TOOLS,
  EXPATDE_SITE_URL,
} from "@/shared/config/brand";

export function RelocationEcosystem() {
  return (
    <section
      id="relocation-tools"
      className="border-y border-border-subtle bg-surface-page py-16 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Compass className="size-3.5" aria-hidden />
            Part of the ExpatDE Ecosystem
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-content-primary md:text-4xl">
            From Visa Eligibility to Signed German Offer
          </h2>
          <p className="mt-3 text-base text-content-secondary md:text-lg">
            Pair your German Lebenslauf and DIN 5008 Anschreiben with our free
            official-law calculators on{" "}
            <a
              href={EXPATDE_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              expatde.com
            </a>
            .
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EXPATDE_RELOCATION_TOOLS.map((tool) => (
            <a
              key={tool.title}
              href={tool.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-border-subtle bg-surface-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <div>
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h3 className="text-base font-semibold text-content-primary group-hover:text-primary">
                    {tool.title}
                  </h3>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-content-tertiary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    aria-hidden
                  />
                </div>
                <p className="text-sm leading-relaxed text-content-secondary">
                  {tool.description}
                </p>
              </div>
              <span className="mt-4 inline-block text-xs font-semibold text-primary">
                Open on expatde.com
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
