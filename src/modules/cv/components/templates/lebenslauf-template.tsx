import type { ReactNode } from "react";
import { Globe, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import type { TemplateProps } from "./index";
import { ContactValue } from "./resume-sections";

function formatGermanMonthYear(date: Date | null | undefined): string {
  if (!date) return "";
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const year = date.getUTCFullYear();
  return `${month}/${year}`;
}

function formatGermanRange(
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

function LebenslaufSection({
  title,
  accentColor,
  children,
}: {
  title: string;
  accentColor: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-2.5">
      <h2
        className="border-b border-border-subtle pb-1 text-xs font-bold uppercase tracking-widest"
        style={{ color: accentColor }}
      >
        {title}
      </h2>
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
    <div className="grid grid-cols-[7.5rem_1fr] gap-4">
      <div className="pt-0.5 text-xs font-semibold text-content-tertiary">
        {dateLabel}
      </div>
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}

/**
 * German tabular Lebenslauf (DIN-inspired A4 sheet):
 * - Left MM/YYYY date rail for chronological scannability
 * - Bilingual German-market headings
 * - Crisp signature/date footer expected by German HR & Mittelstand recruiters
 */
export function LebenslaufTemplate({ cv, accentColor }: TemplateProps) {
  const {
    personalInfo,
    experiences,
    education,
    skills,
    certifications,
    projects,
    languages,
  } = cv;

  const todayGerman = new Date().toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  return (
    <div className="mx-auto flex min-h-[297mm] w-[210mm] flex-col justify-between bg-white p-10 text-content-primary shadow-lg">
      <div className="space-y-5">
        {personalInfo && (
          <header
            className="border-b-2 pb-4"
            style={{ borderColor: accentColor }}
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-content-tertiary">
              Lebenslauf
            </p>
            {personalInfo.fullName && (
              <h1
                className="mt-1 text-3xl font-bold tracking-tight"
                style={{ color: accentColor }}
              >
                {personalInfo.fullName}
              </h1>
            )}
            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-content-secondary">
              {personalInfo.location && (
                <ContactValue
                  icon={MapPin}
                  value={personalInfo.location}
                  accentColor={accentColor}
                />
              )}
              {personalInfo.phone && (
                <ContactValue
                  icon={Phone}
                  value={personalInfo.phone}
                  accentColor={accentColor}
                />
              )}
              {personalInfo.email && (
                <ContactValue
                  icon={Mail}
                  value={personalInfo.email}
                  accentColor={accentColor}
                />
              )}
              {personalInfo.linkedinUrl && (
                <ContactValue
                  icon={Linkedin}
                  value={personalInfo.linkedinUrl}
                  accentColor={accentColor}
                />
              )}
              {personalInfo.website && (
                <ContactValue
                  icon={Globe}
                  value={personalInfo.website}
                  accentColor={accentColor}
                />
              )}
            </div>
          </header>
        )}

        {personalInfo?.summary && (
          <LebenslaufSection
            title="Profile (Kurzprofil)"
            accentColor={accentColor}
          >
            <p className="text-xs leading-relaxed text-content-secondary">
              {personalInfo.summary}
            </p>
          </LebenslaufSection>
        )}

        {experiences.length > 0 && (
          <LebenslaufSection
            title="Work Experience (Berufserfahrung)"
            accentColor={accentColor}
          >
            <div className="space-y-3">
              {experiences.map((exp) => (
                <TabularRow
                  key={exp.id}
                  dateLabel={formatGermanRange(
                    exp.startDate,
                    exp.endDate,
                    exp.current
                  )}
                >
                  <p className="text-sm font-semibold text-content-primary">
                    {exp.title}
                  </p>
                  <p className="text-xs font-medium text-content-secondary">
                    {exp.company}
                    {exp.location ? ` · ${exp.location}` : ""}
                  </p>
                  {exp.description && (
                    <p className="pt-0.5 text-xs leading-relaxed text-content-secondary">
                      {exp.description}
                    </p>
                  )}
                </TabularRow>
              ))}
            </div>
          </LebenslaufSection>
        )}

        {education.length > 0 && (
          <LebenslaufSection
            title="Education (Ausbildung)"
            accentColor={accentColor}
          >
            <div className="space-y-3">
              {education.map((entry) => (
                <TabularRow
                  key={entry.id}
                  dateLabel={formatGermanRange(entry.startDate, entry.endDate)}
                >
                  <p className="text-sm font-semibold text-content-primary">
                    {entry.degree}
                    {entry.field ? ` in ${entry.field}` : ""}
                  </p>
                  <p className="text-xs text-content-secondary">
                    {entry.institution}
                    {entry.gpa ? ` · Grade/GPA: ${entry.gpa}` : ""}
                  </p>
                </TabularRow>
              ))}
            </div>
          </LebenslaufSection>
        )}

        {skills.length > 0 && (
          <LebenslaufSection
            title="Key Competencies (Kenntnisse)"
            accentColor={accentColor}
          >
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="rounded border border-border-subtle bg-surface-page px-2 py-0.5 text-xs text-content-primary"
                >
                  {skill.name}
                  {skill.level ? (
                    <span className="ml-1 text-[10px] text-content-tertiary">
                      ({skill.level})
                    </span>
                  ) : null}
                </span>
              ))}
            </div>
          </LebenslaufSection>
        )}

        {projects.length > 0 && (
          <LebenslaufSection
            title="Projects (Projekte)"
            accentColor={accentColor}
          >
            <div className="space-y-2.5">
              {projects.map((project) => (
                <TabularRow
                  key={project.id}
                  dateLabel={formatGermanRange(
                    project.startDate,
                    project.endDate
                  )}
                >
                  <p className="text-sm font-semibold text-content-primary">
                    {project.name}
                  </p>
                  {project.description && (
                    <p className="text-xs leading-relaxed text-content-secondary">
                      {project.description}
                    </p>
                  )}
                </TabularRow>
              ))}
            </div>
          </LebenslaufSection>
        )}

        {certifications.length > 0 && (
          <LebenslaufSection
            title="Certifications (Zertifikate)"
            accentColor={accentColor}
          >
            <div className="space-y-2">
              {certifications.map((cert) => (
                <TabularRow
                  key={cert.id}
                  dateLabel={formatGermanMonthYear(cert.issueDate)}
                >
                  <p className="text-xs font-semibold text-content-primary">
                    {cert.name}
                  </p>
                  {cert.issuer && (
                    <p className="text-xs text-content-secondary">
                      {cert.issuer}
                    </p>
                  )}
                </TabularRow>
              ))}
            </div>
          </LebenslaufSection>
        )}

        {languages.length > 0 && (
          <LebenslaufSection
            title="Languages (Sprachkenntnisse)"
            accentColor={accentColor}
          >
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs">
              {languages.map((language) => (
                <div key={language.id} className="text-content-primary">
                  <span className="font-semibold">{language.name}:</span>{" "}
                  <span className="text-content-secondary">
                    {language.proficiency}
                  </span>
                </div>
              ))}
            </div>
          </LebenslaufSection>
        )}
      </div>

      <footer className="mt-8 flex items-center justify-between border-t border-border-subtle pt-3 text-xs text-content-tertiary">
        <span>
          {personalInfo?.location ? `${personalInfo.location}, ` : ""}
          {todayGerman}
        </span>
        <span>{personalInfo?.fullName ?? ""}</span>
      </footer>
    </div>
  );
}
