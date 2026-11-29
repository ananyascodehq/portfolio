"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";

interface ProjectRowProps {
  id: string;
  title: string;
  description: string;
  architecture: string[];
  githubUrl: string;
  demoUrl?: string;
  index: number;
}

export default function ProjectRow({ id, title, description, architecture, githubUrl, demoUrl, index }: ProjectRowProps) {
  return (
    <motion.article
      className="group flex flex-col md:flex-row py-12 px-6 md:px-8 border-b border-[#E5E5E5] hover:bg-black/[0.03] focus-within:bg-black/[0.03] rounded-2xl transition-colors duration-150 ease-snap mb-4"
      initial={{ opacity: 0.001, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1], delay: index * 0.04 }}
    >
      {/* Index numeral: decorative */}
      <div aria-hidden="true" className="w-full md:w-1/6 mb-6 md:mb-0 md:pl-8 flex items-start">
        <span className="font-mono text-4xl md:text-6xl text-[#8A8A8A] font-bold tracking-tighter group-hover:text-[var(--color-accent-ink)] transition-colors duration-150 ease-snap">
          {id}
        </span>
      </div>

      {/* Content block */}
      <div className="w-full md:w-5/12 pr-8 flex flex-col justify-start">
        <h3 className="font-sans font-bold text-3xl md:text-4xl tracking-tight mb-4 text-balance">
          <a href={githubUrl} target="_blank" rel="noreferrer" className="hover:text-[var(--color-accent-ink)] transition-colors duration-150 ease-snap">
            {title}
          </a>
        </h3>

        <p className="font-sans text-[#3d3d3d] text-base leading-relaxed max-w-md text-pretty">
          {description}
        </p>
      </div>

      {/* Tech Stack List & Links */}
      <div className="w-full md:w-5/12 mt-8 md:mt-0 flex flex-col justify-between md:pr-8 gap-8">
        <ul className="flex flex-wrap gap-2 items-start" aria-label="Technologies">
          {architecture.map((tech) => (
            <li key={tech} className="font-mono text-xs border border-[#CFCFCF] px-3 py-1 uppercase tracking-wider">
              {tech}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-6 font-mono text-xs font-bold uppercase tracking-widest mt-auto">
          {demoUrl && (
            <a href={demoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[var(--color-accent-ink)] transition-colors duration-150 ease-snap">
              <Play size={14} aria-hidden="true" /> Live Demo
            </a>
          )}
          <a href={githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[var(--color-accent-ink)] transition-colors duration-150 ease-snap">
            <ArrowUpRight size={14} aria-hidden="true" /> GitHub
          </a>
        </div>
      </div>
    </motion.article>
  );
}
