export type ExperienceItem = {
  id: string;
  year: string;
  company: string;
  role: string;
  period: string;
  description: string;
  type: "freelance" | "internship" | "work" | "hackathon";
  location?: string;
  icon: "palette" | "code" | "briefcase" | "sparkles";
};

/** Chronological story — oldest → newest */
export const experience: ExperienceItem[] = [
  {
    id: "wonderking",
    year: "2024",
    company: "Wonderking",
    role: "Freelance Graphic Designer",
    period: "4 months",
    location: "Remote",
    description:
      "Designed custom posters and brand logos for Wonderking — translating briefs into polished visual identities that stayed consistent across print and digital touchpoints.",
    type: "freelance",
    icon: "palette",
  },
  {
    id: "byteedu",
    year: "2024",
    company: "ByteEdu Company",
    role: "Frontend Developer Intern",
    period: "Dec 2024 – Mar 2025",
    location: "Remote",
    description:
      "Built and maintained the product site with React, Tailwind, and REST APIs. Shipped 5+ reusable components, improved mobile responsiveness, and cut load time through lazy loading and refactoring.",
    type: "internship",
    icon: "code",
  },
  {
    id: "grae-ai",
    year: "2026",
    company: "Grae-ai",
    role: "AI Systems & Full Stack Developer Intern",
    period: "Apr 2026 – Present",
    location: "Remote",
    description:
      "Developing scalable healthcare modules with Next.js, Node.js, MongoDB, and REST APIs. Delivered 4+ core modules across API services, dashboards, and secure patient-data workflows.",
    type: "internship",
    icon: "briefcase",
  },
];
