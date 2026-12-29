"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";

interface ProjectRowProps {
  title: string;
  description: string;
  architecture: string[];
  githubUrl: string;
  demoUrl?: string;
  index: number;
}

export default function ProjectRow({ title, description, architecture, githubUrl, demoUrl, index }: ProjectRowProps) {
  return (
    <motion.article
      className="relative isolate flex flex-col md:flex-row py-12 mb-4 border-b border-[#E5E5E5] before:absolute before:-z-10 before:inset-y-0 before:-inset-x-4 md:before:-inset-x-8 before:rounded-2xl before:transition-colors before:duration-150 before:ease-snap hover:before:bg-black/[0.03] focus-within:before:bg-black/[0.03]"
      initial={{ opacity: 0.001, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1], delay: index * 0.04 }}
    >
      {/* Content block */}
      <div className="w-full md:w-7/12 md:pr-8 flex flex-col justify-start">
        <h3 className="font-sans font-bold text-3xl md:text-4xl tracking-tight mb-4 text-balance">
          <a href={githubUrl} target="_blank" rel="noreferrer" className="hover:text-[var(--color-accent-ink)] transition-colors duration-150 ease-snap">
            {title}
          </a>
        </h3>

        <p className="font-sans text-[#0A0A0A]/80 text-base leading-relaxed max-w-md text-pretty">
          {description}
        </p>
      </div>

      {/* Tech Stack List & Links */}
      <div className="w-full md:w-5/12 mt-8 md:mt-0 flex flex-col justify-between gap-8">
        <ul className="flex flex-wrap gap-2 items-start" aria-label="Technologies">
          {architecture.map((tech) => (
            <li key={tech} className="font-mono text-xs border border-black/20 px-3 py-1 uppercase tracking-wider">
              {tech}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-6 text-sm font-semibold mt-auto">
          {demoUrl && (
            <a href={demoUrl} target="_blank" rel="noreferrer" className="tap flex items-center gap-2 hover:text-[var(--color-accent-ink)] transition-colors duration-150 ease-snap">
              <Play size={14} aria-hidden="true" /> Live demo
            </a>
          )}
          <a href={githubUrl} target="_blank" rel="noreferrer" className="tap flex items-center gap-2 hover:text-[var(--color-accent-ink)] transition-colors duration-150 ease-snap">
            <ArrowUpRight size={14} aria-hidden="true" /> GitHub
          </a>
        </div>
      </div>
    </motion.article>
  );
}
