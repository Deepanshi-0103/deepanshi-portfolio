export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Cloud"
  | "AI"
  | "Tools";

export type Skill = {
  name: string;
  level: number;
  category: SkillCategory;
};

export type TechIcon = {
  name: string;
  /** simpleicons.org slug */
  slug: string;
  color: string;
  /** Optional local/CDN override when simpleicons CDN fails */
  src?: string;
};

/** Rotating verb after "Technologies i …" — swaps every 1s */
export const TECH_KEYWORDS = [
  "scale",
  "deploy",
  "orchestrate",
  "craft",
  "ship",
  "build",
  "design",
  "optimize",
  "automate",
  "integrate",
] as const;

/** Top conveyor — core web stack from resume */
export const techRowPrimary: TechIcon[] = [
  { name: "React", slug: "react", color: "61DAFB" },
  { name: "Next.js", slug: "nextdotjs", color: "FFFFFF" },
  { name: "TypeScript", slug: "typescript", color: "3178C6" },
  { name: "JavaScript", slug: "javascript", color: "F7DF1E" },
  { name: "Tailwind", slug: "tailwindcss", color: "06B6D4" },
  { name: "GSAP", slug: "greensock", color: "88CE02" },
  { name: "Framer", slug: "framer", color: "0055FF" },
  { name: "shadcn", slug: "shadcnui", color: "FFFFFF" },
  { name: "HTML5", slug: "html5", color: "E34F26" },
  { name: "CSS3", slug: "css", color: "663399" },
  { name: "Bootstrap", slug: "bootstrap", color: "7952B3" },
  { name: "Node.js", slug: "nodedotjs", color: "339933" },
  { name: "Express", slug: "express", color: "FFFFFF" },
  { name: "Fastify", slug: "fastify", color: "FFFFFF" },
];

/** Bottom conveyor — backend, cloud, AI, tools from resume */
export const techRowSecondary: TechIcon[] = [
  { name: "Spring Boot", slug: "springboot", color: "6DB33F" },
  { name: "PostgreSQL", slug: "postgresql", color: "4169E1" },
  { name: "MongoDB", slug: "mongodb", color: "47A248" },
  { name: "Redis", slug: "redis", color: "FF4438" },
  { name: "Supabase", slug: "supabase", color: "3FCF8E" },
  { name: "Firebase", slug: "firebase", color: "FFCA28" },
  { name: "AWS", slug: "amazonwebservices", color: "FF9900", src: "/icons/aws.svg" },
  { name: "Docker", slug: "docker", color: "2496ED" },
  { name: "GitHub", slug: "github", color: "FFFFFF" },
  { name: "Vercel", slug: "vercel", color: "FFFFFF" },
  { name: "Java", slug: "openjdk", color: "FFFFFF" },
  { name: "Python", slug: "python", color: "3776AB" },
  { name: "Gemini", slug: "googlegemini", color: "8E75B2" },
  { name: "Figma", slug: "figma", color: "F24E1E" },
];

export const skills: Skill[] = [
  { name: "React.js / Next.js", level: 92, category: "Frontend" },
  { name: "TypeScript", level: 88, category: "Frontend" },
  { name: "Tailwind / shadcn", level: 90, category: "Frontend" },
  { name: "GSAP / Framer Motion", level: 86, category: "Frontend" },
  { name: "Node.js / Fastify", level: 86, category: "Backend" },
  { name: "Spring Boot / Java", level: 80, category: "Backend" },
  { name: "PostgreSQL / Redis", level: 84, category: "Backend" },
  { name: "AWS", level: 80, category: "Cloud" },
  { name: "Docker / CI/CD", level: 78, category: "Cloud" },
  { name: "Firebase / Supabase", level: 84, category: "Cloud" },
  { name: "Gemini / LLM APIs", level: 80, category: "AI" },
  { name: "Prompt Engineering", level: 78, category: "AI" },
  { name: "Git / GitHub", level: 90, category: "Tools" },
  { name: "Figma", level: 75, category: "Tools" },
];

export const skillCategories: SkillCategory[] = [
  "Frontend",
  "Backend",
  "Cloud",
  "AI",
  "Tools",
];
