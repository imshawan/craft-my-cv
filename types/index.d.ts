declare global {
  interface Window {
    __RESUME_DATA__?: ResumeData;
  }

  type ExperienceItem = {
    jobTitle: string;
    company: string;
    location: string;
    startDate: string;
    endDate: string;
    current: boolean;
    description: string;
  };

  type EducationItem = {
    degree: string;
    institution: string;
    location: string;
    startDate: string;
    endDate: string;
    description: string;
  };

  type PersonalInfo = {
    fullName: string;
    jobTitle: string;
    email: string;
    phone: string;
    location: string;
    website: string;
  };

  /**
   * 11+ Themes:
   * - classic        – default, neutral
   * - minimal        – airy, lots of whitespace
   * - bold           – strong accent & left bar
   * - compact        – denser to fit more content
   * - serif          – academic / bookish
   * - soft           – pastel, rounded, friendly
   * - midnight       – dark header, strong bar
   * - bordered       – boxed sections
   * - underline      – thick underlines under headings
   * - mono           – grayscale, ATS-heavy
   * - card           – card-like blocks for each section
   */
  type ResumeTheme =
    | "classic"
    | "minimal"
    | "bold"
    | "compact"
    | "serif"
    | "soft"
    | "midnight"
    | "bordered"
    | "underline"
    | "mono"
    | "card"
    | "timeline"
    | "gradient"
    | "glass"
    | "stripe"
    | "hero"
    | "corporate"
    | "creative"
    | "sidebar"
    | "elegant"
    | "duotone"
    | "editorial"
    | "tech";

  type ResumeLayout = "standard" | "sidebar";

  type ResumeThemeClasses = {
    pageBg: string;
    pageBorder: string;
    pagePadding: string;
    pageFontClass: string;

    headerBorder: string;
    headerExtra: string;

    nameClass: string;
    jobTitleClass: string;

    contactRowClass: string;
    contactSeparator: string;

    sectionTitleClass: string;
    bodyTextClass: string;

    roleTitleClass: string;
    roleSubTitleClass: string;
    roleSubMutedClass: string;
    roleDateClass: string;

    skillChipClass: string;

    sectionContainerClass: string;
    sectionStackClass: string;
    listContainerClass: string;

    experienceItemWrapperClass: string;
    educationItemWrapperClass: string;

    sidebarBorderClass: string;
  };

  type ResumeData = {
    personal: PersonalInfo;
    summary: string;
    experience: ExperienceItem[];
    education: EducationItem[];
    skills: string[];
    theme: ResumeTheme;
    layout: ResumeLayout;
  };

  type PreviewProps = {
    personal: PersonalInfo;
    summary: string;
    experience: ExperienceItem[];
    education: EducationItem[];
    skills: string[];
    theme: ResumeTheme;
    layout: ResumeLayout;
  };
}

export {};
