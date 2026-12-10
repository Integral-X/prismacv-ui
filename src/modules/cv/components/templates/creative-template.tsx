import type { TemplateProps } from "./index";
import {
  CertificationEntry,
  ContactRow,
  EducationEntry,
  ExperienceEntry,
  HeadshotAvatar,
  LanguageEntry,
  ProjectEntry,
  Section,
  SkillGroups,
} from "./resume-sections";

/**
 * Cologne Studio — Bold full-bleed accent banner with circular portrait,
 * asymmetric 2-column grid, and boxed case-study project cards.
 */
export function CreativeTemplate({ cv, accentColor }: TemplateProps) {
  const {
    personalInfo,
    experiences,
    education,
    skills,
    certifications,
    projects,
    languages,
  } = cv;

  return (
    <div className="resume-paper mx-auto min-h-[297mm] w-[210mm] shadow-lg">
      {personalInfo && (
        <header
          className="px-9 py-6 text-content-inverse"
          style={{ backgroundColor: accentColor }}
        >
          <div className="flex items-center gap-5">
            <HeadshotAvatar
              url={personalInfo.avatarUrl}
              name={personalInfo.fullName}
              shape="circle"
              sizeClass="size-[23mm]"
              className="border-2 border-content-inverse/40 shadow-sm"
            />
            <div className="min-w-0 flex-1">
              {personalInfo.fullName && (
                <h1 className="font-serif text-[28px] font-bold leading-tight tracking-tight text-content-inverse">
                  {personalInfo.fullName}
                </h1>
              )}
              <div className="mt-2">
                <ContactRow info={personalInfo} light />
              </div>
            </div>
          </div>
          {personalInfo.summary && (
            <p className="mt-3.5 border-t border-content-inverse/20 pt-2.5 text-[11px] leading-[1.5] text-content-inverse/90">
              {personalInfo.summary}
            </p>
          )}
        </header>
      )}

      <div className="grid grid-cols-[1fr_58mm] gap-7 px-9 py-6">
        {/* Main column */}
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
            <Section title="Selected Case Studies" accentColor={accentColor}>
              {projects.map((project) => (
                <ProjectEntry
                  key={project.id}
                  project={project}
                  accentColor={accentColor}
                  boxed
                />
              ))}
            </Section>
          )}
        </div>

        {/* Right toolkit column */}
        <aside className="space-y-4">
          {skills.length > 0 && (
            <Section title="Toolkit &amp; Methods" accentColor={accentColor}>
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
                {languages.map((language) => (
                  <LanguageEntry key={language.id} language={language} />
                ))}
              </div>
            </Section>
          )}

          {certifications.length > 0 && (
            <Section title="Recognition" accentColor={accentColor}>
              {certifications.map((cert) => (
                <CertificationEntry key={cert.id} certification={cert} />
              ))}
            </Section>
          )}
        </aside>
      </div>
    </div>
  );
}
