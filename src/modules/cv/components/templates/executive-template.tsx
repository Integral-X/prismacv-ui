import type { TemplateProps } from "./index";
import {
  CertificationEntry,
  ContactRow,
  EducationEntry,
  ExperienceEntry,
  HeadshotAvatar,
  LanguageEntry,
  ProjectEntry,
  ResumeHeader,
  Section,
  SkillGroups,
} from "./resume-sections";

interface ExecutiveTemplateProps extends TemplateProps {
  variant: "frankfurt" | "academic" | "dach";
}

/**
 * Authoritative DACH & Academic Serif A4 Templates:
 * - `frankfurt` (Frankfurt Executive): Warm paper header band, portrait + double hairline rule
 * - `academic` (Heidelberg Academic): Scholarly centered header, Education & Research BEFORE Industry
 * - `dach` (DACH Classic): Centered circular portrait above serif name & balanced corporate sections
 */
export function ExecutiveTemplate({
  cv,
  accentColor,
  variant,
}: ExecutiveTemplateProps) {
  const {
    personalInfo,
    experiences,
    education,
    skills,
    certifications,
    projects,
    languages,
  } = cv;

  if (variant === "academic") {
    return (
      <div className="resume-paper resume-serif mx-auto min-h-[297mm] w-[210mm] space-y-4 p-10 shadow-lg">
        {personalInfo && (
          <ResumeHeader
            info={personalInfo}
            accentColor={accentColor}
            centered
            showAvatar={false}
          />
        )}

        {personalInfo?.summary && (
          <Section
            title="Research Interests &amp; Summary"
            accentColor={accentColor}
          >
            <p className="text-[11px] leading-[1.55] text-content-secondary">
              {personalInfo.summary}
            </p>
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
          <Section
            title="Selected Publications &amp; Research Projects"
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

        {experiences.length > 0 && (
          <Section
            title="Academic &amp; Industry Appointments"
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

        <div className="grid grid-cols-3 gap-6 font-sans">
          {skills.length > 0 && (
            <div className="col-span-2">
              <Section title="Technical Methods" accentColor={accentColor}>
                <SkillGroups
                  skills={skills}
                  accentColor={accentColor}
                  compact
                />
              </Section>
            </div>
          )}
          <div className="space-y-4">
            {certifications.length > 0 && (
              <Section
                title="Fellowships &amp; Awards"
                accentColor={accentColor}
              >
                {certifications.map((c) => (
                  <CertificationEntry key={c.id} certification={c} />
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
          </div>
        </div>
      </div>
    );
  }

  if (variant === "dach") {
    return (
      <div className="resume-paper resume-serif mx-auto min-h-[297mm] w-[210mm] space-y-4 p-10 shadow-lg">
        {personalInfo && (
          <ResumeHeader
            info={personalInfo}
            accentColor={accentColor}
            centered
            showAvatar
            avatarShape="circle"
          />
        )}

        {personalInfo?.summary && (
          <Section title="Executive Summary" accentColor={accentColor}>
            <p className="text-[11px] leading-[1.55] text-content-secondary">
              {personalInfo.summary}
            </p>
          </Section>
        )}

        {experiences.length > 0 && (
          <Section title="Professional Experience" accentColor={accentColor}>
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
          <Section
            title="Selected Mandates &amp; Projects"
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

        <div className="grid grid-cols-3 gap-6 font-sans">
          {skills.length > 0 && (
            <div className="col-span-2">
              <Section title="Core Competencies" accentColor={accentColor}>
                <SkillGroups
                  skills={skills}
                  accentColor={accentColor}
                  compact
                />
              </Section>
            </div>
          )}
          <div className="space-y-4">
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
              <Section title="Qualifications" accentColor={accentColor}>
                {certifications.map((c) => (
                  <CertificationEntry key={c.id} certification={c} />
                ))}
              </Section>
            )}
          </div>
        </div>
      </div>
    );
  }

  // `frankfurt` — Frankfurt Executive
  return (
    <div className="resume-paper resume-serif mx-auto min-h-[297mm] w-[210mm] shadow-lg">
      {personalInfo && (
        <header className="border-b-4 border-double border-border-strong bg-surface-page px-10 py-7">
          <div className="flex items-center justify-between gap-6">
            <div className="min-w-0 flex-1">
              <p className="font-sans text-[9.5px] font-bold uppercase tracking-[0.2em] text-content-tertiary">
                Executive Curriculum Vitae
              </p>
              {personalInfo.fullName && (
                <h1 className="mt-1 text-[29px] font-bold leading-tight tracking-tight text-content-primary">
                  {personalInfo.fullName}
                </h1>
              )}
              <div className="mt-2 font-sans">
                <ContactRow info={personalInfo} accentColor={accentColor} />
              </div>
            </div>
            <HeadshotAvatar
              url={personalInfo.avatarUrl}
              name={personalInfo.fullName}
              shape="rect"
              sizeClass="w-[23mm] h-[29mm]"
              className="border border-border-subtle shadow-xs"
            />
          </div>
        </header>
      )}

      <div className="space-y-4 px-10 py-6">
        {personalInfo?.summary && (
          <Section title="Executive Profile" accentColor={accentColor}>
            <p className="text-[11px] leading-[1.55] text-content-secondary">
              {personalInfo.summary}
            </p>
          </Section>
        )}

        {experiences.length > 0 && (
          <Section title="Leadership Experience" accentColor={accentColor}>
            {experiences.map((exp) => (
              <ExperienceEntry
                key={exp.id}
                experience={exp}
                accentColor={accentColor}
              />
            ))}
          </Section>
        )}

        <div className="grid grid-cols-2 gap-6">
          {education.length > 0 && (
            <Section
              title="Education &amp; Governance"
              accentColor={accentColor}
            >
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
            <Section
              title="Strategic Transformations"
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
        </div>

        <div className="grid grid-cols-3 gap-6 font-sans">
          {skills.length > 0 && (
            <div className="col-span-2">
              <Section
                title="Board &amp; Technical Scope"
                accentColor={accentColor}
              >
                <SkillGroups
                  skills={skills}
                  accentColor={accentColor}
                  compact
                />
              </Section>
            </div>
          )}
          <div className="space-y-4">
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
              <Section title="Credentials" accentColor={accentColor}>
                {certifications.map((c) => (
                  <CertificationEntry key={c.id} certification={c} />
                ))}
              </Section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
