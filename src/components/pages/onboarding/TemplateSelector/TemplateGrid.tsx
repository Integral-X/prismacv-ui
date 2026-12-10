"use client";

import * as React from "react";
import { Camera, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { TemplateLivePreview } from "@/modules/cv/components/templates/template-live-preview";
import { Template } from "./types";

interface TemplateGridProps {
  templates: Template[];
  selectedTemplate: string | null;
  onSelect: (templateId: string) => void;
  onClearFilters: () => void;
}

export const TemplateGrid = ({
  templates,
  selectedTemplate,
  onSelect,
  onClearFilters,
}: TemplateGridProps) => {
  const cardRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const focusTemplateByIndex = React.useCallback(
    (targetIndex: number) => {
      if (templates.length === 0) return;
      const normalized = (targetIndex + templates.length) % templates.length;
      cardRefs.current[normalized]?.focus();
    },
    [templates.length]
  );

  const handleTemplateKeyDown = React.useCallback(
    (
      e: React.KeyboardEvent<HTMLButtonElement>,
      templateId: string,
      index: number
    ) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onSelect(templateId);
        return;
      }

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        focusTemplateByIndex(index + 1);
        return;
      }

      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        focusTemplateByIndex(index - 1);
      }
    },
    [focusTemplateByIndex, onSelect]
  );

  if (templates.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="mb-4 text-content-muted">
          No templates match your filters
        </p>
        <Button variant="outline" onClick={onClearFilters}>
          Clear filters
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {templates.map((template, index) => {
        const isSelected = selectedTemplate === template.id;
        return (
          <button
            type="button"
            key={template.id}
            ref={(node) => {
              cardRefs.current[index] = node;
            }}
            tabIndex={
              isSelected || (selectedTemplate === null && index === 0) ? 0 : -1
            }
            aria-label={`${template.name} template`}
            aria-current={isSelected ? "true" : undefined}
            onClick={() => onSelect(template.id)}
            onKeyDown={(e) => handleTemplateKeyDown(e, template.id, index)}
            className={cn(
              "group relative flex cursor-pointer flex-col overflow-hidden rounded-lg border-2 bg-surface-card text-left transition-all duration-200",
              "hover:-translate-y-0.5 hover:shadow-xl",
              "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
              isSelected
                ? "border-primary shadow-lg"
                : "border-border-subtle hover:border-border-strong"
            )}
          >
            {/* Framed Live A4 Sheet */}
            <div className="w-full border-b border-border-subtle bg-surface-elevated p-4">
              <TemplateLivePreview templateId={template.id} />
            </div>

            {/* Selection Indicator */}
            {isSelected && (
              <div className="absolute top-3 right-3 z-10 flex size-8 items-center justify-center rounded-full bg-primary shadow-md">
                <Check className="size-4 text-content-inverse" />
              </div>
            )}

            {/* Template Name & Metadata */}
            <div className="flex w-full items-center justify-between gap-2 px-4 py-3.5">
              <p className="text-sm font-semibold text-content-primary">
                {template.name}
              </p>
              <div className="flex items-center gap-1.5">
                {template.hasHeadshot && (
                  <span
                    className="inline-flex items-center gap-1 rounded bg-surface-page px-1.5 py-0.5 text-[10.5px] font-medium text-content-secondary"
                    title="Supports Bewerbungsfoto headshot"
                  >
                    <Camera className="size-3 text-primary" />
                    Photo
                  </span>
                )}
                <span className="rounded bg-surface-page px-1.5 py-0.5 text-[10.5px] font-medium capitalize text-content-secondary">
                  {template.layout === "single" ? "1-Col" : "2-Col"}
                </span>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
};
