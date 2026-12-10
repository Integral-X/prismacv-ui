"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Camera, Eye, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { CvTemplate } from "@/modules/cv/data/mappers";
import { createCvAction } from "@/modules/cv/data/actions";
import { getSampleCvForTemplate } from "@/modules/cv/data/template-sample-cvs";
import { TemplateRenderer } from "@/modules/cv/components/templates";
import { TemplateLivePreview } from "@/modules/cv/components/templates/template-live-preview";

type CategoryFilter = "all" | "professional" | "modern" | "creative";

const TEMPLATE_SUBTITLES: Record<string, string> = {
  lebenslauf: "Tabular MM/YYYY rail, Bewerbungsfoto & signature footer",
  "berlin-tech": "Skills-first stack matrix built for Berlin tech ATS",
  "frankfurt-executive": "Double-ruled serif layout for VP, Finance & Board",
  "munich-mittelstand": "Dark-slate technical sidebar with circular portrait",
  "hamburg-minimal": "Asymmetric Swiss grid with generous whitespace",
  "blue-card-compact": "High-density 1-page format with dark masthead",
  "heidelberg-academic": "Publications & degrees prioritized for research",
  "cologne-studio": "Signal-orange masthead banner & case-study cards",
  "stuttgart-precision": "Warm header band & solid DIN navy section bars",
  "zurich-classic": "Centered portrait & timeless DACH corporate hierarchy",
  "amsterdam-product": "Tinted capability sidebar & impact-first main column",
  "vienna-editorial": "ExpatDE publication rule & numbered serif sections",
};

interface TemplatesGalleryClientProps {
  templates: CvTemplate[];
}

export function TemplatesGalleryClient({
  templates,
}: TemplatesGalleryClientProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");
  const [pendingTemplateId, setPendingTemplateId] = useState<string | null>(
    null
  );
  const [previewTemplate, setPreviewTemplate] = useState<CvTemplate | null>(
    null
  );
  const router = useRouter();

  const filtered =
    activeFilter === "all"
      ? templates
      : templates.filter((t) => t.category === activeFilter);

  const filters: { label: string; value: CategoryFilter }[] = [
    { label: "All 12 Templates", value: "all" },
    { label: "Professional & DIN", value: "professional" },
    { label: "Modern & Tech", value: "modern" },
    { label: "Editorial & Studio", value: "creative" },
  ];

  const toTemplateSelection = (templateId: string): string =>
    `/onboarding/select-template?templateId=${encodeURIComponent(templateId)}`;

  function toLoginWithTemplateRedirect(templateId: string): string {
    const redirectPath = toTemplateSelection(templateId);
    return `/login?redirect=${encodeURIComponent(redirectPath)}`;
  }

  async function handleUseTemplate(template: CvTemplate): Promise<void> {
    setPendingTemplateId(template.id);

    const result = await createCvAction({
      title: `${template.name} CV`,
      templateId: template.id,
    });

    setPendingTemplateId(null);

    if (result.ok && result.redirectTo) {
      router.push(result.redirectTo);
      return;
    }

    if (!result.ok && result.code === "unauthorized") {
      router.push(toLoginWithTemplateRedirect(template.id));
      return;
    }

    if (!result.ok) {
      toast.error(result.message);
    }
  }

  return (
    <div className="min-h-screen bg-surface-page">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="eyebrow mb-2 text-primary">A4 Print-Proportioned</p>
          <h1 className="text-3xl font-semibold tracking-tight text-content-primary sm:text-4xl">
            German Lebenslauf &amp; European CV Templates
          </h1>
          <p className="mt-3 text-base text-content-secondary">
            12 distinct A4 layouts rendered directly from the live print engine
            — including German tabular Lebenslauf formats with Bewerbungsfoto
            support and single-column ATS layouts.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <Button
              key={f.value}
              variant={activeFilter === f.value ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(f.value)}
              aria-pressed={activeFilter === f.value}
            >
              {f.label}
            </Button>
          ))}
        </div>

        {/* Template grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((template) => (
            <div
              key={template.id}
              aria-label={`${template.name} template`}
              className="group flex flex-col overflow-hidden rounded-lg border border-border-subtle bg-surface-card transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-xl"
            >
              {/* Framed A4 Live Sheet */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => setPreviewTemplate(template)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setPreviewTemplate(template);
                  }
                }}
                aria-label={`Preview ${template.name} at full size`}
                className="relative cursor-pointer border-b border-border-subtle bg-surface-elevated p-4 sm:p-5"
              >
                <div className="transition-transform duration-300 group-hover:scale-[1.015]">
                  <TemplateLivePreview templateId={template.id} />
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-dark/90 px-3 py-1.5 text-xs font-semibold text-text-on-dark shadow-md">
                    <Eye className="size-3.5" />
                    Inspect Full A4 Sheet
                  </span>
                </div>
              </div>

              {/* Card footer */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-semibold text-content-primary">
                      {template.name}
                    </h3>
                    <Badge
                      variant="secondary"
                      className="text-[11px] capitalize"
                    >
                      {template.category}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-content-secondary">
                    {TEMPLATE_SUBTITLES[template.id] ??
                      "Clean A4 layout for German & EU applications"}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="rounded bg-surface-page px-2 py-0.5 text-[11px] font-medium text-content-secondary">
                      {template.layout === "single"
                        ? "Single Column"
                        : "Two Columns"}
                    </span>
                    {template.hasHeadshot && (
                      <span className="inline-flex items-center gap-1 rounded bg-surface-page px-2 py-0.5 text-[11px] font-medium text-content-secondary">
                        <Camera className="size-3 text-primary" />
                        Bewerbungsfoto
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-[auto_1fr] gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPreviewTemplate(template)}
                  >
                    <Eye className="size-3.5" />
                    Preview
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => {
                      void handleUseTemplate(template);
                    }}
                    disabled={pendingTemplateId !== null}
                  >
                    {pendingTemplateId === template.id ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : null}
                    Use Template
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-12 text-center text-content-secondary">
            No templates found for this category.
          </div>
        )}
      </div>

      {/* Full-size A4 Lightbox Modal */}
      <Dialog
        open={previewTemplate !== null}
        onOpenChange={(open) => {
          if (!open) setPreviewTemplate(null);
        }}
      >
        <DialogContent className="max-h-[92vh] max-w-[880px] overflow-y-auto bg-surface-elevated p-4 sm:p-6">
          {previewTemplate && (
            <>
              <DialogHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <DialogTitle className="text-xl text-content-primary">
                    {previewTemplate.name}
                  </DialogTitle>
                  <DialogDescription className="text-xs text-content-secondary">
                    {TEMPLATE_SUBTITLES[previewTemplate.id]}
                  </DialogDescription>
                </div>
                <Button
                  size="sm"
                  className="sm:mr-6"
                  onClick={() => {
                    void handleUseTemplate(previewTemplate);
                  }}
                  disabled={pendingTemplateId !== null}
                >
                  {pendingTemplateId === previewTemplate.id ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : null}
                  Use This Template
                </Button>
              </DialogHeader>
              <div className="mt-2 overflow-x-auto pb-2">
                <TemplateRenderer
                  cv={getSampleCvForTemplate(previewTemplate.id)}
                  templateId={previewTemplate.id}
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
