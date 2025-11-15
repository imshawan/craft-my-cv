import React, { useState } from "react";

type ResumeFormProps = {
  personal: PersonalInfo;
  onPersonalChange: (field: keyof PersonalInfo, value: string) => void;
  summary: string;
  onSummaryChange: (value: string) => void;
  experience: ExperienceItem[];
  onExperienceChange: (
    index: number,
    field: keyof ExperienceItem,
    value: string | boolean
  ) => void;
  onAddExperience: () => void;
  onRemoveExperience: (index: number) => void;
  education: EducationItem[];
  onEducationChange: (
    index: number,
    field: keyof EducationItem,
    value: string
  ) => void;
  onAddEducation: () => void;
  onRemoveEducation: (index: number) => void;
  skills: string[];
  onAddSkill: (skill: string) => void;
  onRemoveSkill: (skill: string) => void;
  onReset: () => void;
  onDownload: () => void;
};

export default function ResumeForm(props: ResumeFormProps) {
  const {
    personal,
    onPersonalChange,
    summary,
    onSummaryChange,
    experience,
    onExperienceChange,
    onAddExperience,
    onRemoveExperience,
    education,
    onEducationChange,
    onAddEducation,
    onRemoveEducation,
    skills,
    onAddSkill,
    onRemoveSkill,
    onReset,
    onDownload
  } = props;

  const [skillInput, setSkillInput] = useState("");

  const handleAddSkill = () => {
    onAddSkill(skillInput);
    setSkillInput("");
  };

  const handleSkillKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSkill();
    }
  };

  return (
    <div className="max-h-[calc(100vh)] overflow-y-auto px-5 py-5 sm:px-6 sm:py-6 lg:px-7 lg:py-7">
      {/* Small header row inside card */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-medium text-slate-50">Resume details</h2>
          <p className="text-xs text-slate-400">
            Keep it concise. Focus on your strongest experience and skills.
          </p>
        </div>
      </div>

      <div className="space-y-8">
        {/* Personal info */}
        <section>
          <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
            Personal information
          </h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <Label>Full name</Label>
              <Input
                value={personal.fullName}
                onChange={(e) => onPersonalChange("fullName", e.target.value)}
                placeholder="Full name"
              />
            </div>
            <div className="md:col-span-2">
              <Label>Job title</Label>
              <Input
                value={personal.jobTitle}
                onChange={(e) => onPersonalChange("jobTitle", e.target.value)}
                placeholder="e.g. Senior Software Engineer"
              />
            </div>
            <div>
              <Label>Email</Label>
              <Input
                value={personal.email}
                onChange={(e) => onPersonalChange("email", e.target.value)}
                placeholder="you@example.com"
                type="email"
              />
            </div>
            <div>
              <Label>Phone</Label>
              <Input
                value={personal.phone}
                onChange={(e) => onPersonalChange("phone", e.target.value)}
                placeholder="+1 (555) 000-0000"
              />
            </div>
            <div>
              <Label>Location</Label>
              <Input
                value={personal.location}
                onChange={(e) => onPersonalChange("location", e.target.value)}
                placeholder="City, Country"
              />
            </div>
            <div>
              <Label>Website / LinkedIn</Label>
              <Input
                value={personal.website}
                onChange={(e) => onPersonalChange("website", e.target.value)}
                placeholder="portfolio.com / linkedin.com/in/you"
              />
            </div>
          </div>
        </section>

        {/* Summary */}
        <section>
          <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
            Summary
          </h3>
          <div className="mt-4">
            <Label>Professional summary</Label>
            <Textarea
              value={summary}
              onChange={(e) => onSummaryChange(e.target.value)}
              placeholder="A short 2–3 sentence overview of your experience and strengths."
              minRows={4}
            />
          </div>
        </section>

        {/* Experience */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
              Work experience
            </h3>
            <button
              type="button"
              onClick={onAddExperience}
              className="rounded-full border border-slate-700 px-3 py-1 text-[11px] font-medium text-slate-100 hover:border-slate-500 hover:bg-slate-800"
            >
              + Add role
            </button>
          </div>

          <div className="space-y-4">
            {experience.map((exp, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-4"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <p className="text-[11px] font-medium text-slate-300">
                    Role #{index + 1}
                  </p>
                  {experience.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onRemoveExperience(index)}
                      className="text-[11px] text-slate-500 hover:text-red-400"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  <div>
                    <Label>Job title</Label>
                    <Input
                      value={exp.jobTitle}
                      onChange={(e) =>
                        onExperienceChange(index, "jobTitle", e.target.value)
                      }
                      placeholder="e.g. Senior Engineer"
                      small
                    />
                  </div>
                  <div>
                    <Label>Company</Label>
                    <Input
                      value={exp.company}
                      onChange={(e) =>
                        onExperienceChange(index, "company", e.target.value)
                      }
                      placeholder="Company name"
                      small
                    />
                  </div>
                  <div>
                    <Label>Location</Label>
                    <Input
                      value={exp.location}
                      onChange={(e) =>
                        onExperienceChange(index, "location", e.target.value)
                      }
                      placeholder="City, Country"
                      small
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label>Start date</Label>
                      <Input
                        value={exp.startDate}
                        onChange={(e) =>
                          onExperienceChange(index, "startDate", e.target.value)
                        }
                        placeholder="Jan 2020"
                        small
                      />
                    </div>
                    <div>
                      <Label>End date</Label>
                      <Input
                        value={exp.current ? "Present" : exp.endDate}
                        onChange={(e) =>
                          onExperienceChange(index, "endDate", e.target.value)
                        }
                        placeholder="Present / Dec 2023"
                        disabled={exp.current}
                        small
                      />
                      <label className="mt-1 flex items-center gap-2 text-[11px] text-slate-400">
                        <input
                          type="checkbox"
                          className="h-3 w-3 rounded border-slate-500 bg-slate-900 text-indigo-500 focus:ring-indigo-500"
                          checked={exp.current}
                          onChange={(e) =>
                            onExperienceChange(index, "current", e.target.checked)
                          }
                        />
                        Currently working here
                      </label>
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <Label>Description</Label>
                    <Textarea
                      value={exp.description}
                      onChange={(e) =>
                        onExperienceChange(index, "description", e.target.value)
                      }
                      placeholder="Highlight impact, ownership, and measurable outcomes."
                      minRows={3}
                      small
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
              Education
            </h3>
            <button
              type="button"
              onClick={onAddEducation}
              className="rounded-full border border-slate-700 px-3 py-1 text-[11px] font-medium text-slate-100 hover:border-slate-500 hover:bg-slate-800"
            >
              + Add education
            </button>
          </div>

          <div className="space-y-4">
            {education.map((edu, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-4"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <p className="text-[11px] font-medium text-slate-300">
                    Entry #{index + 1}
                  </p>
                  {education.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onRemoveEducation(index)}
                      className="text-[11px] text-slate-500 hover:text-red-400"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  <div>
                    <Label>Degree</Label>
                    <Input
                      value={edu.degree}
                      onChange={(e) =>
                        onEducationChange(index, "degree", e.target.value)
                      }
                      placeholder="e.g. B.Sc. Computer Science"
                      small
                    />
                  </div>
                  <div>
                    <Label>Institution</Label>
                    <Input
                      value={edu.institution}
                      onChange={(e) =>
                        onEducationChange(index, "institution", e.target.value)
                      }
                      placeholder="University / College"
                      small
                    />
                  </div>
                  <div>
                    <Label>Location</Label>
                    <Input
                      value={edu.location}
                      onChange={(e) =>
                        onEducationChange(index, "location", e.target.value)
                      }
                      placeholder="City, Country"
                      small
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label>Start year</Label>
                      <Input
                        value={edu.startDate}
                        onChange={(e) =>
                          onEducationChange(index, "startDate", e.target.value)
                        }
                        placeholder="2014"
                        small
                      />
                    </div>
                    <div>
                      <Label>End year</Label>
                      <Input
                        value={edu.endDate}
                        onChange={(e) =>
                          onEducationChange(index, "endDate", e.target.value)
                        }
                        placeholder="2018"
                        small
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <Label>Description</Label>
                    <Textarea
                      value={edu.description}
                      onChange={(e) =>
                        onEducationChange(index, "description", e.target.value)
                      }
                      placeholder="Key coursework, honors, or activities."
                      minRows={3}
                      small
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section>
          <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
            Skills
          </h3>
          <div className="mt-4 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Input
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={handleSkillKeyDown}
                placeholder="Add a skill and press Enter"
                small
                className="flex-1 min-w-[140px]"
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="rounded-lg bg-slate-50 px-3 py-2 text-[11px] font-medium text-slate-900 hover:bg-slate-200"
              >
                Add skill
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {skills.length === 0 && (
                <p className="text-[11px] text-slate-500">
                  No skills added yet. Start with 6–10 core skills.
                </p>
              )}
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 rounded-full bg-slate-800 px-3 py-1 text-[11px] text-slate-50"
                >
                  {skill}
                  <button
                    type="button"
                    className="text-slate-400 hover:text-red-400"
                    onClick={() => onRemoveSkill(skill)}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Actions */}
        <section className="border-t border-slate-800 pt-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
               onClick={onDownload}
              className="inline-flex items-center justify-center rounded-lg bg-slate-50 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-200"
            >
              Download PDF
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center justify-center rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-100 hover:border-slate-500 hover:bg-slate-900"
            >
              Reset
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

/* --- Reusable minimal form primitives --- */

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  small?: boolean;
};

function Input({ small, className = "", ...props }: InputProps) {
  const base =
    "w-full rounded-lg border border-slate-700 bg-slate-900 px-3 text-slate-50 placeholder:text-slate-500 outline-none focus:border-slate-300 focus:ring-0";
  const size = small ? "py-1.5 text-[11px]" : "py-2 text-sm";
  return <input className={`${base} ${size} ${className}`} {...props} />;
}

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  minRows?: number;
  small?: boolean;
};

function Textarea({ minRows = 3, small, className = "", ...props }: TextareaProps) {
  const base =
    "w-full rounded-lg border border-slate-700 bg-slate-900 px-3 text-slate-50 placeholder:text-slate-500 outline-none focus:border-slate-300 focus:ring-0";
  const size = small ? "py-1.5 text-[11px]" : "py-2 text-sm";
  return (
    <textarea
      rows={minRows}
      className={`${base} ${size} ${className}`}
      {...props}
    />
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="mb-1 block text-[11px] font-medium text-slate-300">
      {children}
    </label>
  );
}
