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
  { name: "Node.js", slug: "nodedotjs", color: "339933" },
  { name: "Tailwind", slug: "tailwindcss", color: "06B6D4" },
  { name: "HTML5", slug: "html5", color: "E34F26" },
  { name: "CSS3", slug: "css", color: "663399" },
  { name: "AWS", slug: "amazonwebservices", color: "FF9900", src: "/icons/aws.svg" },
  { name: "Express", slug: "express", color: "FFFFFF" },
  { name: "Bootstrap", slug: "bootstrap", color: "7952B3" },
  { name: "GSAP", slug: "greensock", color: "88CE02" },
];

/** Bottom conveyor — backend, cloud, AI, tools from resume */
export const techRowSecondary: TechIcon[] = [
  { name: "MongoDB", slug: "mongodb", color: "47A248" },
  { name: "Firebase", slug: "firebase", color: "FFCA28" },
  { name: "Docker", slug: "docker", color: "2496ED" },
  { name: "GitHub", slug: "github", color: "FFFFFF" },
  { name: "Git", slug: "git", color: "F05032" },
  { name: "Vercel", slug: "vercel", color: "FFFFFF" },
  { name: "Netlify", slug: "netlify", color: "00C7B7" },
  { name: "Python", slug: "python", color: "3776AB" },
  { name: "Java", slug: "openjdk", color: "FFFFFF" },
  { name: "C++", slug: "cplusplus", color: "00599C" },
  { name: "Supabase", slug: "supabase", color: "3FCF8E" },
  { name: "Figma", slug: "figma", color: "F24E1E" },
  { name: "Gemini", slug: "googlegemini", color: "8E75B2" },
  { name: "Postman", slug: "postman", color: "FF6C37" },
];

export const skills: Skill[] = [
  { name: "React.js / Next.js", level: 92, category: "Frontend" },
  { name: "TypeScript", level: 88, category: "Frontend" },
  { name: "Tailwind CSS", level: 90, category: "Frontend" },
  { name: "GSAP / Motion", level: 85, category: "Frontend" },
  { name: "Node.js / Express", level: 86, category: "Backend" },
  { name: "REST APIs", level: 88, category: "Backend" },
  { name: "MongoDB", level: 82, category: "Backend" },
  { name: "AWS", level: 78, category: "Cloud" },
  { name: "Firebase", level: 84, category: "Cloud" },
  { name: "Docker / CI/CD", level: 78, category: "Cloud" },
  { name: "Vercel / Netlify", level: 85, category: "Cloud" },
  { name: "Gemini / OpenAI", level: 80, category: "AI" },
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
