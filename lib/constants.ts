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
  resumeUrl: "/resume.pdf",
  githubUsername: "Deepanshi-0103",
  githubUrl: "https://github.com/Deepanshi-0103",
  profileImage: "/images/profile.png",
  education: {
    school: "JSS Academy of Technical Education",
    degree: "B.Tech in Information Technology",
    period: "Oct 2023 to Present",
    sgpa: "8.48",
  },
  aboutDetail: `I'm a full stack developer who learns fast and shows up ready to build. Curiosity is my default setting. If something new lands in the stack, I dig in until I understand how it works and how to ship with it.

On the frontend I care about crisp React and Next.js experiences in TypeScript. On the backend I design APIs and data flows that stay steady under real use. I've also been hands-on with AI integrations, deploying modules end to end, and picking up DevOps habits like containers, CI pipelines, and cloud-friendly workflows so ideas don't stop at the laptop.

I stay close to current trends without chasing noise: better DX, smarter AI tooling, and systems that are actually maintainable. Proactive by nature, I ask questions early, own outcomes, and enjoy turning messy problems into clean, shippable products.`,
  aboutMeIntro: {
    heading: "About me",
    eyebrow: "hey, real talk",
    lead: "I'm Deepanshi, a full stack developer who gets energy from turning messy problems into products people can actually use.",
    /** HTML allowed: <strong>, <em> for light formatting */
    body: `I build with <strong>React</strong>, <em>Next.js</em>, and TypeScript across the stack — APIs, AI features, and DevOps when it's time to ship for real.

Hackathons keep me sharp. <strong>NASA Space Apps</strong>, <em>Brainwave at DTU</em>, <strong>SIH semifinals</strong>, and <strong>Elites — top 15 of 1050</strong>. Those <em>36-hour sleepless nights</em> taught me what it means to be a real engineer.

I'm also a <strong>tech content creator</strong> with <strong>50+ videos</strong> on different tech topics. Curious, proactive, and happiest when a deadline meets a good idea.`,
  },
  presenceCopy: {
    heading: "About me",
    title: "Life outside the terminal",
    story: `When I'm not staring at a screen, I'm usually somewhere with people, motion, or a camera in my hands. Basketball is my reset button. Court time clears my head, keeps me competitive, and reminds me how much I love showing up for a team.

Photography is the quieter side of me. It slows everything down until I start noticing light, faces, and tiny details most people walk past. And yeah, I love being on a mic too. Public speaking used to feel scary. Now it feels like the same muscle I use when I explain a system or walk someone through a build.

You'll also catch me at events and meetups a lot. Those random conversations have turned into some of my favorite collaborations. Turns out good engineering is rarely a solo sport.`,
  },
  stats: {
    years: "01+",
    skills: "15+",
    leetcode: "250+",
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
  "TypeScript",
  "Tailwind CSS",
  "GSAP",
  "AWS",
  "GitHub",
  "Node.js",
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
