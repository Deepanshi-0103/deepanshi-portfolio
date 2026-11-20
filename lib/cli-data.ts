/**
 * All data powering the personal CLI and chatbot.
 * Kept separate from constants.ts so it can be imported client-side only.
 */

export type CLIOutput =
  | { type: "text"; value: string }
  | { type: "table"; rows: { label: string; value: string }[] }
  | { type: "link"; label: string; href: string }[]
  | { type: "list"; items: string[] };

export type CLICommand = {
  description: string;
  run: () => CLIOutput[];
};

export const CLI_COMMANDS: Record<string, CLICommand> = {
  help: {
    description: "List all available commands",
    run: () => [
      {
        type: "table",
        rows: Object.entries(CLI_COMMANDS).map(([cmd, { description }]) => ({
          label: cmd,
          value: description,
        })),
      },
    ],
  },
  whoami: {
    description: "About Deepanshi",
    run: () => [
      {
        type: "table",
        rows: [
          { label: "Name", value: "Deepanshi Singhal" },
          { label: "Role", value: "Full Stack Developer" },
          { label: "Location", value: "Noida, Uttar Pradesh" },
          { label: "Education", value: "B.Tech IT · JSS Academy (SGPA 8.48)" },
          { label: "Available", value: "Yes — open to opportunities" },
        ],
      },
    ],
  },
  skills: {
    description: "Tech stack and expertise",
    run: () => [
      {
        type: "list",
        items: [
          "Frontend  → React.js, Next.js, TypeScript, Tailwind CSS, GSAP",
          "Backend   → Node.js, Express, REST APIs, MongoDB",
          "Cloud     → AWS, Firebase, Docker, CI/CD, Vercel",
          "AI        → Gemini API, OpenAI, Prompt Engineering",
          "Tools     → Git, GitHub, Figma, Postman",
        ],
      },
    ],
  },
  projects: {
    description: "Featured projects",
    run: () => [
      {
        type: "table",
        rows: [
          { label: "IntervAI", value: "AI mock interview platform → intervai-rho.vercel.app" },
          { label: "RepLay", value: "Autonomous CI/CD healing agent → replay-20.vercel.app" },
          { label: "Basko", value: "Cafe / culinary bar site → bako-web.vercel.app" },
          { label: "Mojito", value: "GSAP motion-driven showcase → mojitotimeee.netlify.app" },
          { label: "YT Focus", value: "Chrome extension — distraction-free YouTube" },
        ],
      },
    ],
  },
  hackathons: {
    description: "Hackathon achievements",
    run: () => [
      {
        type: "list",
        items: [
          "🚀 NASA Space Apps Challenge — Ghaziabad",
          "🏆 Elites Hackathon — Top 15 / 1050 candidates",
          "⚡ SIH (Smart India Hackathon) — Semifinals",
          "🧠 Brainwave 2.0 — DTU",
          "🕐 36-hour sleepless sessions · shipped under pressure",
        ],
      },
    ],
  },
  experience: {
    description: "Work experience",
    run: () => [
      {
        type: "table",
        rows: [
          { label: "Role", value: "Full Stack Developer Intern" },
          { label: "Stack", value: "Next.js · TypeScript · Firebase · Gemini AI" },
          { label: "Focus", value: "AI-driven products, scalable APIs, DevOps pipelines" },
        ],
      },
    ],
  },
  education: {
    description: "Academic background",
    run: () => [
      {
        type: "table",
        rows: [
          { label: "Degree", value: "B.Tech in Information Technology" },
          { label: "College", value: "JSS Academy of Technical Education, Noida" },
          { label: "Period", value: "Oct 2023 – Present" },
          { label: "SGPA", value: "8.48" },
        ],
      },
    ],
  },
  contact: {
    description: "Get in touch",
    run: () => [
      {
        type: "table",
        rows: [
          { label: "Email", value: "singhaldee01@gmail.com" },
          { label: "Phone", value: "+91 6397225001" },
          { label: "Location", value: "Noida, Uttar Pradesh" },
        ],
      },
    ],
  },
  socials: {
    description: "Social profiles",
    run: () => [
      [
        { type: "link", label: "GitHub", href: "https://github.com/Deepanshi-0103" },
        { type: "link", label: "LinkedIn", href: "https://linkedin.com/in/deesinghal" },
        { type: "link", label: "LeetCode", href: "https://leetcode.com/u/deepanshii01/" },
      ] as { type: "link"; label: string; href: string }[],
    ],
  },
  content: {
    description: "Tech content creation",
    run: () => [
      {
        type: "list",
        items: [
          "📹 50+ tech videos published",
          "Topics: Web Dev, React, TypeScript, DevOps, AI tools",
          "Format: tutorials, deep-dives, project walkthroughs",
        ],
      },
    ],
  },
  clear: {
    description: "Clear the terminal",
    run: () => [],
  },
};

/* ------------------------------------------------------------------ */
/* Chatbot Q&A                                                          */
/* ------------------------------------------------------------------ */

export type ChatAnswer = {
  text: string;
  links?: { label: string; href: string }[];
};

export const CHAT_PRESETS: { question: string; answer: ChatAnswer }[] = [
  {
    question: "Who are you?",
    answer: {
      text: "I'm Deepanshi Singhal — a Full Stack Developer from Noida who builds AI-driven products and high-performance web apps. B.Tech IT student at JSS Academy with an 8.48 SGPA.",
    },
  },
  {
    question: "What's your tech stack?",
    answer: {
      text: "Frontend: React, Next.js, TypeScript, Tailwind, GSAP\nBackend: Node.js, Express, MongoDB, REST APIs\nCloud: AWS, Firebase, Docker, CI/CD\nAI: Gemini API, OpenAI, Prompt Engineering",
    },
  },
  {
    question: "Tell me about IntervAI",
    answer: {
      text: "IntervAI is my flagship project — an AI-powered mock interview platform. It uses Gemini for real-time feedback, 10-domain quizzes, ATS resume analysis, and streak tracking.",
      links: [{ label: "Live App →", href: "https://intervai-rho.vercel.app/" }],
    },
  },
  {
    question: "What hackathons have you done?",
    answer: {
      text: "I've competed in NASA Space Apps, SIH (semifinals), Brainwave at DTU, and Elites where I ranked top 15 out of 1050 candidates. 36-hour builds taught me how to ship under pressure.",
    },
  },
  {
    question: "Are you available to hire?",
    answer: {
      text: "Yes! I'm actively looking for opportunities in Full Stack, AI product, or DevOps roles. Drop me a mail or connect on LinkedIn.",
      links: [
        { label: "Email me →", href: "mailto:singhaldee01@gmail.com" },
        { label: "LinkedIn →", href: "https://linkedin.com/in/deesinghal" },
      ],
    },
  },
  {
    question: "What do you do outside coding?",
    answer: {
      text: "Basketball, photography, public speaking, and attending builder events. Also a tech content creator with 50+ videos on React, DevOps, and AI topics.",
    },
  },
  {
    question: "Show me your GitHub",
    answer: {
      text: "Here's my GitHub — all my projects live there.",
      links: [{ label: "github.com/Deepanshi-0103 →", href: "https://github.com/Deepanshi-0103" }],
    },
  },
];

export const CHAT_FALLBACK =
  "I can answer questions about Deepanshi's skills, projects, experience, or how to get in touch. Try one of the quick questions above!";
