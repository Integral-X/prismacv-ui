"use client";

import * as React from "react";
import Link from "next/link";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { TemplateLivePreview } from "@/modules/cv/components/templates/template-live-preview";

const featuredTemplates = [
  {
    id: "lebenslauf",
    name: "DIN Lebenslauf",
    tag: "Tabular · Bewerbungsfoto",
  },
  {
    id: "munich-mittelstand",
    name: "Munich Engineering",
    tag: "Dark Sidebar · Portrait",
  },
  {
    id: "berlin-tech",
    name: "Berlin Tech",
    tag: "Single-Column ATS",
  },
  {
    id: "frankfurt-executive",
    name: "Frankfurt Executive",
    tag: "DACH Leadership Serif",
  },
  {
    id: "cologne-studio",
    name: "Cologne Studio",
    tag: "Accent Banner · Case Studies",
  },
  {
    id: "vienna-editorial",
    name: "Vienna Editorial",
    tag: "Publication Masthead",
  },
];

export const TemplatePicker = () => {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section
      id="templates"
      className="relative overflow-hidden border-y border-border-subtle bg-surface-elevated py-16 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="eyebrow mb-2 text-primary">12 Curated A4 Layouts</p>
          <h2 className="text-3xl font-semibold text-content-primary md:text-4xl lg:text-5xl">
            German Lebenslauf &amp; ATS-Ready CV Templates
          </h2>
          <p className="mt-3 text-base text-content-secondary">
            Switch between DIN tabular formats with Bewerbungsfoto portraits,
            Munich two-column sidebars, and Berlin single-column tech CVs
            without re-entering your history.
          </p>
        </div>

        <div className="relative w-full">
          <Carousel
            setApi={setApi}
            className="w-full"
            opts={{
              loop: true,
              align: "center",
              slidesToScroll: 1,
            }}
          >
            <CarouselContent className="-ml-3 py-4 md:-ml-5">
              {featuredTemplates.map((item, index) => (
                <CarouselItem
                  key={item.id}
                  className="basis-full pl-3 sm:basis-1/2 md:basis-1/3 md:pl-5"
                >
                  <Card
                    className={cn(
                      "overflow-hidden border bg-surface-card p-0 transition-all duration-300",
                      current === index
                        ? "z-10 scale-100 border-2 border-primary shadow-xl"
                        : "scale-[0.94] border-border-subtle opacity-80 hover:opacity-100"
                    )}
                  >
                    <CardContent className="bg-surface-page p-4">
                      <TemplateLivePreview templateId={item.id} />
                    </CardContent>
                    <div className="flex items-center justify-between border-t border-border-subtle px-4 py-3">
                      <span className="text-sm font-semibold text-content-primary">
                        {item.name}
                      </span>
                      <span className="text-[11px] font-medium text-content-tertiary">
                        {item.tag}
                      </span>
                    </div>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {/* Pagination Dots */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {featuredTemplates.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => api?.scrollTo(index)}
                className="group flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                aria-label={`Show ${item.name}`}
                aria-current={current === index ? "true" : undefined}
              >
                <span
                  className={cn(
                    "size-2.5 rounded-full transition-all duration-300",
                    current === index
                      ? "scale-125 bg-primary"
                      : "bg-border-strong/50 group-hover:bg-border-strong"
                  )}
                />
              </button>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Button asChild size="lg">
              <Link href="/templates">Explore All 12 Templates</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
