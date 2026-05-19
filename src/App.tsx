import type { ComponentType } from "react";

import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Projects from "./components/Projects";
import type { SkillItem } from "./components/SkillBlock";

import portrait from "@/assets/portrait.jpg";
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const heroContent = {
  availability: "Available for new work — 2026",
  titleLead: "Hi, I'm",
  titleHighlight: "Jun Peng",
  titleTail: " — a full stack developer building considered, human software.",
  subtitle:
    "I design and engineer end-to-end web products — from pixel-perfect interfaces to resilient APIs and data systems. Currently based in Singapore, working with teams who care about details.",
  primaryCta: { label: "See selected work", href: "#projects" },
  secondaryCta: { label: "Get in touch", href: "#contact" },
  portrait: {
    src: portrait,
    alt: "Portrait of Jun Peng",
    caption: "— Portrait, 2026",
    indexLabel: "JP / 01",
  },
};

const frontend: SkillItem[] = [
  { name: "React", icon: ReactIcon },
  { name: "TypeScript", icon: TypeScriptIcon },
  { name: "Next.js", icon: NextJsIcon },
  { name: "Tailwind CSS", icon: TailwindIcon },
  { name: "Framer Motion", icon: FramerMotionIcon },
  { name: "Vite", icon: ViteIcon },
];
const backend: SkillItem[] = [
  { name: "Node.js", icon: NodeIcon },
  { name: "Python", icon: PythonIcon },
  { name: "PostgreSQL", icon: PostgresIcon },
  { name: "Redis", icon: RedisIcon },
  { name: "Docker", icon: DockerIcon },
  { name: "AWS", icon: AwsIcon },
];

const experiences = [
  {
    company: "Acme Studio",
    role: "Senior Full Stack Engineer",
    period: "2023 — Present",
    image: work1,
    description:
      "Leading the redesign of the company's core product, shipping a new design system and migrating the codebase to a modern React stack. Built a server-rendered platform that cut time-to-interactive in half while maintaining a 99.9% uptime across 12 services.",
  },
  {
    company: "Northwind Labs",
    role: "Full Stack Developer",
    period: "2021 — 2023",
    image: work2,
    description:
      "Collaborated with a four-person team to launch a B2B analytics dashboard from prototype to production. Owned the data pipeline, authored the GraphQL API, and worked closely with design to refine every interaction.",
  },
  {
    company: "Freelance",
    role: "Independent Developer",
    period: "2019 — 2021",
    image: work3,
    description:
      "Partnered with founders and small teams to ship MVPs across fintech, e-commerce, and SaaS. Built the full stack end to end — auth, payments, dashboards, and marketing sites — with a focus on shipping fast without cutting craft.",
  },
];

const projects = [
  { title: "Lumen Analytics", url: "lumen.example.com", image: project2 },
  { title: "Tidepool Mobile", url: "tidepool.example.com", image: project3 },
  { title: "Quiet Notes", url: "quietnotes.example.com", image: project1 },
];

const contactLinks = [
  { label: "GitHub", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Read.cv", href: "#" },
];

/* ------------------------------------------------------------------ */
/*  Inline tech icons                                                  */
/* ------------------------------------------------------------------ */

function ReactIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="2" />
      <path d="M12 6c3.31 0 6 2.69 6 6s-2.69 6-6 6" />
      <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6" />
      <ellipse cx="12" cy="12" rx="6" ry="2.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="6" ry="2.5" transform="rotate(120 12 12)" />
    </svg>
  );
}

function TypeScriptIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M12 12h5" />
      <path d="M14.5 10v4" />
      <path d="M9 10.5a1.5 1.5 0 0 0-1.5 1.5v.5a1.5 1.5 0 0 0 3 0" />
    </svg>
  );
}

function NextJsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M8 16V8l8 8V8" />
    </svg>
  );
}

function TailwindIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 10c1.5-3 4.5-3 6 0s4.5 3 6 0" />
      <path d="M5 14c1.5-3 4.5-3 6 0s4.5 3 6 0" />
    </svg>
  );
}

function FramerMotionIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L4 7l8 5 8-5-8-5z" />
      <path d="M4 17l8 5 8-5" />
      <path d="M4 12l8 5 8-5" />
    </svg>
  );
}

function ViteIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L3 19h18L12 2z" />
      <path d="M12 8l-2 6h4l-2-6z" />
    </svg>
  );
}

function NodeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L4 7v10l8 5 8-5V7l-8-5z" />
      <path d="M12 22V12" />
      <path d="M12 12L4 7" />
      <path d="M12 12l8-5" />
    </svg>
  );
}

function PythonIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 4h4a3 3 0 0 1 3 3v3H9a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z" />
      <path d="M15 20h-4a3 3 0 0 1-3-3v-3h9a3 3 0 0 1 3 3v0a3 3 0 0 1-3 3z" />
      <path d="M9 10h6" />
      <path d="M12 10v4" />
    </svg>
  );
}

function PostgresIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="6" ry="3" />
      <path d="M6 5v14c0 1.66 2.69 3 6 3s6-1.34 6-3V5" />
      <path d="M6 12c0 1.66 2.69 3 6 3s6-1.34 6-3" />
    </svg>
  );
}

function RedisIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h16v12H4z" />
      <path d="M4 6l8-3 8 3" />
      <path d="M12 3v15" />
      <path d="M8 14l4 2 4-2" />
    </svg>
  );
}

function DockerIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="10" width="4" height="4" rx="1" />
      <rect x="7" y="10" width="4" height="4" rx="1" />
      <rect x="12" y="10" width="4" height="4" rx="1" />
      <rect x="7" y="15" width="4" height="4" rx="1" />
      <rect x="12" y="15" width="4" height="4" rx="1" />
      <rect x="12" y="5" width="4" height="4" rx="1" />
      <path d="M19 14h2a3 3 0 0 0-3-3" />
    </svg>
  );
}

function AwsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 15c1.5 2 4 3 6 3s4.5-1 6-3" />
      <path d="M18 9c-1.5-2-4-3-6-3s-4.5 1-6 3" />
      <path d="M6 15V9" />
      <path d="M18 9v6" />
      <path d="M12 6v12" />
    </svg>
  );
}

export default function App() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav brand="jp." links={navLinks} cta={{ label: "Say hello", href: "#contact" }} />
      <Hero
        availability={heroContent.availability}
        titleLead={heroContent.titleLead}
        titleHighlight={heroContent.titleHighlight}
        titleTail={heroContent.titleTail}
        subtitle={heroContent.subtitle}
        primaryCta={heroContent.primaryCta}
        secondaryCta={heroContent.secondaryCta}
        portrait={heroContent.portrait}
      />
      <About
        eyebrow="02 — Toolkit"
        title="The craft, end to end."
        description="I work fluently across the stack — the same hands designing components also write the schemas behind them."
        frontend={frontend}
        backend={backend}
      />
      <Experience
        eyebrow="03 — Where I've been"
        title="Work experience."
        experiences={experiences}
      />
      <Projects
        eyebrow="04 — Selected work"
        title="Projects."
        projects={projects}
      />
      <Contact
        eyebrow="05 — Contact"
        title="Let's build something considered together."
        email="hello@junpeng.dev"
        links={contactLinks}
        location="Singapore"
        locationSubtitle="Working globally"
        footerLeft="© 2026 Tan Jun Peng"
        footerRight="Designed & built with care."
      />
    </main>
  );
}
