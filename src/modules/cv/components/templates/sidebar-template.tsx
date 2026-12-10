import { Globe, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import type { TemplateProps } from "./index";
import {
  CertificationEntry,
  ContactRow,
  ContactValue,
  EducationEntry,
  ExperienceEntry,
  groupSkillsByCategory,
  HeadshotAvatar,
  LanguageEntry,
  ProjectEntry,
  Section,
  SkillGroups,
} from "./resume-sections";

interface SidebarTemplateProps extends TemplateProps {
  variant: "dark-left" | "masthead-right" | "tinted-left";
}

/**
 * High-craft multi-column European templates:
 * - `dark-left` (Munich Engineering): Full-bleed dark-slate left sidebar with portrait
 * - `masthead-right` (Blue Card One-Pager): Dark-ink top masthead + right summary card
 * - `tinted-left` (EU Product & Growth): Clean white top header + warm-sand left sidebar
 */
export function SidebarTemplate({
  cv,
  accentColor,
  variant,
}: SidebarTemplateProps) {
  const {
    personalInfo,
    experiences,
    education,
    skills,
    certifications,
    projects,
    languages,
  } = cv;

  if (variant === "dark-left") {
    const skillGroups = groupSkillsByCategory(skills);
    return (
      <div className="resume-paper mx-auto grid min-h-[297mm] w-[210mm] grid-cols-[68mm_1fr] shadow-lg">
        {/* Full-bleed dark slate left sidebar */}
        <aside
          className="flex flex-col gap-5 px-6 py-8 text-content-inverse"
          style={{ backgroundColor: accentColor }}
        >
          {personalInfo?.avatarUrl && (
            <div className="flex justify-center pb-1">
              <HeadshotAvatar
                url={personalInfo.avatarUrl}
                name={personalInfo.fullName}
                shape="circle"
                sizeClass="size-[28mm]"
                className="border-2 border-content-inverse/30 shadow-sm"
              />
            </div>
          )}

          {personalInfo && (
            <div className="space-y-2">
              <h2 className="border-b border-content-inverse/20 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-content-inverse/75">
                Contact
              </h2>
              <div className="flex flex-col gap-1.5 text-[10.5px]">
                {personalInfo.location && (
                  <ContactValue
                    icon={MapPin}
                    value={personalInfo.location}
                    light
                  />
                )}
                {personalInfo.phone && (
                  <ContactValue icon={Phone} value={personalInfo.phone} light />
                )}
                {personalInfo.email && (
                  <ContactValue icon={Mail} value={personalInfo.email} light />
                )}
                {personalInfo.linkedinUrl && (
                  <ContactValue
                    icon={Linkedin}
                    value={personalInfo.linkedinUrl.replace(
                      /^https?:\/\/(www\.)?/,
                      ""
                    )}
                    light
                  />
                )}
                {personalInfo.website && (
                  <ContactValue
                    icon={Globe}
                    value={personalInfo.website.replace(
                      /^https?:\/\/(www\.)?/,
                      ""
                    )}
                    light
                  />
                )}
              </div>
            </div>
          )}

          {skills.length > 0 && (
            <div className="space-y-2.5">
              <h2 className="border-b border-content-inverse/20 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-content-inverse/75">
                Tech Stack
              </h2>
              {skillGroups.map(([cat, items]) => (
                <div key={cat ?? "general"} className="space-y-1">
                  {cat && (
                    <p className="text-[10px] font-semibold text-content-inverse/70">
                      {cat}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-1">
                    {items.map((s) => (
                      <span
                        key={s.id}
                        className="rounded-[3px] bg-content-inverse/12 px-1.5 py-0.5 text-[10px] font-medium text-content-inverse"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {languages.length > 0 && (
            <div className="space-y-2">
              <h2 className="border-b border-content-inverse/20 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-content-inverse/75">
                Languages
              </h2>
              <div className="space-y-1.5 text-[10.5px]">
                {languages.map((l) => (
                  <div key={l.id} className="flex items-center justify-between">
                    <span className="font-medium text-content-inverse">
                      {l.name}
                    </span>
                    <span className="rounded bg-content-inverse/15 px-1.5 py-0.5 text-[9.5px] capitalize text-content-inverse/90">
                      {l.proficiency}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {certifications.length > 0 && (
            <div className="space-y-2">
              <h2 className="border-b border-content-inverse/20 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-content-inverse/75">
                Certifications
              </h2>
              <div className="space-y-2 text-[10.5px]">
                {certifications.map((c) => (
                  <div key={c.id}>
                    <p className="font-semibold leading-snug text-content-inverse">
                      {c.name}
                    </p>
                    {c.issuer && (
                      <p className="text-[9.5px] text-content-inverse/70">
                        {c.issuer}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* Crisp white right main column */}
        <div className="space-y-5 px-8 py-8">
          {personalInfo && (
            <header
              className="border-b-2 pb-3.5"
              style={{ borderColor: accentColor }}
            >
              {personalInfo.fullName && (
                <h1
                  className="text-[26px] font-bold leading-tight tracking-tight"
                  style={{ color: accentColor }}
                >
                  {personalInfo.fullName}
                </h1>
              )}
              {personalInfo.summary && (
                <p className="mt-2 text-[11px] leading-[1.52] text-content-secondary">
                  {personalInfo.summary}
                </p>
              )}
            </header>
          )}

          {experiences.length > 0 && (
            <Section title="Work Experience" accentColor={accentColor}>
              {experiences.map((exp) => (
                <ExperienceEntry
                  key={exp.id}
                  experience={exp}
                  accentColor={accentColor}
                />
              ))}
            </Section>
          )}

          {education.length > 0 && (
            <Section title="Education" accentColor={accentColor}>
              {education.map((entry) => (
                <EducationEntry
                  key={entry.id}
                  education={entry}
                  accentColor={accentColor}
                />
              ))}
            </Section>
          )}

          {projects.length > 0 && (
            <Section title="Selected Projects" accentColor={accentColor}>
              {projects.map((project) => (
                <ProjectEntry
                  key={project.id}
                  project={project}
                  accentColor={accentColor}
                />
              ))}
            </Section>
          )}
        </div>
      </div>
    );
  }

  if (variant === "masthead-right") {
    return (
      <div className="resume-paper mx-auto min-h-[297mm] w-[210mm] shadow-lg">
        {/* Dark ink masthead */}
        {personalInfo && (
          <header className="bg-surface-dark px-9 py-6 text-content-inverse">
            <div className="flex items-center justify-between gap-5">
              <div className="min-w-0 flex-1">
                {personalInfo.fullName && (
                  <h1 className="text-[25px] font-bold leading-tight tracking-tight text-content-inverse">
                    {personalInfo.fullName}
                  </h1>
                )}
                <div className="mt-2">
                  <ContactRow info={personalInfo} light />
                </div>
              </div>
              <HeadshotAvatar
                url={personalInfo.avatarUrl}
                name={personalInfo.fullName}
                shape="circle"
                sizeClass="size-[20mm]"
                className="border border-content-inverse/25"
              />
            </div>
            {personalInfo.summary && (
              <p className="mt-3 border-t border-content-inverse/15 pt-2.5 text-[11px] leading-[1.5] text-content-inverse/80">
                {personalInfo.summary}
              </p>
            )}
          </header>
        )}

        <div className="grid grid-cols-[1fr_62mm] gap-6 px-9 py-6">
          <div className="space-y-4">
            {experiences.length > 0 && (
              <Section title="Experience" accentColor={accentColor}>
                {experiences.map((exp) => (
                  <ExperienceEntry
                    key={exp.id}
                    experience={exp}
                    accentColor={accentColor}
                  />
                ))}
              </Section>
            )}

            {projects.length > 0 && (
              <Section title="Key Projects" accentColor={accentColor}>
                {projects.map((project) => (
                  <ProjectEntry
                    key={project.id}
                    project={project}
                    accentColor={accentColor}
                  />
                ))}
              </Section>
            )}
          </div>

          <aside className="space-y-4 rounded-md border border-border-subtle bg-surface-page p-4">
            {skills.length > 0 && (
              <Section title="Core Skills" accentColor={accentColor}>
                <SkillGroups
                  skills={skills}
                  accentColor={accentColor}
                  compact
                />
              </Section>
            )}

            {education.length > 0 && (
              <Section title="Education" accentColor={accentColor}>
                {education.map((entry) => (
                  <EducationEntry
                    key={entry.id}
                    education={entry}
                    accentColor={accentColor}
                  />
                ))}
              </Section>
            )}

            {languages.length > 0 && (
              <Section title="Languages" accentColor={accentColor}>
                <div className="space-y-1.5">
                  {languages.map((l) => (
                    <LanguageEntry key={l.id} language={l} />
                  ))}
                </div>
              </Section>
            )}

            {certifications.length > 0 && (
              <Section title="Certifications" accentColor={accentColor}>
                {certifications.map((c) => (
                  <CertificationEntry key={c.id} certification={c} />
                ))}
              </Section>
            )}
          </aside>
        </div>
      </div>
    );
  }

  // `tinted-left`: EU Product & Growth
  return (
    <div className="resume-paper mx-auto min-h-[297mm] w-[210mm] p-9 shadow-lg">
      {personalInfo && (
        <header
          className="flex items-center justify-between gap-6 border-b-2 pb-4"
          style={{ borderColor: accentColor }}
        >
          <div className="min-w-0 flex-1">
            {personalInfo.fullName && (
              <h1 className="text-[27px] font-bold leading-tight tracking-tight text-content-primary">
                {personalInfo.fullName}
              </h1>
            )}
            <div className="mt-2">
              <ContactRow info={personalInfo} accentColor={accentColor} />
            </div>
          </div>
          <HeadshotAvatar
            url={personalInfo.avatarUrl}
            name={personalInfo.fullName}
            shape="circle"
            sizeClass="size-[22mm]"
            className="border-2 border-border-subtle shadow-2xs"
          />
        </header>
      )}

      <div className="mt-5 grid grid-cols-[60mm_1fr] gap-6">
        <aside className="space-y-4 rounded-md bg-surface-page p-4">
          {skills.length > 0 && (
            <Section title="Capabilities &amp; Tools" accentColor={accentColor}>
              <SkillGroups skills={skills} accentColor={accentColor} compact />
            </Section>
          )}

          {education.length > 0 && (
            <Section title="Education" accentColor={accentColor}>
              {education.map((entry) => (
                <EducationEntry
                  key={entry.id}
                  education={entry}
                  accentColor={accentColor}
                />
              ))}
            </Section>
          )}

          {languages.length > 0 && (
            <Section title="Languages" accentColor={accentColor}>
              <div className="space-y-1.5">
                {languages.map((l) => (
                  <LanguageEntry key={l.id} language={l} />
                ))}
              </div>
            </Section>
          )}

          {certifications.length > 0 && (
            <Section title="Certifications" accentColor={accentColor}>
              {certifications.map((c) => (
                <CertificationEntry key={c.id} certification={c} />
              ))}
            </Section>
          )}
        </aside>

        <div className="space-y-4">
          {personalInfo?.summary && (
            <Section title="Profile" accentColor={accentColor}>
              <p className="text-[11px] leading-[1.52] text-content-secondary">
                {personalInfo.summary}
              </p>
            </Section>
          )}

          {experiences.length > 0 && (
            <Section title="Impact &amp; Experience" accentColor={accentColor}>
              {experiences.map((exp) => (
                <ExperienceEntry
                  key={exp.id}
                  experience={exp}
                  accentColor={accentColor}
                />
              ))}
            </Section>
          )}

          {projects.length > 0 && (
            <Section title="Key Initiatives" accentColor={accentColor}>
              {projects.map((project) => (
                <ProjectEntry
                  key={project.id}
                  project={project}
                  accentColor={accentColor}
                />
              ))}
            </Section>
          )}
        </div>
      </div>
    </div>
  );
}
