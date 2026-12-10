import type { Cv } from "@/modules/cv/data/mappers";
import { ClassicTemplate } from "./classic-template";
import { TwoColumnDisplay } from "./two-column-display";
import { CreativeTemplate } from "./creative-template";
import { LebenslaufTemplate } from "./lebenslauf-template";
import { EditorialTemplate } from "./editorial-template";
import { SidebarTemplate } from "./sidebar-template";
import { ExecutiveTemplate } from "./executive-template";

type TemplateLayout = "single" | "two-column";
type TemplateCategory = "professional" | "modern" | "creative";

interface TemplateConfig {
  layout: TemplateLayout;
  category: TemplateCategory;
  accentColor: string;
}

const TEMPLATE_MAP: Record<string, TemplateConfig> = {
  // 12 Curated Germany & EU Templates
  lebenslauf: {
    layout: "single",
    category: "professional",
    accentColor: "var(--resume-navy)",
  },
  "berlin-tech": {
    layout: "single",
    category: "modern",
    accentColor: "var(--resume-orange)",
  },
  "frankfurt-executive": {
    layout: "single",
    category: "professional",
    accentColor: "var(--resume-ink)",
  },
  "munich-mittelstand": {
    layout: "two-column",
    category: "professional",
    accentColor: "var(--resume-slate)",
  },
  "hamburg-minimal": {
    layout: "single",
    category: "modern",
    accentColor: "var(--resume-ink)",
  },
  "blue-card-compact": {
    layout: "two-column",
    category: "modern",
    accentColor: "var(--resume-orange)",
  },
  "heidelberg-academic": {
    layout: "single",
    category: "professional",
    accentColor: "var(--resume-slate)",
  },
  "cologne-studio": {
    layout: "two-column",
    category: "creative",
    accentColor: "var(--resume-orange)",
  },
  "stuttgart-precision": {
    layout: "single",
    category: "professional",
    accentColor: "var(--resume-navy)",
  },
  "zurich-classic": {
    layout: "single",
    category: "professional",
    accentColor: "var(--resume-ink)",
  },
  "amsterdam-product": {
    layout: "two-column",
    category: "modern",
    accentColor: "var(--resume-blue)",
  },
  "vienna-editorial": {
    layout: "single",
    category: "creative",
    accentColor: "var(--resume-orange)",
  },

  // Backward-compatible legacy template aliases
  classic: {
    layout: "single",
    category: "professional",
    accentColor: "var(--resume-ink)",
  },
  horizon: {
    layout: "two-column",
    category: "professional",
    accentColor: "var(--resume-orange)",
  },
  prism: {
    layout: "two-column",
    category: "modern",
    accentColor: "var(--resume-slate)",
  },
  executive: {
    layout: "single",
    category: "professional",
    accentColor: "var(--resume-ink)",
  },
  nova: {
    layout: "single",
    category: "modern",
    accentColor: "var(--resume-navy)",
  },
  mosaic: {
    layout: "two-column",
    category: "creative",
    accentColor: "var(--resume-orange)",
  },
  pinnacle: {
    layout: "two-column",
    category: "professional",
    accentColor: "var(--resume-slate)",
  },
  slate: {
    layout: "single",
    category: "modern",
    accentColor: "var(--resume-ink)",
  },
  vivid: {
    layout: "single",
    category: "creative",
    accentColor: "var(--resume-orange)",
  },
};

/** Whether the editor renders this template inline (edit) or read-only. */
export type RenderMode = "edit" | "preview";

export interface TemplateProps {
  cv: Cv;
  accentColor: string;
}

export function resolveTemplate(templateId: string | null | undefined) {
  const config = TEMPLATE_MAP[templateId ?? ""] ?? TEMPLATE_MAP["lebenslauf"];
  return config;
}

/**
 * Whether the resolved template has an inline-editable counterpart.
 * Only legacy generic two-column templates use `TwoColumnEditable`; our
 * bespoke multi-surface layouts (`munich-mittelstand`, `blue-card-compact`,
 * `amsterdam-product`, `cologne-studio`) render their exact display layout
 * alongside the structured section forms so WYSIWYG parity is 100%.
 */
const BESPOKE_TEMPLATES = new Set([
  "lebenslauf",
  "berlin-tech",
  "frankfurt-executive",
  "munich-mittelstand",
  "hamburg-minimal",
  "blue-card-compact",
  "heidelberg-academic",
  "cologne-studio",
  "stuttgart-precision",
  "zurich-classic",
  "amsterdam-product",
  "vienna-editorial",
]);

export function templateSupportsInlineEditing(
  templateId: string | null | undefined
): boolean {
  if (templateId && BESPOKE_TEMPLATES.has(templateId)) {
    return false;
  }
  const config = resolveTemplate(templateId);
  return config.category !== "creative" && config.layout === "two-column";
}

/**
 * Display renderer — pure and server-safe. Used by template galleries,
 * editor live preview, print, and public CV paths.
 */
export function TemplateRenderer({
  cv,
  templateId,
}: {
  cv: Cv;
  templateId?: string | null;
}) {
  const config = resolveTemplate(templateId);

  switch (templateId) {
    case "lebenslauf":
      return (
        <LebenslaufTemplate
          cv={cv}
          accentColor={config.accentColor}
          variant="din"
        />
      );
    case "stuttgart-precision":
      return (
        <LebenslaufTemplate
          cv={cv}
          accentColor={config.accentColor}
          variant="stuttgart"
        />
      );
    case "munich-mittelstand":
      return (
        <SidebarTemplate
          cv={cv}
          accentColor={config.accentColor}
          variant="dark-left"
        />
      );
    case "blue-card-compact":
      return (
        <SidebarTemplate
          cv={cv}
          accentColor={config.accentColor}
          variant="masthead-right"
        />
      );
    case "amsterdam-product":
      return (
        <SidebarTemplate
          cv={cv}
          accentColor={config.accentColor}
          variant="tinted-left"
        />
      );
    case "berlin-tech":
      return (
        <EditorialTemplate
          cv={cv}
          accentColor={config.accentColor}
          variant="tech"
        />
      );
    case "hamburg-minimal":
      return (
        <EditorialTemplate
          cv={cv}
          accentColor={config.accentColor}
          variant="swiss"
        />
      );
    case "vienna-editorial":
      return (
        <EditorialTemplate
          cv={cv}
          accentColor={config.accentColor}
          variant="editorial"
        />
      );
    case "frankfurt-executive":
      return (
        <ExecutiveTemplate
          cv={cv}
          accentColor={config.accentColor}
          variant="frankfurt"
        />
      );
    case "heidelberg-academic":
      return (
        <ExecutiveTemplate
          cv={cv}
          accentColor={config.accentColor}
          variant="academic"
        />
      );
    case "zurich-classic":
      return (
        <ExecutiveTemplate
          cv={cv}
          accentColor={config.accentColor}
          variant="dach"
        />
      );
    case "cologne-studio":
      return <CreativeTemplate cv={cv} accentColor={config.accentColor} />;
    default:
      break;
  }

  if (config.category === "creative") {
    return <CreativeTemplate cv={cv} accentColor={config.accentColor} />;
  }

  if (config.layout === "two-column") {
    return <TwoColumnDisplay cv={cv} accentColor={config.accentColor} />;
  }

  return <ClassicTemplate cv={cv} accentColor={config.accentColor} />;
}
