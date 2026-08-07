"use client";

import { motion } from "framer-motion";
import { Project } from "@/data/content";

function ProjectLogoVisual({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className="relative w-full h-28 rounded-xl overflow-hidden border border-white/15 bg-[#0e1320] flex items-center justify-center p-3">
        <img
          src={project.image}
          alt={project.title}
          className="max-h-full max-w-full object-contain drop-shadow-md"
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-26 sm:h-28 w-full items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-white/5 via-white/[0.02] to-white/5 p-4 shadow-inner">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 border border-accent/30 text-accent font-mono text-lg font-bold shadow-sm">
        {project.title.substring(0, 2).toUpperCase()}
      </div>
    </div>
  );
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
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      whileHover={{ y: -3 }}
      className="group relative flex flex-col justify-between rounded-xl border border-white/20 bg-[#0c0f17] p-4 sm:p-5 shadow-xl transition-all duration-300 hover:border-white/40 hover:shadow-accent/5"
    >
      <div className="space-y-3.5">
        {/* 1. Top Header Row: Project Name (1 Line) & Category (2 Lines) */}
        <div className="flex items-start justify-between gap-2.5">
          <h3 className="text-base sm:text-lg font-bold font-mono text-white group-hover:text-accent transition-colors whitespace-nowrap truncate min-w-0">
            {project.title}
          </h3>
          <div className="flex flex-col items-end text-right text-[11px] font-mono text-slate-400 tracking-wider leading-tight shrink-0 pt-0.5">
            {project.category.includes("•") ? (
              project.category.split("•").map((cat, i) => (
                <span key={i}>{cat.trim()}</span>
              ))
            ) : project.category.includes(",") ? (
              project.category.split(",").map((cat, i) => (
                <span key={i}>{cat.trim()}</span>
              ))
            ) : (
              <span>{project.category}</span>
            )}
          </div>
        </div>

        {/* 2. Middle Logo / Image Container */}
        <div className="my-1">
          <ProjectLogoVisual project={project} />
        </div>

        {/* 3. Project Skills Section (1 to 2 consecutive lines max) */}
        <div className="space-y-1.5 text-center">
          <div className="text-[11px] font-mono font-medium text-slate-300 uppercase tracking-wider">
            Project skills
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5 max-h-14 overflow-hidden">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] sm:text-[11px] font-mono text-slate-300 hover:border-accent/30 hover:text-white"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* 4. Bottom Inner Dark Blue Card Container */}
        <div className="rounded-lg border border-white/10 bg-[#161c2e] p-3.5 sm:p-4 text-slate-200 space-y-2.5 shadow-sm">
          {/* Description */}
          <p className="text-xs sm:text-sm leading-relaxed text-slate-300 font-sans line-clamp-4">
            {project.description}
          </p>

          {/* Release Date */}
          {project.date && (
            <div className="flex items-center gap-1.5 text-[11px] font-mono pt-1">
              <span className="text-slate-400">Released:</span>
              <span className="text-white font-bold">{project.date}</span>
            </div>
          )}

          {/* Horizontal Divider & Action Buttons */}
          <div className="border-t border-white/10 pt-2.5 flex items-center justify-end gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#212940] px-3.5 py-1 text-[11px] font-mono text-slate-200 transition-all hover:bg-[#2e3959] hover:text-white"
              >
                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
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
              className="inline-flex items-center gap-1 rounded-full border border-sky-400/40 bg-[#1b3452] px-3.5 py-1 text-[11px] font-mono text-sky-300 transition-all hover:bg-sky-500 hover:text-slate-950"
            >
              Go Live ↗
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
