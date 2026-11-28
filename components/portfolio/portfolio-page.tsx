"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, ReactNode, useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Database,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Play,
  Quote,
  Rocket,
  Trophy,
  UserRound,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { motion } from "framer-motion";
import {
  achievements,
  capabilities,
  portfolioConfig,
  projects,
  skillCategories,
  vlogQuotes,
  vlogVideos,
} from "@/data/portfolio";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { MagneticButton } from "@/components/ui/magnetic-button";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Vlogs", href: "#vlogs" },
  { label: "Build", href: "#build" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

const skillIcons: Record<string, ReactNode> = {
  "Programming Languages": <Code2 className="h-5 w-5 text-cyan-300" />,
  "AI & LLM Engineering": <BrainCircuit className="h-5 w-5 text-blue-300" />,
  "Backend Development": <BriefcaseBusiness className="h-5 w-5 text-sky-300" />,
  "Frontend Development": <Rocket className="h-5 w-5 text-violet-300" />,
  "Databases & Vector Stores": <Database className="h-5 w-5 text-cyan-300" />,
  "Cloud & DevOps": <Cloud className="h-5 w-5 text-blue-300" />,
};

function SectionTitle({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55 }}
      className="mb-10"
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300/80">
        {kicker}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-slate-100 md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 md:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}

function TopNav() {
  return (
    <header className="sticky top-4 z-40 mx-auto w-[min(1160px,92vw)] rounded-2xl border border-white/10 bg-slate-900/65 px-4 py-3 backdrop-blur-xl md:px-6">
      <nav className="flex items-center justify-between gap-4">
        <Link href="#home" className="text-sm font-semibold tracking-[0.2em] text-slate-200">
          SK
        </Link>
        <ul className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-sm text-slate-300 transition hover:text-cyan-200"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="#contact"
          className="rounded-full border border-cyan-300/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-100 transition hover:border-cyan-300/60 hover:bg-cyan-300/10"
        >
          Let&apos;s Talk
        </Link>
      </nav>
    </header>
  );
}

function HeroBackground() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.16),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.15),transparent_33%),linear-gradient(160deg,#04070f,#050a16_40%,#030711_100%)]" />
      <motion.div
        className="absolute -right-28 top-10 h-64 w-64 rounded-full bg-cyan-400/15 blur-3xl"
        animate={{ y: [0, -18, 0], x: [0, 18, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -left-24 bottom-12 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"
        animate={{ y: [0, 20, 0], x: [0, -20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:62px_62px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
    </div>
  );
}

function splitHeading(heading: string) {
  return heading.split("\n");
}

export function PortfolioPage() {
  const heroLines = useMemo(() => splitHeading(portfolioConfig.hero.heading), []);
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [vlogTab, setVlogTab] = useState<"videos" | "quotes">("videos");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const subject = String(formData.get("subject") || "");
    const message = String(formData.get("message") || "");

    const mailto = `mailto:${portfolioConfig.links.email}?subject=${encodeURIComponent(
      `[Portfolio] ${subject}`
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;

    window.location.href = mailto;
    event.currentTarget.reset();
    setStatus("sent");
  };

  return (
    <>
      <CustomCursor />
      <div className="relative min-h-screen overflow-hidden bg-[#05070f] text-slate-100">
        <TopNav />

        <main id="home" className="mx-auto w-[min(1160px,92vw)] pb-16 pt-8 md:pt-14">
          <section className="relative rounded-[2rem] border border-white/10 bg-slate-950/50 px-6 pb-16 pt-14 md:px-14 md:pt-20">
            <HeroBackground />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-slate-900/80 px-4 py-2 text-sm text-slate-300">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    portfolioConfig.availability.openToWork
                      ? "bg-emerald-400"
                      : "bg-slate-500"
                  }`}
                />
                {portfolioConfig.availability.label}
              </div>

              <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-slate-50 md:text-6xl lg:text-7xl">
                {heroLines.map((line, lineIndex) => (
                  <span key={line} className="block overflow-hidden">
                    <motion.span
                      className="inline-block"
                      initial={{ y: "115%" }}
                      animate={{ y: 0 }}
                      transition={{
                        duration: 0.8,
                        ease: [0.2, 0.7, 0.1, 1],
                        delay: 0.15 + lineIndex * 0.15,
                      }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.35 }}
                className="mt-8 max-w-3xl text-base leading-relaxed text-slate-300 md:text-lg"
              >
                {portfolioConfig.hero.subheading}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.5 }}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <MagneticButton
                  href="#projects"
                  className="rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
                >
                  View Projects
                </MagneticButton>
                <MagneticButton
                  href={portfolioConfig.links.resume}
                  className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-200/70 hover:bg-cyan-300/10"
                  external
                >
                  Download Resume
                </MagneticButton>
                <MagneticButton
                  href="#contact"
                  className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-200/70 hover:bg-cyan-300/10"
                >
                  Contact Me
                </MagneticButton>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.7 }}
                className="mt-10 flex items-center gap-3"
              >
                <a
                  href={portfolioConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-900/80 text-slate-200 transition hover:border-cyan-300/60 hover:text-cyan-200"
                  aria-label="GitHub"
                >
                  <FaGithub className="h-4 w-4" />
                </a>
                <a
                  href={portfolioConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-900/80 text-slate-200 transition hover:border-cyan-300/60 hover:text-cyan-200"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn className="h-4 w-4" />
                </a>
              </motion.div>
            </motion.div>
          </section>

          <section id="about" className="grid gap-8 pt-24 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <SectionTitle
                kicker="About Me"
                title="Engineering useful intelligence with elegant product craft"
                description={portfolioConfig.summary}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <article className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
                  <h3 className="text-sm uppercase tracking-[0.16em] text-cyan-300/80">
                    Education
                  </h3>
                  <p className="mt-3 text-lg font-medium text-slate-100">
                    {portfolioConfig.education.institute}
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    {portfolioConfig.education.degree}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {portfolioConfig.education.years}
                  </p>
                </article>
                <article className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
                  <h3 className="text-sm uppercase tracking-[0.16em] text-cyan-300/80">
                    Focus
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-300">
                    <li>AI Engineering and Full-Stack Development</li>
                    <li>Real-world application building</li>
                    <li>Strong DSA and problem-solving foundation</li>
                  </ul>
                </article>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-7">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.12),transparent_50%)]" />
              <div className="relative">
                <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-slate-900/70">
                  <UserRound className="h-7 w-7 text-cyan-300" />
                </div>
                <h3 className="text-2xl font-semibold text-slate-100">
                  NIT Delhi Undergraduate
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  Electronics and Communication Engineering student exploring the
                  intersection of AI, product engineering, and scalable backend
                  systems.
                </p>
                <div className="mt-7 space-y-3 text-sm text-slate-300">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-cyan-300" />
                    Building from India, collaborating globally
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-cyan-300" />
                    Curious about AI agents, voice interfaces, and automation
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="skills" className="pt-24">
            <SectionTitle
              kicker="Technical Skills"
              title="A modern stack for intelligent products"
            />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {skillCategories.map((category, index) => (
                <motion.article
                  key={category.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                  className="group rounded-2xl border border-white/10 bg-slate-900/45 p-5 transition hover:border-cyan-300/40 hover:bg-slate-900/75"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-slate-950/70">
                      {skillIcons[category.title]}
                    </span>
                    <h3 className="text-base font-medium text-slate-100">
                      {category.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 text-xs text-slate-300 transition group-hover:border-cyan-300/40 group-hover:text-slate-100"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          <section id="projects" className="pt-24">
            <SectionTitle
              kicker="Featured Projects"
              title="Shipped systems with impact, reliability, and scale"
            />
            <div className="grid gap-8">
              {projects.map((project, index) => (
                <motion.article
                  key={project.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.05 }}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/45"
                >
                  <div className="grid md:grid-cols-[1.1fr_0.9fr]">
                    <div className="relative min-h-[260px] overflow-hidden border-b border-white/10 md:border-b-0 md:border-r">
                      <Image
                        src={project.image}
                        alt={`${project.title} preview`}
                        fill
                        className="object-cover transition duration-700 hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6 md:p-8">
                      <h3 className="text-2xl font-semibold text-slate-100">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300 md:text-base">
                        {project.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-xs text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <ul className="mt-5 space-y-2 text-sm text-slate-300">
                        {project.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-slate-100 transition hover:border-cyan-300/60 hover:bg-cyan-300/10"
                        >
                          <FaGithub className="h-4 w-4" /> View GitHub
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-200"
                          >
                            <ExternalLink className="h-4 w-4" /> Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          <section id="vlogs" className="pt-24">
            <SectionTitle
              kicker="Vlogs"
              title="Videos and quotes from my builder journey"
              description="A mix of technical video content and personal principles that shape how I design and ship products."
            />

            <div className="rounded-3xl border border-white/10 bg-slate-900/45 p-6 md:p-8">
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setVlogTab("videos")}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
                    vlogTab === "videos"
                      ? "border-cyan-300/70 bg-cyan-300/10 text-cyan-200"
                      : "border-white/15 bg-slate-950/50 text-slate-300 hover:border-cyan-300/50"
                  }`}
                >
                  <Play className="h-4 w-4" /> Videos
                </button>
                <button
                  type="button"
                  onClick={() => setVlogTab("quotes")}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
                    vlogTab === "quotes"
                      ? "border-cyan-300/70 bg-cyan-300/10 text-cyan-200"
                      : "border-white/15 bg-slate-950/50 text-slate-300 hover:border-cyan-300/50"
                  }`}
                >
                  <Quote className="h-4 w-4" /> Quotes
                </button>
              </div>

              {vlogTab === "videos" ? (
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {vlogVideos.map((video, index) => (
                    <motion.a
                      key={video.title}
                      href={video.url}
                      target={video.url === "#" ? undefined : "_blank"}
                      rel={video.url === "#" ? undefined : "noopener noreferrer"}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.45, delay: index * 0.06 }}
                      className="group rounded-2xl border border-white/10 bg-slate-950/55 p-5 transition hover:border-cyan-300/45"
                    >
                      <div className="mb-4 flex items-center justify-between text-xs text-slate-400">
                        <span>{video.platform}</span>
                        <span>{video.duration}</span>
                      </div>
                      <h3 className="text-base font-medium text-slate-100 transition group-hover:text-cyan-200">
                        {video.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {video.description}
                      </p>
                    </motion.a>
                  ))}
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {vlogQuotes.map((quoteItem, index) => (
                    <motion.article
                      key={quoteItem.text}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.45, delay: index * 0.06 }}
                      className="rounded-2xl border border-white/10 bg-slate-950/55 p-5"
                    >
                      <Quote className="mb-3 h-4 w-4 text-cyan-300" />
                      <p className="text-sm leading-relaxed text-slate-200">{quoteItem.text}</p>
                      <p className="mt-3 text-xs uppercase tracking-[0.14em] text-slate-400">
                        {quoteItem.context}
                      </p>
                    </motion.article>
                  ))}
                </div>
              )}
            </div>
          </section>

          <section id="build" className="pt-24">
            <SectionTitle
              kicker="What I Build"
              title="Capabilities across AI and full-stack engineering"
            />
            <div className="grid gap-4 md:grid-cols-2">
              {capabilities.map((capability, index) => (
                <motion.article
                  key={capability}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -18 : 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.45 }}
                  className="rounded-2xl border border-white/10 bg-slate-900/45 p-5"
                >
                  <p className="text-sm text-slate-200 md:text-base">{capability}</p>
                </motion.article>
              ))}
            </div>
          </section>

          <section id="achievements" className="pt-24">
            <SectionTitle
              kicker="Achievements"
              title="Highlights beyond coursework"
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {achievements.map((item, index) => (
                <motion.article
                  key={item.label}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                  className="rounded-2xl border border-white/10 bg-slate-900/45 p-5"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-slate-950/60">
                    {index === 0 ? (
                      <Code2 className="h-5 w-5 text-cyan-300" />
                    ) : index === 1 ? (
                      <Trophy className="h-5 w-5 text-cyan-300" />
                    ) : index === 2 ? (
                      <Award className="h-5 w-5 text-cyan-300" />
                    ) : (
                      <Rocket className="h-5 w-5 text-cyan-300" />
                    )}
                  </div>
                  <p className="text-3xl font-semibold text-slate-100">
                    <AnimatedCounter
                      value={item.value}
                      prefix={item.prefix}
                      suffix={item.suffix}
                    />
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.label}
                  </p>
                </motion.article>
              ))}
            </div>
          </section>

          <section id="education" className="pt-24">
            <SectionTitle kicker="Education" title={portfolioConfig.education.institute} />
            <article className="rounded-3xl border border-white/10 bg-slate-900/45 p-7 md:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-slate-100">
                    {portfolioConfig.education.degree}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    {portfolioConfig.education.years}
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/60 px-4 py-2 text-sm text-slate-300">
                  <GraduationCap className="h-4 w-4 text-cyan-300" />
                  NIT Delhi
                </div>
              </div>
            </article>
          </section>

          <section id="contact" className="pt-24">
            <SectionTitle
              kicker="Contact"
              title="Have an idea? Let&apos;s build something intelligent."
            />
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/45 p-6">
                <a
                  href={`mailto:${portfolioConfig.links.email}`}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-950/60 p-4 text-sm text-slate-200 transition hover:border-cyan-300/50"
                >
                  <Mail className="h-4 w-4 text-cyan-300" />
                  {portfolioConfig.links.email}
                </a>
                <a
                  href={portfolioConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-950/60 p-4 text-sm text-slate-200 transition hover:border-cyan-300/50"
                >
                  <FaLinkedinIn className="h-4 w-4 text-cyan-300" />
                  LinkedIn
                </a>
                <a
                  href={portfolioConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-950/60 p-4 text-sm text-slate-200 transition hover:border-cyan-300/50"
                >
                  <FaGithub className="h-4 w-4 text-cyan-300" />
                  GitHub
                </a>
                <a
                  href={portfolioConfig.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-950/60 p-4 text-sm text-slate-200 transition hover:border-cyan-300/50"
                >
                  <SiLeetcode className="h-4 w-4 text-cyan-300" />
                  LeetCode
                </a>
              </div>

              <form
                onSubmit={onSubmit}
                className="rounded-3xl border border-white/10 bg-slate-900/45 p-6"
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="space-y-2 text-sm text-slate-300">
                    Name
                    <input
                      required
                      name="name"
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-300/60"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-300">
                    Email
                    <input
                      required
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-300/60"
                    />
                  </label>
                </div>
                <label className="mt-4 block space-y-2 text-sm text-slate-300">
                  Subject
                  <input
                    required
                    name="subject"
                    placeholder="Project inquiry"
                    className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-300/60"
                  />
                </label>
                <label className="mt-4 block space-y-2 text-sm text-slate-300">
                  Message
                  <textarea
                    required
                    name="message"
                    rows={5}
                    placeholder="Tell me about your idea..."
                    className="w-full resize-y rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-300/60"
                  />
                </label>
                <button
                  type="submit"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Message
                </button>
                {status === "sent" && (
                  <p className="mt-3 text-xs text-emerald-300">
                    Your mail app has been opened with a pre-filled message.
                  </p>
                )}
              </form>
            </div>
          </section>
        </main>

        <footer className="border-t border-white/10 py-8">
          <div className="mx-auto flex w-[min(1160px,92vw)] flex-wrap items-center justify-between gap-3 text-sm text-slate-400">
            <p>
              2026 {portfolioConfig.name}. Designed and built with
              Next.js.
            </p>
            <p className="flex items-center gap-2">
              <BrainCircuit className="h-4 w-4 text-cyan-300" />
              AI Engineer and Full-Stack Developer
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
