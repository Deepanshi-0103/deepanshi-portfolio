export type ProjectCategory = "AI & ML" | "Full-Stack" | "Web Apps";

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  tags: string[];
  category: ProjectCategory;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  placeholder?: boolean;
};

export const PROJECT_FILTERS = [
  "All",
  "AI & ML",
  "Full-Stack",
  "Web Apps",
] as const;

export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

/** Live stats derived from the projects list — updates as you add cards. */
export function getProjectStats(list: Project[] = projects) {
  const real = list.filter((p) => !p.placeholder);
  const tags = new Set(real.flatMap((p) => p.tags.filter((t) => t !== "TBD")));
  const categories = new Set(real.map((p) => p.category));

  return {
    projects: String(real.length).padStart(2, "0"),
    technologies: `${Math.max(tags.size, 1)}+`,
    industries: String(Math.max(categories.size, 1)),
  };
}

export const projects: Project[] = [
  {
    id: "intervai",
    title: "IntervAI",
    subtitle: "AI-Powered Mock Interview Platform",
    description:
      "Gemini-powered interviews with real-time feedback, 10-domain quizzes, ATS resume analysis, and Firestore streak tracking…",
    image: "/images/intervai.png?v=3",
    tags: ["Next.js", "TypeScript", "Firebase", "Gemini API", "Tailwind CSS"],
    category: "AI & ML",
    liveUrl: "https://intervai-rho.vercel.app/",
    githubUrl: "https://github.com/Deepanshi-0103/IntervAi",
    featured: true,
  },
  {
    id: "replay",
    title: "RepLay",
    subtitle: "AI-Powered DevOps Agent",
    description:
      "Self-healing CI/CD pipelines that detect, fix, and validate code failures automatically — Dockerized full-stack with GitHub Actions and deploy automation…",
    image: "/images/replay.png",
    tags: ["Next.js", "TypeScript", "Docker", "MongoDB", "Firebase"],
    category: "Full-Stack",
    liveUrl: "https://replay-20.vercel.app/",
    githubUrl: "https://github.com/Deepanshi-0103/replay2.0",
  },
  {
    id: "mojito",
    title: "Mojito",
    subtitle: "Motion-Driven Product Showcase",
    description:
      "GSAP scroll storytelling with text reveals and 60fps motion — responsive Tailwind layouts across all breakpoints…",
    image: "/images/mojito.png",
    tags: ["React", "GSAP", "Tailwind CSS", "HTML5"],
    category: "Web Apps",
    liveUrl: "https://mojitotimeee.netlify.app/",
    githubUrl: "https://github.com/Deepanshi-0103/MOJITO",
  },
  {
    id: "youtube-focus",
    title: "YouTube Focus",
    subtitle: "Distraction-Free Browser Extension",
    description:
      "Chrome extension that strips YouTube suggestions from the DOM so only the content you want stays visible — one-click Focus Mode on/off…",
    image: "/images/youtube-focus.png",
    tags: ["JavaScript", "Chrome Extension", "DOM", "HTML5"],
    category: "Web Apps",
    githubUrl: "https://github.com/Deepanshi-0103/Youtube-extension",
  },
  {
    id: "basko",
    title: "Basko",
    subtitle: "All-Day Culinary Bar Website",
    description:
      "Scroll-driven cafe site for Basko Noida — menu chapters, gallery frames, reservation CTAs, and motion-heavy storytelling across the full culinary experience…",
    image: "/images/basko.png",
    tags: ["Next.js", "React", "TypeScript", "GSAP", "Tailwind CSS", "Framer Motion"],
    category: "Web Apps",
    liveUrl: "https://bako-web.vercel.app/",
    githubUrl: "https://github.com/Deepanshi-0103/Bako-website",
  },
];
