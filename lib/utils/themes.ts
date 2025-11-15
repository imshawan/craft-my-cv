
export const THEME_OPTIONS: { id: ResumeTheme; label: string; description: string }[] = [
  { id: "classic", label: "Classic", description: "Neutral, professional résumé style." },
  { id: "minimal", label: "Minimal", description: "Airy layout, lots of whitespace." },
  { id: "bold", label: "Bold", description: "Strong accent color and titles." },
  { id: "compact", label: "Compact", description: "Denser layout to fit more content." },
  { id: "serif", label: "Serif", description: "Bookish, academic serif look." },
  { id: "soft", label: "Soft", description: "Rounded, pastel, friendly style." },
  { id: "midnight", label: "Midnight", description: "Dark header with strong contrast." },
  { id: "bordered", label: "Bordered", description: "Each section in clean boxes." },
  { id: "underline", label: "Underline", description: "Bold underlines under headings." },
  { id: "mono", label: "Mono", description: "Grayscale, ATS-focused resume." },
  { id: "card", label: "Card", description: "Card-style blocks for each section." },

  { id: "timeline", label: "Timeline", description: "Vertical timeline for experience & education." },
  { id: "gradient", label: "Gradient", description: "Colorful gradient banner header." },
  { id: "glass", label: "Glass", description: "Glassmorphism cards on a soft background." },
  { id: "stripe", label: "Stripe", description: "Bold colored stripes behind section titles." },
  { id: "hero", label: "Hero", description: "Big centered name with a portfolio vibe." },
  { id: "corporate", label: "Corporate", description: "Executive, clean layout with a professional blue accent." },
{ id: "creative", label: "Creative", description: "Modern, vibrant layout with soft gradients and artistic flair." },
{ id: "sidebar", label: "Sidebar", description: "Bold left-side highlight bar with structured content sections." },

{ id: "elegant", label: "Elegant", description: "Luxury serif vibe with refined spacing and subtle accents." },
{ id: "duotone", label: "Duotone", description: "High-contrast two-color resume with a bold personality." },
{ id: "editorial", label: "Editorial", description: "Magazine-style layout inspired by premium print typography." },
{ id: "tech", label: "Tech", description: "Dark modern UI with subtle neon undertones — very startup." },

];


export const LAYOUT_OPTIONS: { id: ResumeLayout; label: string; description: string }[] = [
  { id: "standard", label: "Standard", description: "Single-column, ATS-friendly." },
  { id: "sidebar", label: "Sidebar", description: "Info & skills on the left." },
];

const THEME_PRESETS = {
  minimal: {
    pageBg: "bg-slate-50",
    pageBorder: "border border-slate-200",
    pagePadding: "p-7",
    pageFontClass: "font-sans",
    headerBorder: "border-b border-slate-200",
    headerExtra: "",
    nameClass: "text-xl font-semibold tracking-tight text-slate-900",
    jobTitleClass:
      "mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500",
    contactRowClass:
      "mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-500",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-slate-300",
    sectionTitleClass:
      "text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500",
    bodyTextClass: "text-[11px] text-slate-700",
    roleTitleClass: "text-[11px] font-semibold text-slate-900",
    roleSubTitleClass: "text-[11px] text-slate-700",
    roleSubMutedClass: "text-slate-400",
    roleDateClass: "text-[10px] text-slate-400",
    skillChipClass:
      "rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] text-slate-800",
    sectionContainerClass: "",
    sectionStackClass: "mt-4 space-y-4 text-[11px] leading-relaxed",
    listContainerClass: "",
    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",
    sidebarBorderClass: "",
  },

  bold: {
    pageBg: "bg-white",
    pageBorder: "border border-slate-900/10",
    pagePadding: "p-7",
    pageFontClass: "font-sans",
    headerBorder: "border-b border-slate-900/10",
    headerExtra: "pl-3 border-l-4 border-indigo-500",
    nameClass: "text-2xl font-semibold tracking-tight text-slate-900",
    jobTitleClass:
      "mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-600",
    contactRowClass:
      "mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-600",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-slate-300",
    sectionTitleClass:
      "text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-700",
    bodyTextClass: "text-[11px] text-slate-800",
    roleTitleClass: "text-[11px] font-semibold text-slate-900",
    roleSubTitleClass: "text-[11px] text-slate-700",
    roleSubMutedClass: "text-slate-400",
    roleDateClass: "text-[10px] font-medium text-indigo-600",
    skillChipClass:
      "rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] text-indigo-800 border border-indigo-100",
    sectionContainerClass: "",
    sectionStackClass: "mt-4 space-y-4 text-[11px] leading-relaxed",
    listContainerClass: "",
    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",
    sidebarBorderClass: "",
  },

  compact: {
    pageBg: "bg-white",
    pageBorder: "border border-slate-300",
    pagePadding: "px-6 py-5",
    pageFontClass: "font-sans",
    headerBorder: "border-b border-slate-200",
    headerExtra: "",
    nameClass: "text-[18px] font-semibold tracking-tight text-slate-900",
    jobTitleClass:
      "mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-600",
    contactRowClass:
      "mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[9px] text-slate-500",
    contactSeparator:
      "before:mx-1.5 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-slate-300",
    sectionTitleClass:
      "text-[9px] font-semibold uppercase tracking-[0.22em] text-slate-600",
    bodyTextClass: "text-[10px] leading-snug text-slate-700",
    roleTitleClass: "text-[10px] font-semibold text-slate-900",
    roleSubTitleClass: "text-[10px] text-slate-700",
    roleSubMutedClass: "text-slate-400",
    roleDateClass: "text-[9px] text-slate-400",
    skillChipClass:
      "rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[9px] text-slate-800",
    sectionContainerClass: "",
    sectionStackClass: "mt-3 space-y-3 text-[10px] leading-snug",
    listContainerClass: "space-y-2",
    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",
    sidebarBorderClass: "",
  },

  serif: {
    pageBg: "bg-[#fdfaf5]",
    pageBorder: "border border-amber-200",
    pagePadding: "px-7 py-6",
    pageFontClass: "font-serif",
    headerBorder: "border-b border-amber-200",
    headerExtra: "",
    nameClass: "text-2xl font-semibold tracking-tight text-slate-900",
    jobTitleClass: "mt-1 text-[11px] italic text-amber-800",
    contactRowClass:
      "mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-700",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-amber-300",
    sectionTitleClass:
      "text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-900",
    bodyTextClass: "text-[11px] leading-relaxed text-slate-800",
    roleTitleClass: "text-[11px] font-semibold text-slate-900",
    roleSubTitleClass: "text-[11px] text-slate-800",
    roleSubMutedClass: "text-amber-700",
    roleDateClass: "text-[10px] text-amber-700",
    skillChipClass:
      "rounded-full border border-amber-300 bg-amber-50 px-2.5 py-1 text-[10px] text-amber-900",
    sectionContainerClass: "",
    sectionStackClass: "mt-4 space-y-4 text-[11px] leading-relaxed",
    listContainerClass: "",
    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",
    sidebarBorderClass: "border-amber-200",
  },

  soft: {
    pageBg: "bg-sky-50",
    pageBorder: "border border-sky-100",
    pagePadding: "p-7",
    pageFontClass: "font-sans",
    headerBorder: "border-b border-sky-100",
    headerExtra: "rounded-t-xl bg-sky-100/80 -m-7 mb-3 px-7 pt-5 pb-3",
    nameClass: "text-2xl font-semibold tracking-tight text-slate-900",
    jobTitleClass:
      "mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-sky-800",
    contactRowClass:
      "mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-600",
    contactSeparator:
      "before:mx-1.5 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-sky-300",
    sectionTitleClass:
      "text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-900",
    bodyTextClass: "text-[11px] text-slate-800",
    roleTitleClass: "text-[11px] font-semibold text-slate-900",
    roleSubTitleClass: "text-[11px] text-slate-700",
    roleSubMutedClass: "text-sky-700",
    roleDateClass: "text-[10px] text-sky-700",
    skillChipClass:
      "rounded-full bg-white px-2.5 py-1 text-[10px] text-sky-900 shadow-sm",
    sectionContainerClass: "rounded-lg bg-white/70 px-3 py-2.5 mb-1",
    sectionStackClass: "mt-3 space-y-3 text-[11px] leading-relaxed",
    listContainerClass: "space-y-2.5",
    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",
    sidebarBorderClass: "border-sky-100",
  },

  midnight: {
    pageBg: "bg-white",
    pageBorder: "border border-slate-900/40",
    pagePadding: "p-0",
    pageFontClass: "font-sans",
    headerBorder: "",
    headerExtra: "bg-slate-900 text-white px-7 pt-5 pb-4 rounded-t-xl",
    nameClass: "text-2xl font-semibold tracking-tight text-white",
    jobTitleClass:
      "mt-1 text-[11px] font-medium uppercase tracking-[0.2em] text-sky-300",
    contactRowClass:
      "mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-200",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-slate-500",
    sectionTitleClass:
      "text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-800",
    bodyTextClass: "text-[11px] text-slate-800",
    roleTitleClass: "text-[11px] font-semibold text-slate-900",
    roleSubTitleClass: "text-[11px] text-slate-700",
    roleSubMutedClass: "text-slate-400",
    roleDateClass: "text-[10px] text-slate-500",
    skillChipClass:
      "rounded-full border border-slate-300 bg-slate-50 px-2.5 py-1 text-[10px] text-slate-900",
    sectionContainerClass:
      "px-7 pt-3 pb-2 border-b border-slate-100 last:border-b-0",
    sectionStackClass: "mt-4 space-y-2 text-[11px] leading-relaxed",
    listContainerClass: "",
    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",
    sidebarBorderClass: "border-slate-200",
  },

  bordered: {
    pageBg: "bg-white",
    pageBorder: "border border-slate-300",
    pagePadding: "p-7",
    pageFontClass: "font-sans",
    headerBorder: "border-b border-slate-200",
    headerExtra: "",
    nameClass: "text-2xl font-semibold tracking-tight text-slate-900",
    jobTitleClass:
      "mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-600",
    contactRowClass:
      "mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-500",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-slate-300",
    sectionTitleClass:
      "text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-700",
    bodyTextClass: "text-[11px] text-slate-700",
    roleTitleClass: "text-[11px] font-semibold text-slate-900",
    roleSubTitleClass: "text-[11px] text-slate-700",
    roleSubMutedClass: "text-slate-400",
    roleDateClass: "text-[10px] text-slate-500",
    skillChipClass:
      "rounded-full border border-slate-300 bg-slate-50 px-2.5 py-1 text-[10px] text-slate-800",
    sectionContainerClass: "rounded-lg border border-slate-200 px-3 py-2.5",
    sectionStackClass: "mt-4 space-y-3 text-[11px] leading-relaxed",
    listContainerClass: "",
    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",
    sidebarBorderClass: "border-slate-200",
  },

  underline: {
    pageBg: "bg-white",
    pageBorder: "border border-slate-200",
    pagePadding: "p-7",
    pageFontClass: "font-sans",
    headerBorder: "",
    headerExtra: "",
    nameClass: "text-2xl font-semibold tracking-tight text-slate-900",
    jobTitleClass:
      "mt-1 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-700",
    contactRowClass:
      "mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-500",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-slate-300",
    sectionTitleClass:
      "text-[10px] font-semibold uppercase tracking-[0.26em] text-slate-800 border-b-2 border-slate-800 pb-0.5 inline-block",
    bodyTextClass: "text-[11px] text-slate-700",
    roleTitleClass: "text-[11px] font-semibold text-slate-900",
    roleSubTitleClass: "text-[11px] text-slate-700",
    roleSubMutedClass: "text-slate-400",
    roleDateClass: "text-[10px] text-slate-500",
    skillChipClass:
      "rounded-full border border-slate-300 bg-slate-50 px-2.5 py-1 text-[10px] text-slate-800",
    sectionContainerClass: "",
    sectionStackClass: "mt-4 space-y-4 text-[11px] leading-relaxed",
    listContainerClass: "",
    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",
    sidebarBorderClass: "",
  },

  mono: {
    pageBg: "bg-white",
    pageBorder: "border border-slate-300",
    pagePadding: "p-7",
    pageFontClass: "font-sans",
    headerBorder: "border-b border-slate-400",
    headerExtra: "",
    nameClass: "text-2xl font-semibold tracking-tight text-black",
    jobTitleClass:
      "mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-black",
    contactRowClass:
      "mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-black",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-black",
    sectionTitleClass:
      "text-[10px] font-semibold uppercase tracking-[0.18em] text-black",
    bodyTextClass: "text-[11px] text-black",
    roleTitleClass: "text-[11px] font-semibold text-black",
    roleSubTitleClass: "text-[11px] text-black",
    roleSubMutedClass: "text-black",
    roleDateClass: "text-[10px] text-black",
    skillChipClass:
      "rounded-sm border border-black px-2.5 py-0.5 text-[10px] text-black",
    sectionContainerClass: "",
    sectionStackClass: "mt-4 space-y-4 text-[11px] leading-relaxed",
    listContainerClass: "",
    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",
    sidebarBorderClass: "border-black",
  },

  card: {
    pageBg: "bg-slate-50",
    pageBorder: "border border-slate-200",
    pagePadding: "p-7",
    pageFontClass: "font-sans",
    headerBorder: "border-b border-slate-200",
    headerExtra: "",
    nameClass: "text-2xl font-semibold tracking-tight text-slate-900",
    jobTitleClass:
      "mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-600",
    contactRowClass:
      "mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-500",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-slate-300",
    sectionTitleClass:
      "text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-700",
    bodyTextClass: "text-[11px] text-slate-700",
    roleTitleClass: "text-[11px] font-semibold text-slate-900",
    roleSubTitleClass: "text-[11px] text-slate-700",
    roleSubMutedClass: "text-slate-400",
    roleDateClass: "text-[10px] text-slate-500",
    skillChipClass:
      "rounded-full bg-white px-2.5 py-1 text-[10px] text-slate-800 shadow-sm border border-slate-200",
    sectionContainerClass: "",
    sectionStackClass: "mt-4 space-y-3 text-[11px] leading-relaxed",
    listContainerClass: "space-y-2.5",
    experienceItemWrapperClass:
      "rounded-lg bg-white px-3 py-2 shadow-[0_4px_12px_rgba(15,23,42,0.08)] border border-slate-100",
    educationItemWrapperClass:
      "rounded-lg bg-white px-3 py-2 shadow-[0_4px_12px_rgba(15,23,42,0.08)] border border-slate-100",
    sidebarBorderClass: "border-slate-200",
  },

  timeline: {
    pageBg: "bg-white",
    pageBorder: "border border-slate-200",
    pagePadding: "p-7",
    pageFontClass: "font-sans",
    headerBorder: "border-b border-slate-200",
    headerExtra: "",
    nameClass: "text-2xl font-semibold tracking-tight text-slate-900",
    jobTitleClass:
      "mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-indigo-700",
    contactRowClass:
      "mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-500",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-slate-300",
    sectionTitleClass:
      "text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-700",
    bodyTextClass: "text-[11px] text-slate-700",
    roleTitleClass: "text-[11px] font-semibold text-slate-900",
    roleSubTitleClass: "text-[11px] text-slate-700",
    roleSubMutedClass: "text-indigo-600",
    roleDateClass: "text-[10px] text-slate-500",
    skillChipClass:
      "rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] text-slate-800",
    sectionContainerClass: "",
    sectionStackClass: "mt-4 space-y-4 text-[11px] leading-relaxed",
    listContainerClass: "space-y-3 border-l border-slate-200 pl-3",
    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",
    sidebarBorderClass: "border-slate-200",
  },

  gradient: {
    pageBg: "bg-white",
    pageBorder: "border border-slate-200",
    pagePadding: "p-0",
    pageFontClass: "font-sans",
    headerBorder: "",
    headerExtra:
      "rounded-t-xl bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 text-white px-7 pt-6 pb-4",
    nameClass: "text-2xl font-semibold tracking-tight text-white",
    jobTitleClass:
      "mt-1 text-[11px] font-medium uppercase tracking-[0.26em] text-fuchsia-100",
    contactRowClass:
      "mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-violet-100",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-fuchsia-200",
    sectionTitleClass:
      "text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-800",
    bodyTextClass: "text-[11px] text-slate-800",
    roleTitleClass: "text-[11px] font-semibold text-slate-900",
    roleSubTitleClass: "text-[11px] text-slate-700",
    roleSubMutedClass: "text-purple-600",
    roleDateClass: "text-[10px] text-purple-700",
    skillChipClass:
      "rounded-full bg-fuchsia-50 px-2.5 py-1 text-[10px] text-fuchsia-900 border border-fuchsia-100",
    sectionContainerClass:
      "px-7 pt-3 pb-2 border-b border-slate-100 last:border-b-0",
    sectionStackClass: "mt-2 space-y-3 text-[11px] leading-relaxed",
    listContainerClass: "",
    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",
    sidebarBorderClass: "border-slate-200",
  },

  glass: {
    pageBg: "bg-sky-100",
    pageBorder: "border border-sky-200",
    pagePadding: "p-6",
    pageFontClass: "font-sans",
    headerBorder: "",
    headerExtra:
      "rounded-t-xl bg-white/70 backdrop-blur px-5 pt-4 pb-3 -m-6 mb-3 border-b border-white/70",
    nameClass: "text-2xl font-semibold tracking-tight text-slate-900",
    jobTitleClass:
      "mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-sky-800",
    contactRowClass:
      "mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-700",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-sky-300",
    sectionTitleClass:
      "text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-900",
    bodyTextClass: "text-[11px] text-slate-800",
    roleTitleClass: "text-[11px] font-semibold text-slate-900",
    roleSubTitleClass: "text-[11px] text-slate-700",
    roleSubMutedClass: "text-sky-700",
    roleDateClass: "text-[10px] text-sky-700",
    skillChipClass:
      "rounded-full bg-white/70 px-2.5 py-1 text-[10px] text-slate-900 border border-white/80 shadow-sm",
    sectionContainerClass:
      "rounded-xl bg-white/70 backdrop-blur px-3 py-2.5 border border-white/80",
    sectionStackClass: "mt-3 space-y-3 text-[11px] leading-relaxed",
    listContainerClass: "space-y-2.5",
    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",
    sidebarBorderClass: "border-sky-200",
  },

  stripe: {
    pageBg: "bg-white",
    pageBorder: "border border-slate-200",
    pagePadding: "p-7",
    pageFontClass: "font-sans",
    headerBorder: "border-b border-slate-200",
    headerExtra: "",
    nameClass: "text-2xl font-semibold tracking-tight text-slate-900",
    jobTitleClass:
      "mt-1 text-[11px] font-medium uppercase tracking-[0.22em] text-indigo-700",
    contactRowClass:
      "mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-500",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-slate-300",
    sectionTitleClass:
      "inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-indigo-900",
    bodyTextClass: "text-[11px] text-slate-700",
    roleTitleClass: "text-[11px] font-semibold text-slate-900",
    roleSubTitleClass: "text-[11px] text-slate-700",
    roleSubMutedClass: "text-indigo-700",
    roleDateClass: "text-[10px] text-indigo-700",
    skillChipClass:
      "rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[10px] text-indigo-900",
    sectionContainerClass: "space-y-1.5",
    sectionStackClass: "mt-4 space-y-4 text-[11px] leading-relaxed",
    listContainerClass: "",
    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",
    sidebarBorderClass: "border-slate-200",
  },

  hero: {
    pageBg: "bg-slate-50",
    pageBorder: "border border-slate-200",
    pagePadding: "p-7",
    pageFontClass: "font-sans",
    headerBorder: "",
    headerExtra: "",
    nameClass:
      "text-[26px] font-semibold tracking-tight text-slate-900 text-center",
    jobTitleClass:
      "mt-1 text-[11px] font-medium uppercase tracking-[0.3em] text-slate-600 text-center",
    contactRowClass:
      "mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[10px] text-slate-500",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-slate-300",
    sectionTitleClass:
      "text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-800",
    bodyTextClass: "text-[11px] text-slate-700",
    roleTitleClass: "text-[11px] font-semibold text-slate-900",
    roleSubTitleClass: "text-[11px] text-slate-700",
    roleSubMutedClass: "text-slate-400",
    roleDateClass: "text-[10px] text-slate-500",
    skillChipClass:
      "rounded-full bg-white px-2.5 py-1 text-[10px] text-slate-900 shadow-sm border border-slate-200",
    sectionContainerClass:
      "mt-2 rounded-lg bg-white px-3 py-2.5 shadow-[0_6px_18px_rgba(15,23,42,0.08)]",
    sectionStackClass: "mt-4 space-y-3 text-[11px] leading-relaxed",
    listContainerClass: "space-y-2.5",
    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",
    sidebarBorderClass: "border-slate-200",
  },

  classic: {
    pageBg: "bg-white",
    pageBorder: "border border-slate-200",
    pagePadding: "p-7",
    pageFontClass: "font-sans",
    headerBorder: "border-b border-slate-200",
    headerExtra: "",
    nameClass: "text-2xl font-semibold tracking-tight text-slate-900",
    jobTitleClass:
      "mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-600",
    contactRowClass:
      "mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-500",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-slate-300",
    sectionTitleClass:
      "text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600",
    bodyTextClass: "text-[11px] text-slate-700",
    roleTitleClass: "text-[11px] font-semibold text-slate-900",
    roleSubTitleClass: "text-[11px] text-slate-700",
    roleSubMutedClass: "text-slate-400",
    roleDateClass: "text-[10px] text-slate-400",
    skillChipClass:
      "rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] text-slate-800",
    sectionContainerClass: "",
    sectionStackClass: "mt-4 space-y-4 text-[11px] leading-relaxed",
    listContainerClass: "",
    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",
    sidebarBorderClass: "",
  },
  corporate: {
    pageBg: "bg-slate-50",
    pageBorder: "border border-slate-200",
    pagePadding: "p-7",
    pageFontClass: "font-sans",

    headerBorder: "border-b border-slate-200",
    headerExtra: "flex items-baseline justify-between",

    nameClass: "text-2xl font-semibold tracking-tight text-slate-900",
    jobTitleClass:
      "mt-1 text-[11px] font-medium uppercase tracking-[0.22em] text-sky-800",

    contactRowClass:
      "mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-500",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-slate-300",

    sectionTitleClass:
      "text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-800 border-b border-sky-100 pb-0.5",
    bodyTextClass: "text-[11px] leading-relaxed text-slate-800",

    roleTitleClass: "text-[11px] font-semibold text-slate-900",
    roleSubTitleClass: "text-[11px] text-slate-700",
    roleSubMutedClass: "text-slate-500",
    roleDateClass: "text-[10px] font-medium text-sky-800",

    skillChipClass:
      "rounded-full border border-sky-100 bg-sky-50 px-2.5 py-1 text-[10px] text-sky-900",

    sectionContainerClass: "rounded-md bg-white px-3 py-2 border border-slate-100",
    sectionStackClass: "mt-3 space-y-3 text-[11px] leading-relaxed",
    listContainerClass: "space-y-2",

    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",

    sidebarBorderClass: "border-slate-200",
  },

  creative: {
    pageBg: "bg-gradient-to-br from-slate-50 via-white to-fuchsia-50",
    pageBorder: "border border-slate-200",
    pagePadding: "p-7",
    pageFontClass: "font-sans",

    headerBorder: "",
    headerExtra:
      "rounded-xl bg-white/80 backdrop-blur border border-slate-100 px-5 pt-4 pb-3 shadow-sm",

    nameClass:
      "text-[24px] font-semibold tracking-tight text-slate-900 leading-snug",
    jobTitleClass:
      "mt-1 text-[11px] font-medium uppercase tracking-[0.24em] text-fuchsia-700",

    contactRowClass:
      "mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-600",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-fuchsia-200",

    sectionTitleClass:
      "inline-flex items-center gap-1 rounded-full bg-fuchsia-50 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.26em] text-fuchsia-900",
    bodyTextClass: "text-[11px] leading-relaxed text-slate-800",

    roleTitleClass: "text-[11px] font-semibold text-slate-900",
    roleSubTitleClass: "text-[11px] text-slate-700",
    roleSubMutedClass: "text-fuchsia-700",
    roleDateClass: "text-[10px] text-fuchsia-700",

    skillChipClass:
      "rounded-full border border-fuchsia-100 bg-white px-2.5 py-1 text-[10px] text-fuchsia-900 shadow-[0_4px_12px_rgba(236,72,153,0.15)]",

    sectionContainerClass:
      "mt-2 rounded-lg bg-white/80 border border-slate-100 px-3 py-2.5 shadow-[0_4px_14px_rgba(15,23,42,0.06)]",
    sectionStackClass: "mt-3 space-y-3 text-[11px] leading-relaxed",
    listContainerClass: "space-y-2.5",

    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",

    sidebarBorderClass: "border-fuchsia-100",
  },

  sidebar: {
    pageBg: "bg-white",
    pageBorder: "border border-slate-200",
    pagePadding: "p-0",
    pageFontClass: "font-sans",

    headerBorder: "",
    headerExtra: "px-7 pt-6 pb-3",

    nameClass: "text-2xl font-semibold tracking-tight text-slate-900",
    jobTitleClass:
      "mt-1 text-[11px] font-medium uppercase tracking-[0.24em] text-emerald-700",

    contactRowClass:
      "mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-600",
    contactSeparator:
      "before:mx-1.5 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-emerald-300",

    sectionTitleClass:
      "text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-800",
    bodyTextClass: "text-[11px] text-slate-800",

    roleTitleClass: "text-[11px] font-semibold text-slate-900",
    roleSubTitleClass: "text-[11px] text-slate-700",
    roleSubMutedClass: "text-emerald-700",
    roleDateClass: "text-[10px] text-slate-500",

    skillChipClass:
      "rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[10px] text-emerald-900",

    // idea: layout can render a sidebar column that uses this border
    sectionContainerClass: "px-7 py-2.5",
    sectionStackClass: "mt-3 space-y-3 text-[11px] leading-relaxed",
    listContainerClass: "space-y-2",

    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",

    sidebarBorderClass: "border-l-4 border-emerald-500",
  },
  elegant: {
    pageBg: "bg-zinc-50",
    pageBorder: "border border-zinc-200",
    pagePadding: "px-7 py-6",
    pageFontClass: "font-serif",

    headerBorder: "border-b border-zinc-200",
    headerExtra: "",

    nameClass:
      "text-[24px] font-semibold tracking-[0.04em] text-zinc-900 leading-snug",
    jobTitleClass:
      "mt-1 text-[11px] italic tracking-[0.14em] text-zinc-600",

    contactRowClass:
      "mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-zinc-600",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-zinc-300",

    sectionTitleClass:
      "text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-800",
    bodyTextClass: "text-[11px] leading-relaxed text-zinc-800",

    roleTitleClass: "text-[11px] font-semibold text-zinc-900",
    roleSubTitleClass: "text-[11px] text-zinc-700",
    roleSubMutedClass: "text-amber-700",
    roleDateClass: "text-[10px] text-amber-700",

    skillChipClass:
      "rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[10px] text-zinc-900",

    sectionContainerClass:
      "rounded-lg bg-white px-3 py-2.5 border border-zinc-100",
    sectionStackClass: "mt-3 space-y-3 text-[11px] leading-relaxed",
    listContainerClass: "space-y-2.5",

    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",

    sidebarBorderClass: "border-zinc-200",
  },

  duotone: {
    pageBg: "bg-white",
    pageBorder: "border border-slate-900/20",
    pagePadding: "p-7",
    pageFontClass: "font-sans",

    headerBorder: "",
    headerExtra:
      "rounded-xl bg-slate-900 text-white -m-7 mb-4 px-7 pt-5 pb-4 flex flex-col gap-1",

    nameClass:
      "text-2xl font-semibold tracking-tight text-white",
    jobTitleClass:
      "text-[11px] font-medium uppercase tracking-[0.26em] text-amber-300",

    contactRowClass:
      "mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-200",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-slate-500",

    sectionTitleClass:
      "text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-900",
    bodyTextClass: "text-[11px] text-slate-800",

    roleTitleClass: "text-[11px] font-semibold text-slate-900",
    roleSubTitleClass: "text-[11px] text-slate-700",
    roleSubMutedClass: "text-amber-700",
    roleDateClass: "text-[10px] text-amber-700",

    skillChipClass:
      "rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10px] text-amber-900",

    sectionContainerClass:
      "rounded-lg border border-slate-100 px-3 py-2.5",
    sectionStackClass: "mt-3 space-y-3 text-[11px] leading-relaxed",
    listContainerClass: "space-y-2.5",

    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",

    sidebarBorderClass: "border-slate-200",
  },

  editorial: {
    pageBg: "bg-[#fdfcf9]",
    pageBorder: "border border-neutral-300",
    pagePadding: "px-7 py-6",
    pageFontClass: "font-serif",

    headerBorder: "border-b border-neutral-300",
    headerExtra: "",

    nameClass:
      "text-[24px] font-semibold tracking-tight text-neutral-900",
    jobTitleClass:
      "mt-1 text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-700",

    contactRowClass:
      "mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-neutral-700",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-neutral-400",

    sectionTitleClass:
      "inline-block border-b border-neutral-900 pb-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-900",
    bodyTextClass: "text-[11px] leading-relaxed text-neutral-900",

    roleTitleClass:
      "text-[11px] font-semibold text-neutral-900",
    roleSubTitleClass:
      "text-[11px] text-neutral-800",
    roleSubMutedClass:
      "text-neutral-600",
    roleDateClass:
      "text-[10px] text-neutral-600",

    skillChipClass:
      "rounded-sm border border-neutral-300 bg-neutral-50 px-2.5 py-0.5 text-[10px] text-neutral-900",

    sectionContainerClass: "space-y-1.5",
    sectionStackClass: "mt-4 space-y-4 text-[11px] leading-relaxed",
    listContainerClass: "space-y-2.5",

    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",

    sidebarBorderClass: "border-neutral-300",
  },

  tech: {
    pageBg: "bg-slate-950",
    pageBorder: "border border-slate-800",
    pagePadding: "p-7",
    pageFontClass: "font-sans",

    headerBorder: "",
    headerExtra:
      "rounded-xl border border-slate-700 bg-slate-900/80 px-5 pt-4 pb-3 mb-3",

    nameClass:
      "text-[24px] font-semibold tracking-tight text-slate-50",
    jobTitleClass:
      "mt-1 text-[11px] font-medium uppercase tracking-[0.26em] text-cyan-400",

    contactRowClass:
      "mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-300",
    contactSeparator:
      "before:mx-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-slate-600",

    sectionTitleClass:
      "text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-100",
    bodyTextClass: "text-[11px] leading-relaxed text-slate-100",

    roleTitleClass:
      "text-[11px] font-semibold text-slate-50",
    roleSubTitleClass:
      "text-[11px] text-slate-300",
    roleSubMutedClass:
      "text-cyan-300",
    roleDateClass:
      "text-[10px] text-cyan-400",

    skillChipClass:
      "rounded-full border border-cyan-500/40 bg-cyan-500/10 px-2.5 py-1 text-[10px] text-cyan-200",

    sectionContainerClass:
      "rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2.5",
    sectionStackClass: "mt-3 space-y-3 text-[11px] leading-relaxed",
    listContainerClass: "space-y-2.5",

    experienceItemWrapperClass: "",
    educationItemWrapperClass: "",

    sidebarBorderClass: "border-slate-800",
  },
} satisfies Record<ResumeTheme, ResumeThemeClasses>;

/**
 * Public util
 */
export function getThemeClasses(theme: ResumeTheme): ResumeThemeClasses {
  // Fallback to "classic" if theme is somehow unknown
  return THEME_PRESETS[theme] ?? THEME_PRESETS.classic;
}
