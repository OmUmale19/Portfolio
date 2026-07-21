"use client";

import { motion } from "framer-motion";
import { Project } from "@/data/content";

function ProjectIcon({ icon }: { icon?: string }) {
  switch (icon) {
    case "shopping-bag":
      return (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#10b981]/20 border border-[#10b981]/40 text-[#10b981] shadow-md shadow-[#10b981]/10">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
      );
    case "server":
      return (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#06b6d4]/20 border border-[#06b6d4]/40 text-[#06b6d4] shadow-md shadow-[#06b6d4]/10">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
          </svg>
        </div>
      );
    case "bar-chart":
      return (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#a855f7]/20 border border-[#a855f7]/40 text-[#a855f7] shadow-md shadow-[#a855f7]/10">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
      );
    case "cpu":
      return (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f43f5e]/20 border border-[#f43f5e]/40 text-[#f43f5e] shadow-md shadow-[#f43f5e]/10">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M3 9h2m-2 6h2m14-6h2m-2 6h2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
          </svg>
        </div>
      );
    default:
      return (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f59e0b]/20 border border-[#f59e0b]/40 text-[#f59e0b] shadow-md shadow-[#f59e0b]/10">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
          </svg>
        </div>
      );
  }
}

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
  isFeatured?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#161a29]/90 p-5 shadow-xl backdrop-blur-md transition-all duration-300 hover:border-accent/50 hover:bg-[#1b2033]"
    >
      {/* Background Subtle Gradient Glow */}
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${project.gradient} opacity-10 transition-opacity duration-500 group-hover:opacity-20`}
      />

      <div className="relative z-10 space-y-3.5">
        {/* Top Row: Small Icon Image (Left) & Category Tag (Right) */}
        <div className="flex items-center justify-between">
          <ProjectIcon icon={project.icon} />
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono text-slate-300">
            {project.category}
          </span>
        </div>

        {/* 1. Project Name (At the Top) */}
        <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">
          {project.title}
        </h3>

        {/* 2. Tools and Technology Used */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-accent/20 bg-accent/10 px-2.5 py-1 text-xs font-mono text-accent transition-all group-hover:border-accent/40"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* 3. Project Description */}
        <p className="text-xs sm:text-sm leading-relaxed text-slate-300 pt-1">
          {project.description}
        </p>

        {/* 4. Release Date */}
        {project.date && (
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono pt-1">
            <span className="text-slate-500">Released:</span>
            <span className="text-slate-200 font-semibold">{project.date}</span>
          </div>
        )}
      </div>

      {/* Horizontal Line Divider */}
      <div className="relative z-10 my-3.5 border-t border-white/10" />

      {/* 5. Bottom Options: GitHub & Go Live */}
      <div className="relative z-10 flex items-center justify-end gap-2.5">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-all hover:border-accent hover:bg-accent hover:text-[#081018]"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub ↗
          </a>
        )}
        <a
          href={project.demo || "#"}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-accent bg-accent/10 px-3.5 py-1.5 text-xs font-medium text-accent transition-all hover:bg-accent hover:text-[#081018]"
        >
          Go Live ↗
        </a>
      </div>
    </motion.div>
  );
}
