import type { TemplateProps } from "./index";
import {
  CertificationEntry,
  EducationEntry,
  ExperienceEntry,
  LanguageEntry,
  ProjectEntry,
  ResumeHeader,
  Section,
  SkillGroups,
} from "./resume-sections";

interface EditorialTemplateProps extends TemplateProps {
  variant?: "tech" | "executive" | "editorial";
}

/**
 * High-craft single-column renderer supporting ExpatDE's Berlin Tech,
 * Frankfurt Executive / DACH Serif, and Vienna Editorial masthead styles.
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

  const isExecutive = variant === "executive";
  const isTech = variant === "tech";

  return (
    <div
      className={`mx-auto min-h-[297mm] w-[210mm] space-y-5 bg-white p-10 text-content-primary shadow-lg ${
        isExecutive ? "font-serif" : ""
      }`}
    >
      <div
        className="h-1 w-full"
        style={{ backgroundColor: accentColor }}
        aria-hidden
      />

      {personalInfo && (
        <div className={isExecutive ? "text-center" : ""}>
          <ResumeHeader info={personalInfo} accentColor={accentColor} />
        </div>
      )}

      {isTech && skills.length > 0 && (
        <Section title="01 // Core Stack">
          <SkillGroups skills={skills} accentColor={accentColor} />
        </Section>
      )}

      {personalInfo?.summary && (
        <Section title={isTech ? "02 // Profile" : "Profile"}>
          <p className="text-xs leading-relaxed text-content-secondary">
            {personalInfo.summary}
          </p>
        </Section>
      )}

      {experiences.length > 0 && (
        <Section title={isTech ? "03 // Experience" : "Experience"}>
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
        <Section title={isTech ? "04 // Education" : "Education"}>
          {education.map((entry) => (
            <EducationEntry
              key={entry.id}
              education={entry}
              accentColor={accentColor}
            />
          ))}
        </Section>
      )}

      {!isTech && skills.length > 0 && (
        <Section title="Skills &amp; Competencies">
          <SkillGroups skills={skills} accentColor={accentColor} />
        </Section>
      )}

      {projects.length > 0 && (
        <Section title="Projects">
          {projects.map((project) => (
            <ProjectEntry
              key={project.id}
              project={project}
              accentColor={accentColor}
            />
          ))}
        </Section>
      )}

      {certifications.length > 0 && (
        <Section title="Certifications">
          {certifications.map((cert) => (
            <CertificationEntry key={cert.id} certification={cert} />
          ))}
        </Section>
      )}

      {languages.length > 0 && (
        <Section title="Languages">
          <div className="space-y-1">
            {languages.map((language) => (
              <LanguageEntry key={language.id} language={language} />
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}
