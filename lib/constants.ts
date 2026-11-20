export const SITE = {
  name: "Deepanshi Singhal",
  shortName: "Deepanshi",
  initials: "DS",
  role: "Full Stack Developer",
  headline: ["AI AND WEB", "SOFTWARE", "DEVELOPER"] as const,
  tagline:
    "Architecting modern, scalable web platforms with premium logic.",
  subline:
    "Crafting ultra-fast React applications powered by Next.js & TypeScript.",
  introTitle: "Turning ideas into",
  introAccent: "reality",
  introSub:
    "Developer by day, problem solver by nature. Let's build something amazing together.",
  bio: "I craft high-performance web apps and AI-driven products with elegant layouts — built to deliver enterprise-level results.",
  leetcodeUrl: "https://leetcode.com/u/deepanshii01/",
  email: "singhaldee01@gmail.com",
  phone: "+91 6397225001",
  location: "Noida, Uttar Pradesh",
  availability: "Available for opportunities",
  resumeUrl: "/api/resume",
  githubUsername: "Deepanshi-0103",
  githubUrl: "https://github.com/Deepanshi-0103",
  profileImage: "/images/profile.png",
  education: {
    school: "JSS Academy of Technical Education",
    degree: "B.Tech in Information Technology",
    period: "Oct 2023 to Present",
    sgpa: "8.48",
  },
  aboutDetail: `I build things for the web — from clean, interactive interfaces to the systems running behind them.

On the frontend, I work with React, Next.js, TypeScript, Tailwind CSS and GSAP to build clean, responsive and interactive experiences. On the backend, I work with Node.js, Express, Fastify, Spring Boot, PostgreSQL and Redis, building APIs, managing data and developing scalable backend systems.

I've worked on full-stack applications, AI integrations, APIs, database architecture, cloud deployments and automated CI/CD workflows. Working in startups has taught me to take ownership, communicate with clients, turn requirements into solutions and build products from the ground up.

Good code. Clean interfaces. Systems that work. That's my kind of building.`,
  aboutMeIntro: {
    heading: "About me",
    eyebrow: "how i build",
    lead: "I build things for the web — from clean, interactive interfaces to the systems running behind them.",
    /** HTML allowed: <strong>, <em>, <span class="..."> for light formatting */
    body: `On the frontend, I work with <strong>React</strong>, <em>Next.js</em>, TypeScript, <strong>Tailwind CSS</strong> and <em>GSAP</em> to build clean, responsive and interactive experiences.

On the backend, I work with <strong>Node.js</strong>, Express, <em>Fastify</em>, Spring Boot, <strong>PostgreSQL</strong> and Redis, building APIs, managing data and developing scalable backend systems.

I've worked on full-stack applications, <strong>AI integrations</strong>, APIs, database architecture, cloud deployments and automated <em>CI/CD</em> workflows.

I enjoy the entire process: figuring out how something should work, writing the code, solving the tricky bits and finally seeing it come together. Working in startups has taught me to take ownership, communicate with clients, turn requirements into solutions and build products from the ground up.

<em>Good code. Clean interfaces. Systems that work.</em> That's my kind of building.`,
  },
  presenceCopy: {
    heading: "About me",
    title: "Life outside the terminal",
    story: `Outside of coding, I'm usually playing basketball, exploring new places or spending time with my camera. Basketball keeps me active and competitive, while photography gives me a creative break and helps me notice the little details around me.

I'm also interested in public speaking and meeting new people. I enjoy sharing ideas, having meaningful conversations and getting comfortable stepping outside my comfort zone.

You'll often find me at tech events, hackathons and meetups, connecting with people, exchanging ideas and learning about what others are building. I believe some of the best opportunities and collaborations start with a simple conversation.`,
  },
  stats: {
    years: "01+",
    skills: "15+",
    leetcode: "300+",
  },
} as const;

/**
 * INFO panel — 4 overlapping frames.
 * info-1 GitHub swag · info-2 portrait selfie · info-3 hackathon badges · info-4 campus
 */
export const ABOUT_COLLAGE = [
  {
    src: "/images/info-1.png",
    fallback: "/images/profile.png",
    alt: "GitHub Octocat swag unboxing",
    objectPosition: "object-center",
    className:
      "absolute top-[2%] left-[0%] z-[1] h-[48%] w-[58%] -rotate-2",
  },
  {
    src: "/images/info-2.png",
    fallback: "/images/profile.png",
    alt: "Deepanshi mirror selfie",
    objectPosition: "object-[center_18%]",
    className:
      "absolute top-[5%] right-[1%] z-[2] h-[54%] w-[44%] rotate-3",
  },
  {
    src: "/images/info-3.png",
    fallback: "/images/profile.png",
    alt: "Hackathon participant badges with teammates",
    objectPosition: "object-center",
    className:
      "absolute bottom-[3%] left-[5%] z-[3] h-[46%] w-[50%] rotate-1",
  },
  {
    src: "/images/info-4.png",
    fallback: "/images/profile.png",
    alt: "Deepanshi on campus",
    // Crop sky / tree waste above the face
    objectPosition: "object-[center_28%]",
    className:
      "absolute right-[3%] bottom-[0%] z-[4] h-[52%] w-[46%] -rotate-1 shadow-2xl",
  },
] as const;

/**
 * Life outside the terminal — 4 overlapping frames in a Mac window.
 * Default stack: speaking (canon/mic) above AI summit.
 * z is restored after hover; hover lifts any frame to the front via GSAP.
 */
export const LIFE_COLLAGE = [
  {
    src: "/images/life-1.png",
    fallback: "/images/profile.png",
    alt: "Deepanshi in basketball jersey number 11",
    label: "On the court",
    z: 1,
    objectPosition: "object-[center_20%]",
    className:
      "absolute top-[6%] left-[5%] h-[64%] w-[46%] -rotate-2",
  },
  {
    src: "/images/life-2.png",
    fallback: "/images/profile.png",
    alt: "Deepanshi photographing with a Nikon DSLR",
    label: "Behind the lens",
    z: 2,
    objectPosition: "object-[center_24%]",
    className:
      "absolute top-[7%] right-[5%] h-[66%] w-[47%] rotate-2 shadow-2xl",
  },
  {
    src: "/images/life-3.png",
    fallback: "/images/profile.png",
    alt: "Deepanshi speaking on stage with a microphone",
    label: "On the mic",
    // Default front — stronger photo, sits over summit
    z: 5,
    objectPosition: "object-[center_10%]",
    className:
      "absolute bottom-[5%] left-[8%] h-[56%] w-[48%] rotate-1 shadow-2xl",
  },
  {
    src: "/images/life-4.png",
    fallback: "/images/profile.png",
    alt: "Deepanshi at AI Impact Summit Bharat 2024",
    label: "In the room",
    // Behind speaking; crop ceiling waste space above face
    z: 3,
    objectPosition: "object-[center_62%]",
    className:
      "absolute right-[6%] bottom-[4%] h-[54%] w-[46%] -rotate-1",
  },
] as const;

/**
 * About me horizontal scroll strip.
 * Middle frame = SPACE APPS (screenshot 3).
 */
export const ABOUT_SCROLL_IMAGES = [
  {
    src: "/images/about-scroll-1.png",
    alt: "Deepanshi at campus events with participant badges",
    caption: "Events & badges",
  },
  {
    src: "/images/about-scroll-2.png",
    alt: "Deepanshi at Space Apps Challenge Ghaziabad",
    caption: "Space Apps",
  },
  {
    src: "/images/about-scroll-3.png",
    alt: "Deepanshi at Brainwave 2.0 hackathon DTU",
    caption: "Brainwave 2.0",
  },
] as const;

/**
 * Community & Presence — text left, 3 images right (center on top).
 * Drop presence-1 (left), presence-2 (center/main), presence-3 (right).
 */
export const PRESENCE_COLLAGE = [
  {
    src: "/images/about-scroll-1.png",
    fallback: "/images/profile.png",
    alt: "Speaking moment",
    className:
      "absolute top-[8%] left-[0%] z-[1] h-[78%] w-[38%]",
  },
  {
    src: "/images/about-scroll-2.png",
    fallback: "/images/profile.png",
    alt: "On stage and in community",
    className:
      "absolute top-[0%] left-[22%] z-[3] h-[92%] w-[56%] shadow-2xl",
  },
  {
    src: "/images/about-scroll-3.png",
    fallback: "/images/profile.png",
    alt: "Audience and energy",
    className:
      "absolute top-[12%] right-[0%] z-[2] h-[72%] w-[40%]",
  },
] as const;

export const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/Deepanshi-0103",
    icon: "github" as const,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/deesinghal",
    icon: "linkedin" as const,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/goofytechh/",
    icon: "instagram" as const,
  },
] as const;

/** Tags shown in the About bento “Core Expertise” card */
export const BENTO_EXPERTISE = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Tailwind",
  "GSAP",
  "AWS",
  "Fastify",
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "#hero", icon: "home" as const },
  { label: "About", href: "#about", icon: "user" as const },
  { label: "Skills", href: "#skills", icon: "code" as const },
  { label: "Work", href: "#projects", icon: "briefcase" as const },
  { label: "Contact", href: "#contact", icon: "mail" as const },
] as const;

export const SPECIALIZATIONS = [
  { label: "Web Apps", color: "#3B82F6" },
  { label: "AI Integrations", color: "#E8913A" },
  { label: "Backends", color: "#22C55E" },
  { label: "Systems", color: "#A855F7" },
] as const;

export const SECTION_IDS = {
  hero: "hero",
  intro: "intro",
  about: "about",
  skills: "skills",
  projects: "projects",
  experience: "experience",
  contact: "contact",
} as const;
