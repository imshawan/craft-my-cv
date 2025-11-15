"use client";

import React from "react";
import { getThemeClasses } from "@/lib/utils/themes";
import { toast } from "react-hot-toast";
import ResumePreview from "./ResumePreview";

type ResumePreviewContainerProps = PreviewProps & {
  onDownload: () => Promise<void>;
};

export default function ResumePreviewContainer({
  personal,
  summary,
  experience,
  education,
  skills,
  theme,
  layout,
  onDownload,
}: ResumePreviewContainerProps) {
    const [isFullscreen, setIsFullscreen] = React.useState(false);
    const [animateIn, setAnimateIn] = React.useState(false);

  // rough estimate just for UX
  const totalChars =
    (summary?.length ?? 0) +
    experience.reduce(
      (acc, e) =>
        acc +
        (e.jobTitle?.length ?? 0) +
        (e.company?.length ?? 0) +
        (e.description?.length ?? 0),
      0
    ) +
    education.reduce(
      (acc, e) =>
        acc +
        (e.degree?.length ?? 0) +
        (e.institution?.length ?? 0) +
        (e.description?.length ?? 0),
      0
    ) +
    skills.join(", ").length;

  const estimatedPages = Math.max(1, Math.ceil(totalChars / 1800));
  const themeClasses = getThemeClasses(theme);

  const openFullscreen = () => {
    setIsFullscreen(true);
    // trigger animation on next frame
    requestAnimationFrame(() => setAnimateIn(true));
  };

  const closeFullscreen = () => {
    setAnimateIn(false);
    // wait for transition to finish
    setTimeout(() => setIsFullscreen(false), 200);
  };

  const handleDownload = () => {
    toast.promise(onDownload(), {
        loading: "Preparing your resume…",
        success: "Resume ready! Download started.",
        error: "Something went wrong.",
      },
      {
        style: {
          padding: "12px 16px",
          borderRadius: "12px",
          background: "white",
          border: "1px solid #e5e7eb",
          boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
        },
        duration: 6000,
        className: "backdrop-blur",
      }
    )
  }

  return (
    <React.Fragment>
        <div className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-[0_18px_45px_rgba(15,23,42,0.65)] backdrop-blur">
          {/* Card header */}
          <div className="mb-3 flex items-center justify-between gap-2 px-1">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
                Preview
              </p>
              <p className="text-[11px] text-slate-500">
                Scroll inside the page to see the full resume.
              </p>
            </div>
            <div className="flex gap-2">
                <div className="relative group print:hidden">
                  <button
                    type="button"
                    onClick={openFullscreen}
                    className="flex h-8 w-8 items-center justify-center cursor-pointer rounded-xl border border-slate-700 bg-slate-800/70 text-slate-200 hover:bg-slate-700 hover:border-slate-500 transition"
                  >
                    {/* fullscreen icon (expand) */}
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4"
                      />
                    </svg>
                  </button>
                  {/* hover text */}
                  <span className="pointer-events-none absolute left-1/2 -top-2 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md bg-slate-800 px-2 py-1 text-[10px] text-slate-200 opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                    Fullscreen
                  </span>
                </div>
              {/* Download button — icon only, text appears on hover */}
              <div className="relative group print:hidden">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="flex h-8 w-8 items-center justify-center cursor-pointer rounded-xl border border-slate-700 bg-slate-800/70 text-slate-200 hover:bg-slate-700 hover:border-slate-500 transition"
                >
                  {/* download icon */}
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16"
                    />
                  </svg>
                </button>
                {/* hover text */}
                <span className="pointer-events-none absolute left-1/2 -top-2 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md bg-slate-800 px-2 py-1 text-[10px] text-slate-200 opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                Download
                </span>

              </div>
              <div className="inline-flex items-center gap-1 rounded-full border border-slate-800 bg-slate-900 px-2 py-1 text-[10px] text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />~
                {estimatedPages} page{estimatedPages > 1 ? "s" : ""}
              </div>
            </div>
          </div>
          <div className="mt-1 flex-1">
            {/* A4-style page with internal scroll */}
            <div className="relative mx-auto w-full max-w-[680px]">
              <div
                id="resume-preview-page"
                className={`relative aspect-[1/1.414] w-full overflow-hidden rounded-xl text-slate-900 shadow-[0_18px_45px_rgba(15,23,42,0.35)] ${themeClasses.pageBg} ${themeClasses.pageBorder}`}
              >
                <ResumePreview
                  personal={personal}
                  summary={summary}
                  experience={experience}
                  education={education}
                  skills={skills}
                  theme={theme}
                  layout={layout}
                />
              </div>
            </div>
          </div>
        </div>
        {/* Fullscreen overlay */}
      {/* Fullscreen overlay */}
      {isFullscreen && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm transition-opacity duration-200 ${
            animateIn ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="relative flex h-[min(100vh-3rem,900px)] w-[min(100vw-2rem,1100px)] flex-col rounded-2xl border border-slate-800 bg-slate-900 shadow-[0_20px_60px_rgba(15,23,42,0.9)]">
            {/* Overlay header (inside viewport, not chopped) */}
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <div>
                <p className="text-xs font-medium text-slate-200">
                  Fullscreen preview
                </p>
                <p className="text-[11px] text-slate-500">
                  Press Esc or close to exit.
                </p>
              </div>

              <div className="flex items-center gap-2">
                {/* Reuse download in fullscreen if you want */}
                <div className="relative group">
                  <button
                    type="button"
                    onClick={onDownload}
                    className="flex h-8 w-8 items-center justify-center cursor-pointer rounded-xl border border-slate-700 bg-slate-800/70 text-slate-200 hover:bg-slate-700 hover:border-slate-500 transition"
                  >
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16"
                      />
                    </svg>
                  </button>
                  <span className="pointer-events-none absolute -right-2 top-1/2 -translate-y-1/2 translate-x-full whitespace-nowrap rounded-md bg-slate-800 px-2 py-1 text-[10px] text-slate-200 opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                    Download
                  </span>
                </div>

                {/* Close fullscreen */}
                <div className="relative group">
                  <button
                    type="button"
                    onClick={closeFullscreen}
                    className="flex h-8 w-8 items-center justify-center cursor-pointer rounded-xl border border-slate-700 bg-slate-800/70 text-slate-200 hover:bg-slate-700 hover:border-slate-500 transition"
                  >
                    {/* X icon */}
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                  <span className="pointer-events-none absolute -right-2 top-1/2 -translate-y-1/2 translate-x-full whitespace-nowrap rounded-md bg-slate-800 px-2 py-1 text-[10px] text-slate-200 opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                    Close
                  </span>
                </div>
              </div>
            </div>

            {/* Scrollable resume area */}
            <div className={`flex-1 overflow-auto p-4 md:p-6 transform transition-transform duration-200 ${
              animateIn ? "scale-100 translate-y-0" : "scale-95 -translate-y-2"
            }`}>
              <div className="relative mx-auto w-full max-w-[820px]">
                <div
                  className={`relative aspect-[1/1.414] w-full overflow-hidden rounded-xl text-slate-900 shadow-[0_18px_45px_rgba(15,23,42,0.35)] ${themeClasses.pageBg} ${themeClasses.pageBorder}`}
                >
                  <ResumePreview
                    personal={personal}
                    summary={summary}
                    experience={experience}
                    education={education}
                    skills={skills}
                    theme={theme}
                    layout={layout}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </React.Fragment>
  );
}
