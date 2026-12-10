"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { Cv } from "@/modules/cv/data/mappers";
import { getSampleCvForTemplate } from "@/modules/cv/data/template-sample-cvs";
import { TemplateRenderer } from "./index";

/** 210mm × 297mm at 96 DPI = 793.7px × 1122.5px */
const A4_WIDTH_PX = 794;
const A4_HEIGHT_PX = 1123;

interface TemplateLivePreviewProps {
  templateId: string;
  cv?: Cv;
  className?: string;
}

/**
 * Renders the real A4 React `<TemplateRenderer>` scaled smoothly to fit any
 * thumbnail card (`aspect-[210/297]`). Guarantees 100% WYSIWYG fidelity, real
 * web fonts, and real studio headshots with zero clipped or blurry SVG text.
 */
export function TemplateLivePreview({
  templateId,
  cv,
  className,
}: TemplateLivePreviewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.42);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const update = () => {
      const width = node.clientWidth;
      if (width > 0) {
        setScale(width / A4_WIDTH_PX);
      }
    };

    update();

    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const previewCv = cv ?? getSampleCvForTemplate(templateId);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        "relative aspect-[210/297] w-full overflow-hidden rounded-[3px] bg-white shadow-sm ring-1 ring-border-subtle select-none",
        className
      )}
    >
      <div
        className="pointer-events-none origin-top-left"
        style={{
          width: `${A4_WIDTH_PX}px`,
          height: `${A4_HEIGHT_PX}px`,
          transform: `scale(${scale})`,
        }}
      >
        <div className="[&_.resume-paper]:shadow-none">
          <TemplateRenderer cv={previewCv} templateId={templateId} />
        </div>
      </div>
    </div>
  );
}
