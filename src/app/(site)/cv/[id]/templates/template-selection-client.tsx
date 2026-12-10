"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, Check } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Cv, CvTemplate } from "@/modules/cv/data/mappers";
import { updateCvAction } from "@/modules/cv/data/actions";
import { TemplateLivePreview } from "@/modules/cv/components/templates/template-live-preview";

type CategoryFilter = "all" | "professional" | "modern" | "creative";

interface TemplateSelectionClientProps {
  cv: Cv;
  templates: CvTemplate[];
}

export function TemplateSelectionClient({
  cv,
  templates,
}: TemplateSelectionClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");

  const hasUserContent = Boolean(
    cv.personalInfo?.fullName ||
    cv.experiences.length > 0 ||
    cv.education.length > 0 ||
    cv.skills.length > 0
  );

  const filtered =
    activeFilter === "all"
      ? templates
      : templates.filter((t) => t.category === activeFilter);

  function handleSelect(templateId: string) {
    if (templateId === cv.templateId) return;

    startTransition(async () => {
      const result = await updateCvAction(cv.id, { templateId });
      if (result.ok) {
        toast.success("Template updated.");
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  }

  const filters: { label: string; value: CategoryFilter }[] = [
    { label: "All 12", value: "all" },
    { label: "Professional", value: "professional" },
    { label: "Modern", value: "modern" },
    { label: "Editorial & Studio", value: "creative" },
  ];

  return (
    <div className="min-h-screen bg-surface-page">
      <div className="mx-auto max-w-6xl px-4 py-8">
        {/* Header */}
        <div className="mb-6 flex items-center gap-4">
          <Link href={`/cv/${cv.id}/edit`}>
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-1 h-4 w-4" />
              Back to Editor
            </Button>
          </Link>
          <div>
            <h1 className="text-xl font-semibold text-content-primary">
              Switch Template
            </h1>
            <p className="text-xs text-content-secondary">
              {hasUserContent
                ? "Previewing your live CV content across all 12 A4 layouts"
                : "Previewing sample layouts — your CV sections stay intact when switching"}
            </p>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {filters.map((f) => (
            <Button
              key={f.value}
              variant={activeFilter === f.value ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(f.value)}
            >
              {f.label}
            </Button>
          ))}
        </div>

        {/* Template grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((template) => {
            const isSelected = cv.templateId === template.id;

            return (
              <div
                key={template.id}
                role="button"
                tabIndex={isPending ? -1 : 0}
                aria-label={`Select ${template.name} template`}
                aria-pressed={isSelected ? "true" : "false"}
                aria-disabled={isPending ? "true" : "false"}
                onClick={() => handleSelect(template.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect(template.id);
                  }
                }}
                className={cn(
                  "relative cursor-pointer overflow-hidden rounded-lg border-2 bg-surface-card transition-all hover:shadow-lg",
                  isPending && "pointer-events-none opacity-60",
                  isSelected
                    ? "border-primary shadow-md"
                    : "border-border-subtle hover:border-border-strong"
                )}
              >
                <div className="border-b border-border-subtle bg-surface-elevated p-4">
                  <TemplateLivePreview
                    templateId={template.id}
                    cv={hasUserContent ? cv : undefined}
                  />
                </div>
                {isSelected && (
                  <div className="absolute top-3 right-3 flex size-7 items-center justify-center rounded-full bg-primary text-content-inverse shadow-md">
                    <Check className="size-4" />
                  </div>
                )}
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-sm font-semibold text-content-primary">
                    {template.name}
                  </span>
                  <Badge variant="outline" className="text-xs capitalize">
                    {template.layout === "single" ? "1-Col" : "2-Col"}
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
