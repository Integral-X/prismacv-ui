import type { ReactNode } from "react";
import {
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";
import type {
  Certification,
  Education,
  Experience,
  Language,
  PersonalInfo,
  Project,
  Skill,
} from "@/modules/cv/data/mappers";

/**
 * Shared, print-proportioned A4 resume primitives. Pure & server-renderable.
 */

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatDateRange(
  start: Date | null | undefined,
  end: Date | null | undefined,
  current: boolean
): string {
  if (!start) return "";
  const startStr = formatDate(start);
  if (current) return `${startStr} – Present`;
  if (end) return `${startStr} – ${formatDate(end)}`;
  return startStr;
}

export function formatGermanMonthYear(date: Date | null | undefined): string {
  if (!date) return "";
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const year = date.getUTCFullYear();
  return `${month}/${year}`;
}

export function formatGermanRange(
  start: Date | null | undefined,
  end: Date | null | undefined,
  current?: boolean
): string {
  const startStr = formatGermanMonthYear(start);
  const endStr = current ? "Present" : formatGermanMonthYear(end);
  if (!startStr && !endStr) return "";
  if (!endStr) return startStr;
  return `${startStr} – ${endStr}`;
}

export function HeadshotAvatar({
  url,
  name,
  shape = "circle",
  sizeClass = "size-[22mm]",
  className = "",
}: {
  url: string | null | undefined;
  name?: string | null;
  shape?: "circle" | "rect";
  sizeClass?: string;
  className?: string;
}) {
  if (!url) return null;
  const radius = shape === "rect" ? "rounded-[3px]" : "rounded-full";
  return (
    <img
      src={url}
      alt={name ? `${name} portrait` : "Candidate portrait"}
      className={`shrink-0 object-cover object-top ${radius} ${sizeClass} ${className}`}
    />
  );
}

export function Section({
  title,
  accentColor,
  children,
}: {
  title: string;
  accentColor?: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-2.5">
      <h2
        className="border-b-[1.5px] border-border-subtle pb-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-content-primary"
        style={
          accentColor
            ? { color: accentColor, borderColor: accentColor }
            : undefined
        }
      >
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}

export function ContactValue({
  icon: Icon,
  value,
  accentColor,
  light = false,
}: {
  icon: LucideIcon;
  value: string;
  accentColor?: string;
  light?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 ${
        light ? "text-content-inverse/85" : "text-content-secondary"
      }`}
    >
      <Icon
        className="size-3 shrink-0"
        style={
          !light && accentColor
            ? { color: accentColor }
            : light
              ? { opacity: 0.85 }
              : undefined
        }
      />
      <span className="truncate">{value}</span>
    </span>
  );
}

export function ContactRow({
  info,
  accentColor,
  centered = false,
  light = false,
}: {
  info: PersonalInfo;
  accentColor?: string;
  centered?: boolean;
  light?: boolean;
}) {
  return (
    <div
      className={`flex flex-wrap gap-x-4 gap-y-1 text-[11px] ${
        centered ? "justify-center" : ""
      }`}
    >
      {info.location && (
        <ContactValue
          icon={MapPin}
          value={info.location}
          accentColor={accentColor}
          light={light}
        />
      )}
      {info.phone && (
        <ContactValue
          icon={Phone}
          value={info.phone}
          accentColor={accentColor}
          light={light}
        />
      )}
      {info.email && (
        <ContactValue
          icon={Mail}
          value={info.email}
          accentColor={accentColor}
          light={light}
        />
      )}
      {info.linkedinUrl && (
        <ContactValue
          icon={Linkedin}
          value={info.linkedinUrl.replace(/^https?:\/\/(www\.)?/, "")}
          accentColor={accentColor}
          light={light}
        />
      )}
      {info.website && (
        <ContactValue
          icon={Globe}
          value={info.website.replace(/^https?:\/\/(www\.)?/, "")}
          accentColor={accentColor}
          light={light}
        />
      )}
    </div>
  );
}

/** Display-only header (name + contact row + optional portrait). */
export function ResumeHeader({
  info,
  accentColor,
  centered = false,
  showAvatar = true,
  avatarShape = "circle",
}: {
  info: PersonalInfo;
  accentColor: string;
  centered?: boolean;
  showAvatar?: boolean;
  avatarShape?: "circle" | "rect";
}) {
  if (centered) {
    return (
      <header className="border-b border-border-subtle pb-4 text-center">
        {showAvatar && info.avatarUrl && (
          <div className="mb-3 flex justify-center">
            <HeadshotAvatar
              url={info.avatarUrl}
              name={info.fullName}
              shape={avatarShape}
              sizeClass={
                avatarShape === "rect" ? "w-[22mm] h-[28mm]" : "size-[22mm]"
              }
              className="border border-border-subtle shadow-2xs"
            />
          </div>
        )}
        {info.fullName && (
          <h1
            className="text-[26px] font-bold leading-tight tracking-tight text-content-primary"
            style={{ color: accentColor }}
          >
            {info.fullName}
          </h1>
        )}
        <div className="mt-2">
          <ContactRow info={info} accentColor={accentColor} centered />
        </div>
      </header>
    );
  }

  return (
    <header className="flex items-start justify-between gap-6 border-b border-border-subtle pb-4">
      <div className="min-w-0 flex-1">
        {info.fullName && (
          <h1
            className="text-[26px] font-bold leading-tight tracking-tight text-content-primary"
            style={{ color: accentColor }}
          >
            {info.fullName}
          </h1>
        )}
        <div className="mt-2">
          <ContactRow info={info} accentColor={accentColor} />
        </div>
      </div>
      {showAvatar && info.avatarUrl && (
        <HeadshotAvatar
          url={info.avatarUrl}
          name={info.fullName}
          shape={avatarShape}
          sizeClass={
            avatarShape === "rect" ? "w-[24mm] h-[30mm]" : "size-[22mm]"
          }
          className="border border-border-subtle shadow-2xs"
        />
      )}
    </header>
  );
}

export function BulletList({ text }: { text: string | null }) {
  if (!text) return null;
  const lines = text
    .split("\n")
    .map((line) => line.replace(/^[•\-*]\s*/, "").trim())
    .filter(Boolean);
  if (lines.length === 0) return null;
  return (
    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[11px] leading-[1.48] text-content-secondary marker:text-content-tertiary">
      {lines.map((line, index) => (
        <li key={`${index}-${line.slice(0, 12)}`}>{line}</li>
      ))}
    </ul>
  );
}

export function ExperienceEntry({
  experience,
  accentColor,
}: {
  experience: Experience;
  accentColor: string;
}) {
  return (
    <div className="mb-3.5 last:mb-0">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[13px] font-bold leading-snug text-content-primary">
          {experience.title}
        </p>
        <span className="meta-tech shrink-0 text-[10.5px] font-medium text-content-tertiary">
          {formatDateRange(
            experience.startDate,
            experience.endDate,
            experience.current
          )}
        </span>
      </div>
      <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11.5px]">
        <span className="font-semibold" style={{ color: accentColor }}>
          {experience.company}
        </span>
        {experience.location && (
          <span className="text-content-tertiary">· {experience.location}</span>
        )}
      </div>
      <BulletList text={experience.description} />
    </div>
  );
}

export function ProjectEntry({
  project,
  accentColor,
  boxed = false,
}: {
  project: Project;
  accentColor: string;
  boxed?: boolean;
}) {
  return (
    <div
      className={
        boxed
          ? "mb-2.5 rounded-md border border-border-subtle bg-surface-page p-3 last:mb-0"
          : "mb-3 last:mb-0"
      }
    >
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-[12.5px] font-bold text-content-primary">
          {project.name}
        </p>
        {project.url && (
          <span
            className="truncate text-[10.5px] font-medium"
            style={{ color: accentColor }}
          >
            {project.url.replace(/^https?:\/\/(www\.)?/, "")}
          </span>
        )}
      </div>
      <BulletList text={project.description} />
    </div>
  );
}

export function EducationEntry({
  education,
  accentColor,
}: {
  education: Education;
  accentColor: string;
}) {
  return (
    <div className="mb-3 last:mb-0">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-[12px] font-bold text-content-primary">
          {education.degree}
          {education.field && (
            <span className="font-normal text-content-secondary">
              {" in "}
              {education.field}
            </span>
          )}
        </p>
        <span className="meta-tech shrink-0 text-[10.5px] text-content-tertiary">
          {formatDateRange(education.startDate, education.endDate, false)}
        </span>
      </div>
      <p className="text-[11px] font-medium" style={{ color: accentColor }}>
        {education.institution}
        {education.gpa ? (
          <span className="font-normal text-content-tertiary">
            {" "}
            · Grade: {education.gpa}
          </span>
        ) : null}
      </p>
      <BulletList text={education.description} />
    </div>
  );
}

export function CertificationEntry({
  certification,
}: {
  certification: Certification;
}) {
  return (
    <div className="mb-2 last:mb-0">
      <p className="text-[11.5px] font-semibold text-content-primary">
        {certification.name}
      </p>
      {certification.issuer && (
        <p className="text-[10.5px] text-content-tertiary">
          {certification.issuer}
          {certification.issueDate
            ? ` · ${certification.issueDate.getUTCFullYear()}`
            : ""}
        </p>
      )}
    </div>
  );
}

export function LanguageEntry({ language }: { language: Language }) {
  return (
    <div className="flex items-center justify-between gap-2 text-[11px]">
      <span className="font-semibold text-content-primary">
        {language.name}
      </span>
      <span className="rounded bg-surface-page px-1.5 py-0.5 text-[10px] font-medium capitalize text-content-secondary">
        {language.proficiency}
      </span>
    </div>
  );
}

export function groupSkillsByCategory(
  skills: Skill[]
): [string | null, Skill[]][] {
  const groups = new Map<string | null, Skill[]>();
  for (const skill of skills) {
    const key = skill.category ?? null;
    const existing = groups.get(key) ?? [];
    existing.push(skill);
    groups.set(key, existing);
  }
  return Array.from(groups.entries());
}

export function SkillGroups({
  skills,
  accentColor,
  compact = false,
}: {
  skills: Skill[];
  accentColor: string;
  compact?: boolean;
}) {
  const groups = groupSkillsByCategory(skills);
  return (
    <div className={compact ? "space-y-2" : "space-y-2.5"}>
      {groups.map(([category, items]) => (
        <div key={category ?? "general"}>
          {category && (
            <p
              className="mb-1 text-[10.5px] font-bold uppercase tracking-wider"
              style={{ color: accentColor }}
            >
              {category}
            </p>
          )}
          <div className="flex flex-wrap gap-1.5">
            {items.map((skill) => (
              <span
                key={skill.id}
                className="rounded-[3px] border border-border-subtle bg-surface-page px-2 py-0.5 text-[10.5px] font-medium text-content-primary"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
