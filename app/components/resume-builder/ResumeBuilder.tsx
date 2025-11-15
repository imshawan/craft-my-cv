"use client";

import React, { useState } from "react";

import ResumeForm from "./ResumeForm";
import ResumePreviewContainer from "./ResumePreviewContainer";
import { LAYOUT_OPTIONS, THEME_OPTIONS } from "@/lib/utils/themes";

const defaultPersonal: PersonalInfo = {
  fullName: "Alex Johnson",
  jobTitle: "Senior Software Engineer",
  email: "alex.johnson@example.com",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  website: "linkedin.com/in/alexjohnson",
};

const defaultSummary =
  "Results-driven software engineer with 6+ years of experience building scalable web applications, leading cross-functional teams, and delivering high-impact features in fast-paced environments.";

const defaultExperience: ExperienceItem[] = [
  {
    jobTitle: "Senior Software Engineer",
    company: "TechFlow Inc.",
    location: "San Francisco, CA",
    startDate: "Jan 2021",
    endDate: "",
    current: true,
    description:
      "Leading a small engineering squad to design and ship core product features. Improved page performance by 35% with careful profiling and refactoring.",
  },
  {
    jobTitle: "Software Engineer",
    company: "CloudBase Labs",
    location: "Remote",
    startDate: "Jun 2018",
    endDate: "Dec 2020",
    current: false,
    description:
      "Collaborated with product and design to build a multi-tenant B2B SaaS platform serving thousands of users.",
  },
];

const defaultEducation: EducationItem[] = [
  {
    degree: "B.Sc. in Computer Science",
    institution: "State University",
    location: "Los Angeles, CA",
    startDate: "2014",
    endDate: "2018",
    description:
      "Graduated with honors. Focused on software engineering and distributed systems.",
  },
];

const defaultSkills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Next.js",
  "REST APIs",
  "SQL & NoSQL",
];

export default function ResumeBuilder() {
  const [personal, setPersonal] = useState<PersonalInfo>(defaultPersonal);
  const [summary, setSummary] = useState<string>(defaultSummary);
  const [experience, setExperience] =
    useState<ExperienceItem[]>(defaultExperience);
  const [education, setEducation] = useState<EducationItem[]>(defaultEducation);
  const [skills, setSkills] = useState<string[]>(defaultSkills);

  const [theme, setTheme] = useState<ResumeTheme>("classic");
  const [layout, setLayout] = useState<ResumeLayout>("standard");

  const handlePersonalChange = (field: keyof PersonalInfo, value: string) => {
    setPersonal((prev) => ({ ...prev, [field]: value }));
  };

  const handleExperienceChange = (
    index: number,
    field: keyof ExperienceItem,
    value: string | boolean
  ) => {
    setExperience((prev) => {
      const updated = [...prev];
      const item = { ...updated[index], [field]: value };
      if (field === "current" && value === true) {
        item.endDate = "";
      }
      updated[index] = item;
      return updated;
    });
  };

  const addExperience = () => {
    setExperience((prev) => [
      ...prev,
      {
        jobTitle: "",
        company: "",
        location: "",
        startDate: "",
        endDate: "",
        current: false,
        description: "",
      },
    ]);
  };

  const removeExperience = (index: number) => {
    setExperience((prev) => prev.filter((_, i) => i !== index));
  };

  const handleEducationChange = (
    index: number,
    field: keyof EducationItem,
    value: string
  ) => {
    setEducation((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const addEducation = () => {
    setEducation((prev) => [
      ...prev,
      {
        degree: "",
        institution: "",
        location: "",
        startDate: "",
        endDate: "",
        description: "",
      },
    ]);
  };

  const removeEducation = (index: number) => {
    setEducation((prev) => prev.filter((_, i) => i !== index));
  };

  const addSkill = (skill: string) => {
    const trimmed = skill.trim();
    if (!trimmed) return;
    if (skills.includes(trimmed)) return;
    setSkills((prev) => [...prev, trimmed]);
  };

  const removeSkill = (skill: string) => {
    setSkills((prev) => prev.filter((s) => s !== skill));
  };

  const resetAll = () => {
    setPersonal(defaultPersonal);
    setSummary(defaultSummary);
    setExperience(defaultExperience);
    setEducation(defaultEducation);
    setSkills(defaultSkills);
    setTheme("classic");
    setLayout("standard");
  };

  const handleDownload = async () => {
    const payload = {
      personal,
      summary,
      experience,
      education,
      skills,
      theme,
      layout,
    };

    const res = await fetch("/api/resume/pdf", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      console.error("Failed to download PDF");
      return;
    }

    const blob = await res.blob();
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "resume.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-full bg-slate-950">
      {/* constrain + center the whole builder */}
      <main className="mx-auto flex h-full max-w-6xl flex-col px-4 py-4 lg:px-6 lg:py-6">
        {/* Compact top bar so content fits on screen */}
        <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-[180px]">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-50 md:text-3xl">
              Resume Builder
            </h1>
            <p className="mt-1 max-w-md text-xs text-slate-400">
              Edit on the left, see live preview on the right. No need to move
              around – everything stays in view.
            </p>
          </div>

          <div className="flex flex-1 flex-wrap items-stretch justify-end gap-3">
            {/* Theme dropdown */}
            <div className="min-w-[220px] sm:min-w-[225px] rounded-2xl border border-slate-900 bg-slate-900/60 px-3 py-2 sm:px-3 sm:py-2.5">
              <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400">
                Theme
              </p>
              <div className="relative">
                <select
                  value={theme}
                  onChange={(e) => setTheme(e.target.value as ResumeTheme)}
                  className="w-full appearance-none rounded-xl border border-slate-800 bg-slate-950 px-3 py-1.5 pr-8 text-xs text-slate-100 outline-none focus:border-slate-400 focus:ring-0"
                >
                  {THEME_OPTIONS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-[10px] text-slate-500">
                  ▼
                </span>
              </div>
            </div>

            {/* Layout selector */}
            <div className="min-w-[220px] sm:min-w-[225px] rounded-2xl border border-slate-900 bg-slate-900/60 px-3 py-2 sm:px-3 sm:py-2.5">
              <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400">
                Layout
              </p>
              <div className="flex gap-1.5">
                {LAYOUT_OPTIONS.map((l) => {
                  const active = l.id === layout;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setLayout(l.id)}
                      className={`flex-1 rounded-lg border px-2 py-1.5 text-left text-[11px] transition ${
                        active
                          ? "border-slate-100 bg-slate-100/10 text-slate-50"
                          : "border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-500 hover:text-slate-100"
                      }`}
                    >
                      {l.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </header>

        {/* Main split: fixed-height builder area */}
        <section className="flex-1 h-full">
          <div className="grid h-[calc(100vh)] gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1.1fr)]">
            {/* Left: Form panel with its own scroll – main focus */}
            <div className="h-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 shadow-[0_18px_45px_rgba(15,23,42,0.65)] backdrop-blur">
              <ResumeForm
                personal={personal}
                onPersonalChange={handlePersonalChange}
                summary={summary}
                onSummaryChange={setSummary}
                experience={experience}
                onExperienceChange={handleExperienceChange}
                onAddExperience={addExperience}
                onRemoveExperience={removeExperience}
                education={education}
                onEducationChange={handleEducationChange}
                onAddEducation={addEducation}
                onRemoveEducation={removeEducation}
                skills={skills}
                onAddSkill={addSkill}
                onRemoveSkill={removeSkill}
                onReset={resetAll}
                onDownload={handleDownload}
              />
            </div>

            {/* Right: Preview panel, full height, with A4 scroll inside */}
            <aside className="h-full">
              <ResumePreviewContainer
                personal={personal}
                summary={summary}
                experience={experience}
                education={education}
                skills={skills}
                theme={theme}
                layout={layout}
                onDownload={handleDownload}
              />
            </aside>
          </div>
        </section>
      </main>
    </div>
  );
}
