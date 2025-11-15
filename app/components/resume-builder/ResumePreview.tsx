import React from "react";
import { getThemeClasses } from "@/lib/utils/themes";

export default function ResumePreview({
  personal,
  summary,
  experience,
  education,
  skills,
  theme,
  layout,
}: PreviewProps) {
  const hasExperience = experience.some(
    (exp) =>
      exp.jobTitle ||
      exp.company ||
      exp.description ||
      exp.startDate ||
      exp.endDate
  );
  const hasEducation = education.some(
    (edu) =>
      edu.degree ||
      edu.institution ||
      edu.description ||
      edu.startDate ||
      edu.endDate
  );

  const themeClasses = getThemeClasses(theme);

  return (
    <div
      className={`absolute inset-0 overflow-y-auto ${themeClasses.pageBg} ${themeClasses.pageBorder} ${themeClasses.pagePadding} ${themeClasses.pageFontClass}`}
    >
      {/* Inner scroll: content never spills outside white box */}
      {/* Header */}
      <header
        className={`pb-4 ${themeClasses.headerBorder} ${themeClasses.headerExtra}`}
      >
        <h1 className={themeClasses.nameClass}>
          {personal.fullName || "Your Name"}
        </h1>
        <p className={themeClasses.jobTitleClass}>
          {personal.jobTitle || "Your Job Title"}
        </p>
        <div className={themeClasses.contactRowClass}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && (
            <span className={themeClasses.contactSeparator}>
              {personal.phone}
            </span>
          )}
          {personal.location && (
            <span className={themeClasses.contactSeparator}>
              {personal.location}
            </span>
          )}
          {personal.website && (
            <span className={themeClasses.contactSeparator}>
              {personal.website}
            </span>
          )}
        </div>
      </header>

      {/* Main content */}
      {layout === "standard" ? (
        <StandardLayout
          summary={summary}
          experience={experience}
          education={education}
          skills={skills}
          hasEducation={hasEducation}
          hasExperience={hasExperience}
          themeClasses={themeClasses}
        />
      ) : (
        <SidebarLayout
          summary={summary}
          experience={experience}
          education={education}
          skills={skills}
          hasEducation={hasEducation}
          hasExperience={hasExperience}
          themeClasses={themeClasses}
        />
      )}
    </div>
  );
}

/* --- Layouts --- */

type LayoutProps = {
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  hasExperience: boolean;
  hasEducation: boolean;
  themeClasses: ResumeThemeClasses;
};

function StandardLayout({
  summary,
  experience,
  education,
  skills,
  hasExperience,
  hasEducation,
  themeClasses,
}: LayoutProps) {
  return (
    <div className={themeClasses.sectionStackClass}>
      {/* Summary */}
      {summary && (
        <section className={themeClasses.sectionContainerClass}>
          <SectionTitle themeClasses={themeClasses}>Summary</SectionTitle>
          <p className={`mt-1 ${themeClasses.bodyTextClass}`}>{summary}</p>
        </section>
      )}

      {/* Experience */}
      {hasExperience && (
        <section className={themeClasses.sectionContainerClass}>
          <SectionTitle themeClasses={themeClasses}>Experience</SectionTitle>
          <div className={`mt-2 space-y-3 ${themeClasses.listContainerClass}`}>
            {experience.map((exp, index) => {
              const isEmpty =
                !exp.jobTitle &&
                !exp.company &&
                !exp.description &&
                !exp.startDate &&
                !exp.endDate;
              if (isEmpty) return null;
              return (
                <div
                  key={index}
                  className={themeClasses.experienceItemWrapperClass}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <p className={themeClasses.roleTitleClass}>
                        {exp.jobTitle || "Job Title"}
                      </p>
                      <p className={themeClasses.roleSubTitleClass}>
                        {exp.company || "Company"}
                        {exp.location && (
                          <span className={themeClasses.roleSubMutedClass}>
                            {" "}
                            • {exp.location}
                          </span>
                        )}
                      </p>
                    </div>
                    {(exp.startDate || exp.endDate || exp.current) && (
                      <p className={themeClasses.roleDateClass}>
                        {exp.startDate || "Start"} —{" "}
                        {exp.current ? "Present" : exp.endDate || "End"}
                      </p>
                    )}
                  </div>
                  {exp.description && (
                    <p className={`mt-1 ${themeClasses.bodyTextClass}`}>
                      {exp.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Education */}
      {hasEducation && (
        <section className={themeClasses.sectionContainerClass}>
          <SectionTitle themeClasses={themeClasses}>Education</SectionTitle>
          <div className={`mt-2 space-y-3 ${themeClasses.listContainerClass}`}>
            {education.map((edu, index) => {
              const isEmpty =
                !edu.degree &&
                !edu.institution &&
                !edu.description &&
                !edu.startDate &&
                !edu.endDate;
              if (isEmpty) return null;
              return (
                <div
                  key={index}
                  className={themeClasses.educationItemWrapperClass}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <p className={themeClasses.roleTitleClass}>
                        {edu.degree || "Degree"}
                      </p>
                      <p className={themeClasses.roleSubTitleClass}>
                        {edu.institution || "Institution"}
                        {edu.location && (
                          <span className={themeClasses.roleSubMutedClass}>
                            {" "}
                            • {edu.location}
                          </span>
                        )}
                      </p>
                    </div>
                    {(edu.startDate || edu.endDate) && (
                      <p className={themeClasses.roleDateClass}>
                        {edu.startDate || "Start"} — {edu.endDate || "End"}
                      </p>
                    )}
                  </div>
                  {edu.description && (
                    <p className={`mt-1 ${themeClasses.bodyTextClass}`}>
                      {edu.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className={themeClasses.sectionContainerClass}>
          <SectionTitle themeClasses={themeClasses}>Skills</SectionTitle>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {skills.map((skill) => (
              <span key={skill} className={themeClasses.skillChipClass}>
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function SidebarLayout({
  summary,
  experience,
  education,
  skills,
  hasExperience,
  hasEducation,
  themeClasses,
}: LayoutProps) {
  return (
    <div
      className={`mt-4 grid gap-4 text-[11px] leading-relaxed md:grid-cols-[0.9fr_1.5fr] ${themeClasses.sectionStackClass}`}
    >
      {/* Left sidebar: summary + skills + education */}
      <aside
        className={`space-y-3 border-b border-slate-200 pb-3 md:border-b-0 md:border-r md:pr-3 ${themeClasses.sidebarBorderClass}`}
      >
        {summary && (
          <section className={themeClasses.sectionContainerClass}>
            <SectionTitle themeClasses={themeClasses}>Profile</SectionTitle>
            <p className={`mt-1 ${themeClasses.bodyTextClass}`}>{summary}</p>
          </section>
        )}
        {skills.length > 0 && (
          <section className={themeClasses.sectionContainerClass}>
            <SectionTitle themeClasses={themeClasses}>Skills</SectionTitle>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span key={skill} className={themeClasses.skillChipClass}>
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}
        {hasEducation && (
          <section className={themeClasses.sectionContainerClass}>
            <SectionTitle themeClasses={themeClasses}>Education</SectionTitle>
            <div
              className={`mt-2 space-y-3 ${themeClasses.listContainerClass}`}
            >
              {education.map((edu, index) => {
                const isEmpty =
                  !edu.degree &&
                  !edu.institution &&
                  !edu.description &&
                  !edu.startDate &&
                  !edu.endDate;
                if (isEmpty) return null;
                return (
                  <div
                    key={index}
                    className={themeClasses.educationItemWrapperClass}
                  >
                    <p className={themeClasses.roleTitleClass}>
                      {edu.degree || "Degree"}
                    </p>
                    <p className={themeClasses.roleSubTitleClass}>
                      {edu.institution || "Institution"}
                    </p>
                    {(edu.startDate || edu.endDate) && (
                      <p className={themeClasses.roleDateClass}>
                        {edu.startDate || "Start"} — {edu.endDate || "End"}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </aside>

      {/* Right main column: experience */}
      <div className={`space-y-3 md:pl-3 ${themeClasses.sectionStackClass}`}>
        {hasExperience && (
          <section className={themeClasses.sectionContainerClass}>
            <SectionTitle themeClasses={themeClasses}>Experience</SectionTitle>
            <div
              className={`mt-2 space-y-3 ${themeClasses.listContainerClass}`}
            >
              {experience.map((exp, index) => {
                const isEmpty =
                  !exp.jobTitle &&
                  !exp.company &&
                  !exp.description &&
                  !exp.startDate &&
                  !exp.endDate;
                if (isEmpty) return null;
                return (
                  <div
                    key={index}
                    className={themeClasses.experienceItemWrapperClass}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <p className={themeClasses.roleTitleClass}>
                          {exp.jobTitle || "Job Title"}
                        </p>
                        <p className={themeClasses.roleSubTitleClass}>
                          {exp.company || "Company"}
                          {exp.location && (
                            <span className={themeClasses.roleSubMutedClass}>
                              {" "}
                              • {exp.location}
                            </span>
                          )}
                        </p>
                      </div>
                      {(exp.startDate || exp.endDate || exp.current) && (
                        <p className={themeClasses.roleDateClass}>
                          {exp.startDate || "Start"} —{" "}
                          {exp.current ? "Present" : exp.endDate || "End"}
                        </p>
                      )}
                    </div>
                    {exp.description && (
                      <p className={`mt-1 ${themeClasses.bodyTextClass}`}>
                        {exp.description}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

/* --- Theming helpers --- */

function SectionTitle({
  children,
  themeClasses,
}: {
  children: React.ReactNode;
  themeClasses: ResumeThemeClasses;
}) {
  return <h2 className={themeClasses.sectionTitleClass}>{children}</h2>;
}
