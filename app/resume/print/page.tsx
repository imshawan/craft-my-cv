"use client";

import React, { useEffect, useState } from "react";
import {ResumePreview} from "@/app/components/resume-builder/ResumePreview";


const fallbackData: ResumeData = {
  personal: {
    fullName: "Your Name",
    jobTitle: "Your Job Title",
    email: "you@example.com",
    phone: "",
    location: "",
    website: "",
  },
  summary:
    "Short professional summary goes here. This is a print preview fallback.",
  experience: [],
  education: [],
  skills: [],
  theme: "classic",
  layout: "standard",
};

export default function PrintResumePage() {
  const [data, setData] = useState<ResumeData | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && window.__RESUME_DATA__) {
      setData(window.__RESUME_DATA__!);
    } else {
      // If someone manually opens /resume/print in browser
      setData(fallbackData);
    }
  }, []);

  const resolved = data ?? fallbackData;

  return (
    <html>
      <head>
        <title>Resume Print Preview</title>
      </head>
      <body className="bg-slate-100 flex items-center justify-center min-h-screen">
        {/* reuse exact same preview component */}
        <div className="w-[800px] max-w-full p-6">
          <ResumePreview
            personal={resolved.personal}
            summary={resolved.summary}
            experience={resolved.experience}
            education={resolved.education}
            skills={resolved.skills}
            theme={resolved.theme}
            layout={resolved.layout}
          />
        </div>
      </body>
    </html>
  );
}
