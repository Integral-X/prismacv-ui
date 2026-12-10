import type { ReactNode } from "react";
import type { TemplateProps } from "./index";
import {
  CertificationEntry,
  ContactRow,
  EducationEntry,
  ExperienceEntry,
  groupSkillsByCategory,
  HeadshotAvatar,
  LanguageEntry,
  ProjectEntry,
  Section,
  SkillGroups,
} from "./resume-sections";

interface EditorialTemplateProps extends TemplateProps {
  variant?: "tech" | "swiss" | "editorial";
}

function SwissRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="grid grid-cols-[38mm_1fr] gap-6 border-t border-border-subtle pt-3.5">
      <h2 className="pt-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-content-tertiary">
        {label}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/**
 * Distinct single-column European styles:
 * - `tech` (Berlin Tech): Signal-orange top bar, categorized stack table, ATS-first
 * - `swiss` (Hamburg Minimal): Asymmetric 1:3.5 Swiss typographic grid
 * - `editorial` (Vienna Editorial): ExpatDE "The Record" publication masthead + numbered serif sections
 */
export function EditorialTemplate({
  cv,
  accentColor,
  variant = "editorial",
}: EditorialTemplateProps) {
  const {
    personalInfo,
    experiences,
    education,
    skills,
    certifications,
    projects,
    languages,
  } = cv;

  if (variant === "swiss") {
    return (
      <div className="resume-paper mx-auto min-h-[297mm] w-[210mm] space-y-4 p-10 shadow-lg">
        {personalInfo && (
          <header className="flex items-start justify-between gap-6 pb-2">
            <div>
              {personalInfo.fullName && (
                <h1 className="text-[28px] font-semibold leading-tight tracking-tight text-content-primary">
                  {personalInfo.fullName}
                </h1>
              )}
              <div className="mt-2">
                <ContactRow info={personalInfo} />
              </div>
            </div>
            <HeadshotAvatar
              url={personalInfo.avatarUrl}
              name={personalInfo.fullName}
              shape="circle"
              sizeClass="size-[20mm]"
            />
          </header>
        )}

        {personalInfo?.summary && (
          <SwissRow label="Profile">
            <p className="text-[11px] leading-[1.55] text-content-secondary">
              {personalInfo.summary}
            </p>
          </SwissRow>
        )}

        {experiences.length > 0 && (
          <SwissRow label="Experience">
            {experiences.map((exp) => (
              <ExperienceEntry
                key={exp.id}
                experience={exp}
                accentColor={accentColor}
              />
            ))}
          </SwissRow>
        )}

        {education.length > 0 && (
          <SwissRow label="Education">
            {education.map((entry) => (
              <EducationEntry
                key={entry.id}
                education={entry}
                accentColor={accentColor}
              />
            ))}
          </SwissRow>
        )}

        {skills.length > 0 && (
          <SwissRow label="Skills">
            <SkillGroups skills={skills} accentColor={accentColor} compact />
          </SwissRow>
        )}

        {projects.length > 0 && (
          <SwissRow label="Projects">
            {projects.map((project) => (
              <ProjectEntry
                key={project.id}
                project={project}
                accentColor={accentColor}
              />
            ))}
          </SwissRow>
        )}

        {(languages.length > 0 || certifications.length > 0) && (
          <SwissRow label="Languages &amp; Certs">
            <div className="grid grid-cols-2 gap-6">
              {languages.length > 0 && (
                <div className="space-y-1.5">
                  {languages.map((l) => (
                    <LanguageEntry key={l.id} language={l} />
                  ))}
                </div>
              )}
              {certifications.length > 0 && (
                <div>
                  {certifications.map((c) => (
                    <CertificationEntry key={c.id} certification={c} />
                  ))}
                </div>
              )}
            </div>
          </SwissRow>
        )}
      </div>
    );
  }

  if (variant === "tech") {
    const skillGroups = groupSkillsByCategory(skills);
    return (
      <div className="resume-paper mx-auto min-h-[297mm] w-[210mm] shadow-lg">
        <div
          className="h-1.5 w-full"
          style={{ backgroundColor: accentColor }}
          aria-hidden
        />
        <div className="space-y-4 px-10 py-8">
          {personalInfo && (
            <header className="border-b border-border-subtle pb-4">
              {personalInfo.fullName && (
                <h1 className="text-[28px] font-bold leading-none tracking-tight text-content-primary">
                  {personalInfo.fullName}
                </h1>
              )}
              <div className="mt-2.5">
                <ContactRow info={personalInfo} accentColor={accentColor} />
              </div>
              {personalInfo.summary && (
                <p className="mt-3 text-[11px] leading-[1.5] text-content-secondary">
                  {personalInfo.summary}
                </p>
              )}
            </header>
          )}

          {skills.length > 0 && (
            <Section title="01 // Core Stack" accentColor={accentColor}>
              <div className="divide-y divide-border-subtle rounded border border-border-subtle bg-surface-page px-3 py-1.5">
                {skillGroups.map(([cat, items]) => (
                  <div
                    key={cat ?? "stack"}
                    className="grid grid-cols-[7.5rem_1fr] items-baseline gap-3 py-1 text-[11px]"
                  >
                    <span className="meta-tech text-[10px] font-bold uppercase text-content-primary">
                      {cat ?? "Technologies"}
                    </span>
                    <span className="text-content-secondary">
                      {items.map((s) => s.name).join("  ·  ")}
                    </span>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {experiences.length > 0 && (
            <Section
              title="02 // Engineering Experience"
              accentColor={accentColor}
            >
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
            <Section
              title="03 // Open Source &amp; Architecture"
              accentColor={accentColor}
            >
              {projects.map((project) => (
                <ProjectEntry
                  key={project.id}
                  project={project}
                  accentColor={accentColor}
                />
              ))}
            </Section>
          )}

          <div className="grid grid-cols-3 gap-6">
            {education.length > 0 && (
              <div className="col-span-2">
                <Section title="04 // Education" accentColor={accentColor}>
                  {education.map((entry) => (
                    <EducationEntry
                      key={entry.id}
                      education={entry}
                      accentColor={accentColor}
                    />
                  ))}
                </Section>
              </div>
            )}
            {languages.length > 0 && (
              <div>
                <Section title="05 // Languages" accentColor={accentColor}>
                  <div className="space-y-1.5">
                    {languages.map((l) => (
                      <LanguageEntry key={l.id} language={l} />
                    ))}
                  </div>
                </Section>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // `editorial` — Vienna Editorial ("The Record" newspaper style)
  return (
    <div className="resume-paper resume-serif mx-auto min-h-[297mm] w-[210mm] space-y-4 p-10 shadow-lg">
      <div
        className="h-0.5 w-full"
        style={{ backgroundColor: accentColor }}
        aria-hidden
      />

      {personalInfo && (
        <header className="pt-1">
          {personalInfo.fullName && (
            <h1 className="text-[34px] font-semibold leading-none tracking-tight text-content-primary">
              {personalInfo.fullName}
            </h1>
          )}
          <div className="mt-3 border-y border-border-subtle py-1.5 font-sans">
            <ContactRow info={personalInfo} accentColor={accentColor} />
          </div>
        </header>
      )}

      {personalInfo?.summary && (
        <Section title="01 — Profile" accentColor={accentColor}>
          <p className="text-[11.5px] leading-[1.55] text-content-secondary">
            {personalInfo.summary}
          </p>
        </Section>
      )}

      {experiences.length > 0 && (
        <Section title="02 — Experience" accentColor={accentColor}>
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
        <Section title="03 — Selected Work" accentColor={accentColor}>
          {projects.map((project) => (
            <ProjectEntry
              key={project.id}
              project={project}
              accentColor={accentColor}
            />
          ))}
        </Section>
      )}

      <div className="grid grid-cols-2 gap-6 font-sans">
        {education.length > 0 && (
          <Section title="04 — Education" accentColor={accentColor}>
            {education.map((entry) => (
              <EducationEntry
                key={entry.id}
                education={entry}
                accentColor={accentColor}
              />
            ))}
          </Section>
        )}

        <div className="space-y-4">
          {skills.length > 0 && (
            <Section title="05 — Capabilities" accentColor={accentColor}>
              <SkillGroups skills={skills} accentColor={accentColor} compact />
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
        </div>
      </div>
    </div>
  );
}
