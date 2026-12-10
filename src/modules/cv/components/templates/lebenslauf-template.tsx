import type { ReactNode } from "react";
import type { TemplateProps } from "./index";
import {
  BulletList,
  ContactRow,
  formatGermanMonthYear,
  formatGermanRange,
  HeadshotAvatar,
  SkillGroups,
} from "./resume-sections";

interface LebenslaufTemplateProps extends TemplateProps {
  variant?: "din" | "stuttgart";
}

function LebenslaufSection({
  title,
  accentColor,
  filledBar = false,
  children,
}: {
  title: string;
  accentColor: string;
  filledBar?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="space-y-2.5">
      {filledBar ? (
        <h2
          className="rounded-[2px] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-content-inverse"
          style={{ backgroundColor: accentColor }}
        >
          {title}
        </h2>
      ) : (
        <h2
          className="border-b-[1.5px] border-border-subtle pb-1 text-[10.5px] font-bold uppercase tracking-[0.15em]"
          style={{ color: accentColor, borderColor: accentColor }}
        >
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}

function TabularRow({
  dateLabel,
  children,
}: {
  dateLabel: string;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-[6.75rem_1fr] gap-4">
      <div className="meta-tech pt-0.5 text-[10.5px] font-semibold text-content-tertiary">
        {dateLabel}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/**
 * German tabular Lebenslauf (DIN-inspired A4 sheet) + Stuttgart Precision variant:
 * - Authentic Bewerbungsfoto portrait slot (rectangular in DIN, circular in Stuttgart)
 * - Left MM/YYYY date rail for instant German HR scannability
 * - Crisp bullet points, categorized skills, CEFR languages & signature footer
 */
export function LebenslaufTemplate({
  cv,
  accentColor,
  variant = "din",
}: LebenslaufTemplateProps) {
  const {
    personalInfo,
    experiences,
    education,
    skills,
    certifications,
    projects,
    languages,
  } = cv;

  const isStuttgart = variant === "stuttgart";
  const todayGerman = new Date().toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  return (
    <div className="resume-paper mx-auto flex min-h-[297mm] w-[210mm] flex-col justify-between shadow-lg">
      <div>
        {personalInfo &&
          (isStuttgart ? (
            <header
              className="flex items-center justify-between gap-6 border-b-2 bg-surface-page px-10 py-6"
              style={{ borderColor: accentColor }}
            >
              <div className="min-w-0 flex-1">
                <p className="meta-tech text-[9.5px] font-bold uppercase tracking-[0.2em] text-content-tertiary">
                  Lebenslauf · Tabellarisch
                </p>
                {personalInfo.fullName && (
                  <h1
                    className="mt-1 text-[26px] font-bold leading-tight tracking-tight"
                    style={{ color: accentColor }}
                  >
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
                sizeClass="size-[24mm]"
                className="border-2 border-surface-card shadow-xs"
              />
            </header>
          ) : (
            <div className="px-10 pt-9">
              <header
                className="flex items-start justify-between gap-6 border-b-2 pb-4"
                style={{ borderColor: accentColor }}
              >
                <div className="min-w-0 flex-1 pt-0.5">
                  <p className="meta-tech text-[9.5px] font-bold uppercase tracking-[0.22em] text-content-tertiary">
                    Lebenslauf
                  </p>
                  {personalInfo.fullName && (
                    <h1
                      className="mt-1 text-[28px] font-bold leading-tight tracking-tight"
                      style={{ color: accentColor }}
                    >
                      {personalInfo.fullName}
                    </h1>
                  )}
                  <div className="mt-2.5">
                    <ContactRow info={personalInfo} accentColor={accentColor} />
                  </div>
                </div>
                <HeadshotAvatar
                  url={personalInfo.avatarUrl}
                  name={personalInfo.fullName}
                  shape="rect"
                  sizeClass="w-[26mm] h-[34mm]"
                  className="border border-border-subtle shadow-xs"
                />
              </header>
            </div>
          ))}

        <div className="space-y-4 px-10 pt-5">
          {personalInfo?.summary && (
            <LebenslaufSection
              title="Profile (Kurzprofil)"
              accentColor={accentColor}
              filledBar={isStuttgart}
            >
              <p className="text-[11px] leading-[1.52] text-content-secondary">
                {personalInfo.summary}
              </p>
            </LebenslaufSection>
          )}

          {experiences.length > 0 && (
            <LebenslaufSection
              title="Work Experience (Berufserfahrung)"
              accentColor={accentColor}
              filledBar={isStuttgart}
            >
              <div className="space-y-3.5">
                {experiences.map((exp) => (
                  <TabularRow
                    key={exp.id}
                    dateLabel={formatGermanRange(
                      exp.startDate,
                      exp.endDate,
                      exp.current
                    )}
                  >
                    <p className="text-[12.5px] font-bold leading-snug text-content-primary">
                      {exp.title}
                    </p>
                    <p
                      className="text-[11px] font-semibold"
                      style={{ color: accentColor }}
                    >
                      {exp.company}
                      {exp.location ? (
                        <span className="font-normal text-content-tertiary">
                          {" "}
                          · {exp.location}
                        </span>
                      ) : null}
                    </p>
                    <BulletList text={exp.description} />
                  </TabularRow>
                ))}
              </div>
            </LebenslaufSection>
          )}

          {education.length > 0 && (
            <LebenslaufSection
              title="Education (Ausbildung)"
              accentColor={accentColor}
              filledBar={isStuttgart}
            >
              <div className="space-y-2.5">
                {education.map((entry) => (
                  <TabularRow
                    key={entry.id}
                    dateLabel={formatGermanRange(
                      entry.startDate,
                      entry.endDate
                    )}
                  >
                    <p className="text-[12px] font-bold text-content-primary">
                      {entry.degree}
                      {entry.field ? ` in ${entry.field}` : ""}
                    </p>
                    <p className="text-[11px] text-content-secondary">
                      <span
                        className="font-medium"
                        style={{ color: accentColor }}
                      >
                        {entry.institution}
                      </span>
                      {entry.gpa ? ` · Grade: ${entry.gpa}` : ""}
                    </p>
                    <BulletList text={entry.description} />
                  </TabularRow>
                ))}
              </div>
            </LebenslaufSection>
          )}

          {skills.length > 0 && (
            <LebenslaufSection
              title="Key Competencies (Kenntnisse)"
              accentColor={accentColor}
              filledBar={isStuttgart}
            >
              <SkillGroups skills={skills} accentColor={accentColor} compact />
            </LebenslaufSection>
          )}

          {projects.length > 0 && (
            <LebenslaufSection
              title="Projects (Projekte)"
              accentColor={accentColor}
              filledBar={isStuttgart}
            >
              <div className="space-y-2.5">
                {projects.map((project) => (
                  <TabularRow
                    key={project.id}
                    dateLabel={
                      formatGermanRange(project.startDate, project.endDate) ||
                      "Selected"
                    }
                  >
                    <p className="text-[12px] font-bold text-content-primary">
                      {project.name}
                    </p>
                    <BulletList text={project.description} />
                  </TabularRow>
                ))}
              </div>
            </LebenslaufSection>
          )}

          <div className="grid grid-cols-2 gap-6">
            {languages.length > 0 && (
              <LebenslaufSection
                title="Languages (Sprachen)"
                accentColor={accentColor}
                filledBar={isStuttgart}
              >
                <div className="space-y-1.5 text-[11px]">
                  {languages.map((language) => (
                    <div
                      key={language.id}
                      className="flex items-center justify-between"
                    >
                      <span className="font-semibold text-content-primary">
                        {language.name}
                      </span>
                      <span className="rounded bg-surface-page px-1.5 py-0.5 text-[10px] font-medium capitalize text-content-secondary">
                        {language.proficiency}
                      </span>
                    </div>
                  ))}
                </div>
              </LebenslaufSection>
            )}

            {certifications.length > 0 && (
              <LebenslaufSection
                title="Certifications (Zertifikate)"
                accentColor={accentColor}
                filledBar={isStuttgart}
              >
                <div className="space-y-1.5">
                  {certifications.map((cert) => (
                    <div key={cert.id} className="text-[11px]">
                      <p className="font-semibold text-content-primary">
                        {cert.name}
                      </p>
                      <p className="text-[10px] text-content-tertiary">
                        {[cert.issuer, formatGermanMonthYear(cert.issueDate)]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </LebenslaufSection>
            )}
          </div>
        </div>
      </div>

      <footer className="mx-10 mt-6 mb-8 flex items-end justify-between border-t border-border-subtle pt-3 text-[10.5px] text-content-tertiary">
        <span>
          {personalInfo?.location ? `${personalInfo.location}, ` : ""}
          {todayGerman}
        </span>
        <span
          className="font-serif text-[13px] italic"
          style={{ color: accentColor }}
        >
          {personalInfo?.fullName ?? ""}
        </span>
      </footer>
    </div>
  );
}
