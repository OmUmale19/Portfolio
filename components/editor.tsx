"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProjectCard } from "@/components/project-card";
import { RatingGraph } from "@/components/rating-graph";
import { about, competitive, contact, FileId, hero, PlatformId, projects, skills } from "@/data/content";

type EditorProps = {
  activeFile: FileId;
  onOpenFile: (file: FileId) => void;
};

const sectionMotion = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
};

const hiddenScrollClass =
  "min-h-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden";

const visibleScrollClass =
  "min-h-0 overflow-y-auto scrollbar-visible pr-6 sm:pr-8 lg:pr-10";

export function Editor({ activeFile, onOpenFile }: EditorProps) {
  return (
    <div className="flex min-h-0 flex-1 overflow-hidden bg-[#0d1117] bg-grid bg-[size:24px_24px] p-4 sm:p-6 lg:p-8">
      {activeFile === "home.tsx" ? <HomeView onOpenFile={onOpenFile} /> : null}
      {activeFile === "about.tsx" ? <AboutView /> : null}
      {activeFile === "projects.tsx" ? <ProjectsView /> : null}
      {activeFile === "skills.json" ? <SkillsView /> : null}
      {activeFile === "contact.tsx" ? <ContactView /> : null}
      {activeFile === "competitive.tsx" ? <CompetitiveView /> : null}
    </div>
  );
}

function EditorHeader({
  file,
  accent,
  lineHint,
}: {
  file: string;
  accent: string;
  lineHint: string;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-center gap-3 text-sm">
      <span className="rounded-full border px-3 py-1" style={{ borderColor: accent, color: accent }}>
        {file}
      </span>
      <span className="text-muted">{lineHint}</span>
    </div>
  );
}

function HomeView({ onOpenFile }: { onOpenFile: (file: FileId) => void }) {
  return (
    <motion.section
      {...sectionMotion}
      className={`mx-auto flex h-full min-h-0 max-w-5xl flex-1 flex-col ${hiddenScrollClass} pr-2`}
    >
      <EditorHeader file="home.tsx" accent="#4fc1ff" lineHint="export default function Hero()" />
      <div className="grid gap-8 lg:grid-cols-[1.4fr_0.9fr]">
        <div className="space-y-6">
          <div className="text-sm uppercase tracking-[0.3em] text-success">const developer =</div>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-6xl">
            {hero.name}
            <span className="mt-3 block text-2xl text-accent sm:text-3xl">{hero.role}</span>
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-300">{hero.tagline}</p>
          <div className="max-w-2xl rounded-2xl border border-border bg-white/5 p-4">
            <p className="text-sm leading-7 text-white [font-family:Arial,Helvetica,sans-serif]">
              {hero.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenFile(hero.primaryCta.target)}
              className="rounded-xl border border-accent bg-accent px-5 py-3 text-sm font-semibold text-[#081018] transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20"
            >
              {hero.primaryCta.label}
            </button>
            <button
              type="button"
              onClick={() => onOpenFile(hero.secondaryCta.target)}
              className="rounded-xl border border-border bg-white/5 px-5 py-3 text-sm text-slate-100 transition hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent/10"
            >
              {hero.secondaryCta.label}
            </button>
          </div>
        </div>
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="relative overflow-hidden rounded-3xl border border-border bg-panel p-6"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent/15 via-transparent to-success/10" />
          <div className="relative space-y-4">
            <div className="text-sm text-gold">// active stack</div>
            <div className="space-y-3">
              {["Next.js", "TypeScript", "Tailwind CSS", "Node.js"].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.35 }}
                  className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 px-4 py-3"
                >
                  <span className="text-sm text-slate-200">{item}</span>
                  <span className="text-xs text-success">ready</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

function CompetitiveView() {
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformId>("leetcode");
  const [liveStats, setLiveStats] = useState<{
    totalSolved?: string;
    leetcode?: { solved: number; rating: number };
    codeforces?: { solved: number; rating: number };
    codechef?: { solved: number; rating: number };
  } | null>(null);
  const [isLoadingStats, setIsLoadingStats] = useState(true);

  useEffect(() => {
    let isMounted = true;
    fetch("/api/stats")
      .then((res) => res.json())
      .then((data) => {
        if (isMounted && data) {
          setLiveStats(data);
        }
      })
      .catch((err) => console.error("Failed to fetch live stats", err))
      .finally(() => {
        if (isMounted) setIsLoadingStats(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const statsList = competitive.stats.map((stat) => {
    if (stat.label.toLowerCase().includes("problems solved") && liveStats?.totalSolved) {
      return { ...stat, value: liveStats.totalSolved, isLive: true };
    }
    if (stat.label.toLowerCase().includes("leetcode rating") && liveStats?.leetcode?.rating) {
      return { ...stat, value: String(liveStats.leetcode.rating) };
    }
    if (stat.label.toLowerCase().includes("codeforces rating") && liveStats?.codeforces?.rating) {
      return { ...stat, value: String(liveStats.codeforces.rating) };
    }
    return stat;
  });

  return (
    <motion.section
      {...sectionMotion}
      className={`w-full flex h-full min-h-0 flex-1 flex-col ${visibleScrollClass}`}
    >
      <EditorHeader file="competitive.tsx" accent="#ff7b72" lineHint="function CompetitiveView()" />
      <div className="space-y-8 pb-8">
        <div>
          <h2 className="text-3xl font-semibold text-white">{competitive.title}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-8 text-slate-300">{competitive.body}</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {competitive.profiles.map((p, index) => {
            const isSelected = selectedPlatform === p.id;
            const liveRating =
              p.id === "leetcode" && liveStats?.leetcode?.rating
                ? String(liveStats.leetcode.rating)
                : p.id === "codeforces" && liveStats?.codeforces?.rating
                ? String(liveStats.codeforces.rating)
                : p.rating;

            const liveDetail =
              p.id === "leetcode" && liveStats?.leetcode?.solved
                ? `${liveStats.leetcode.solved}+ problems solved`
                : p.id === "codeforces" && liveStats?.codeforces?.solved
                ? `${liveStats.codeforces.solved}+ problems solved`
                : p.id === "codechef" && liveStats?.codechef?.solved
                ? `${liveStats.codechef.solved}+ problems solved`
                : p.detail;

            return (
              <motion.div
                key={p.platform}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * index }}
                onClick={() => {
                  setSelectedPlatform(p.id);
                  if (p.profileUrl) {
                    window.open(p.profileUrl, "_blank", "noopener,noreferrer");
                  }
                }}
                className={`group cursor-pointer rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-1 ${
                  isSelected
                    ? "border-accent/60 bg-panel shadow-lg shadow-accent/5"
                    : "border-border bg-panel/70 hover:border-slate-600"
                }`}
                style={{ "--tw-border-opacity": 1 } as CSSProperties}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs uppercase tracking-[0.22em] text-muted">{p.platform}</span>
                  <div className="flex items-center gap-2">
                    {isSelected && (
                      <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-accent/20 text-accent border border-accent/30">
                        Active Graph
                      </span>
                    )}
                    <span className="text-xs text-slate-400 group-hover:text-accent transition-colors flex items-center gap-1 font-medium">
                      Profile ↗
                    </span>
                  </div>
                </div>
                <div className="text-lg font-semibold" style={{ color: p.accent }}>{p.handle}</div>
                <div className="mt-1 text-3xl font-semibold font-mono" style={{ color: p.accent }}>{liveRating}</div>
                <div className="mt-2 text-xs text-slate-400">{liveDetail}</div>
              </motion.div>
            );
          })}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statsList.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * index }}
              className="relative rounded-2xl border border-border bg-panel p-5"
            >
              <div className="flex items-center justify-between">
                <div className="text-xs uppercase tracking-[0.22em] text-muted">{stat.label}</div>
                {(stat as any).isLive && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live API
                  </span>
                )}
              </div>
              <div className="mt-3 text-2xl font-semibold text-accent">
                {isLoadingStats && (stat as any).isLive ? (
                  <span className="animate-pulse text-slate-500">Syncing...</span>
                ) : (
                  stat.value
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rating Graph Component */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <RatingGraph
            activePlatform={selectedPlatform}
            onPlatformChange={setSelectedPlatform}
          />
        </motion.div>
      </div>
    </motion.section>
  );
}


function AboutView() {
  const projectsShippedCount = String(projects.length).padStart(2, "0");

  const dynamicAboutStats = about.stats.map((stat) => {
    if (stat.label.toLowerCase().includes("projects shipped")) {
      return { ...stat, value: projectsShippedCount };
    }
    return stat;
  });

  return (
    <motion.section
      {...sectionMotion}
      className={`mx-auto flex h-full min-h-0 max-w-5xl flex-1 flex-col ${hiddenScrollClass} pr-2`}
    >
      <EditorHeader file="about.tsx" accent="#3fb950" lineHint="function AboutSection()" />
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold text-white">{about.title}</h2>
          {about.body.map((paragraph) => (
            <p key={paragraph} className="text-sm leading-6 text-slate-300 [font-family:Arial,Helvetica,sans-serif]">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
          {dynamicAboutStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * index }}
              className="rounded-2xl border border-border bg-panel px-4 py-3"
            >
              <div className="text-xs uppercase tracking-[0.22em] text-muted">{stat.label}</div>
              <div className="mt-1 text-xl font-semibold text-accent">{stat.value}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function ProjectsView() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("Latest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const categories = ["All", "Agentic AI", "Full Stack", "Data Analytics", "Systems & Backend", "AI & ML", "Frontend & Tools"];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  return (
    <motion.section
      {...sectionMotion}
      className={`w-full flex h-full min-h-0 flex-1 flex-col ${visibleScrollClass}`}
    >
      <EditorHeader file="projects.tsx" accent="#ff7b72" lineHint="const projects: Project[] = [...]" />

      {/* Top Filter Bar Matching Reference Image */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        {/* Left Side Dropdowns */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Category Dropdown Pill */}
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#121721] px-3 py-1.5 text-xs text-slate-300">
            <span className="text-slate-400">Category</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent text-white font-medium outline-none cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat} className="bg-[#121721] text-white">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By Dropdown Pill */}
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#121721] px-3 py-1.5 text-xs text-slate-300">
            <span className="text-slate-400">Sort by</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-white font-medium outline-none cursor-pointer"
            >
              <option value="Latest" className="bg-[#121721] text-white">
                Latest
              </option>

              <option value="Featured" className="bg-[#121721] text-white">
                Featured
              </option>
            </select>
          </div>
        </div>

        {/* Right Side View Mode Toggles & Counter */}
        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-xl border border-white/10 bg-[#121721] p-1 gap-1">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`rounded-lg px-2.5 py-1 text-xs transition-colors ${
                viewMode === "grid" ? "bg-accent/20 text-accent font-semibold" : "text-slate-400 hover:text-white"
              }`}
              title="Grid View"
            >
              ⠿
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`rounded-lg px-2.5 py-1 text-xs transition-colors ${
                viewMode === "list" ? "bg-accent/20 text-accent font-semibold" : "text-slate-400 hover:text-white"
              }`}
              title="List View"
            >
              ≡
            </button>
          </div>

          <div className="rounded-xl border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent">
            {filteredProjects.length} Projects
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-3xl font-bold text-white">Featured Engineering Work</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
          Full-stack web applications, AI anomaly detection systems, and scalable backend services.
        </p>
      </div>

      {/* Projects Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 pb-8"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              isFeatured={false}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </motion.section>
  );
}

function SkillsView() {
  return (
    <motion.section
      {...sectionMotion}
      className={`mx-auto flex h-full min-h-0 max-w-5xl flex-1 flex-col ${hiddenScrollClass} pr-2`}
    >
      <EditorHeader file="skills.json" accent="#e3b341" lineHint='{ "skills": [...] }' />
      <div className="rounded-3xl border border-border bg-panel">
        <div className="border-b border-border px-5 py-4 text-sm text-muted">
          JSON Viewer
        </div>
        <div className="grid gap-0 lg:grid-cols-2">
          {Object.entries(skills).map(([key, value], index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.07 * index }}
              className="border-b border-r border-border p-5 last:border-b-0 lg:[&:nth-last-child(-n+2)]:border-b-0"
            >
              <div className="mb-3 text-sm text-pink">{key}</div>
              <div className="space-y-2 text-sm">
                {value.map((item) => (
                  <div key={item} className="rounded-xl bg-white/5 px-3 py-2 text-white">
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function ContactView() {
  return (
    <motion.section
      {...sectionMotion}
      className={`mx-auto flex h-full min-h-0 max-w-5xl flex-1 flex-col ${hiddenScrollClass} pr-2`}
    >
      <EditorHeader file="contact.tsx" accent="#4fc1ff" lineHint="return <ContactCard />" />
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-3xl border border-border bg-panel p-6">
          <h2 className="text-3xl font-semibold text-white">{contact.heading}</h2>
          <p className="mt-4 text-sm leading-8 text-slate-300">{contact.blurb}</p>
          <div className="mt-8 space-y-4">
            {contact.details.map((detail) => (
              <div
                key={detail.label}
                className="flex items-center justify-between gap-4 rounded-2xl border border-white/5 bg-white/5 px-4 py-3"
              >
                <span className="text-xs uppercase tracking-[0.22em] text-muted">{detail.label}</span>
                <span className="text-sm text-slate-100">{detail.value}</span>
              </div>
            ))}
          </div>
        </div>
        <form className="space-y-4 rounded-3xl border border-border bg-[#11161f]/90 p-6">
          <div className="text-sm uppercase tracking-[0.24em] text-success">contactForm.ts</div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-300">
              Name
              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-2xl border border-border bg-[#0d1117] px-4 py-3 text-slate-100 outline-none transition focus:border-accent"
              />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              Email
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-2xl border border-border bg-[#0d1117] px-4 py-3 text-slate-100 outline-none transition focus:border-accent"
              />
            </label>
          </div>
          <label className="space-y-2 text-sm text-slate-300">
            Project Brief
            <textarea
              rows={6}
              placeholder="Tell me about your idea..."
              className="w-full rounded-2xl border border-border bg-[#0d1117] px-4 py-3 text-slate-100 outline-none transition focus:border-accent"
            />
          </label>
          <button
            type="submit"
            className="rounded-xl border border-accent bg-accent px-5 py-3 text-sm font-semibold text-[#081018] transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20"
          >
            Send Message
          </button>
        </form>
      </div>
    </motion.section>
  );
}
