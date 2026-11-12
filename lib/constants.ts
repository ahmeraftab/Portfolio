// Core site identity. Update freely — everything here flows into metadata,
// the hero, the footer, and structured data.
export const SITE = {
  name: "Ahmer Aftab",
  role: "Full Stack Developer | AI & LLM Integration",
  taglines: [
    "Full Stack Developer",
    "AI & LLM Integration",
    "RAG Pipelines. LLM Integrations. Real Products.",
  ],
  location: "Karachi, Pakistan",
  pitch:
    "I build and ship AI-powered web and mobile products: multimodal RAG assistants, LLM features that answer questions from live business data, and the full-stack platforms around them, from database design through to deployment.",
  email: "ahmeraftab02@gmail.com",
  whatsapp: "https://wa.me/923150022499",
  resumeUrl: "/resume.pdf",
  url: "https://ahmeraftab.vercel.app",
} as const;

export const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/ahmeraftab", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/ahmer-aftab-945885115", icon: "linkedin" },
] as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

type Stat = {
  label: string;
  value: number;
  suffix: string;
  isText?: string;
};

export const STATS: Stat[] = [
  { label: "Projects Shipped", value: 7, suffix: "+" },
  { label: "Technologies", value: 30, suffix: "+" },
  { label: "Years Building", value: 1, suffix: "+" },
  { label: "Remote & On-site", value: 100, suffix: "%", isText: "Available" },
];
