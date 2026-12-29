"use client";

import { motion } from "framer-motion";
import SectionHeader from "./ui/SectionHeader";
import { internships } from "../data/portfolio";

export default function Internships() {
  return (
    <section id="internships" className="pt-12 md:pt-16 pb-16 px-6 md:px-12 w-full bg-[#0A0A0A] text-[#FAFAFA] relative z-20">
      <motion.div 
        className="max-w-7xl mx-auto flex flex-col items-start mb-8"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
      >
        <SectionHeader 
          title={<>Industry Exposure<span className="text-[var(--color-accent)]">.</span></>}
          theme="dark"
          size="md"
        />
        
        <div className="mt-4 flex flex-col gap-6">
          <p className="font-sans text-lg opacity-70 max-w-2xl">
            Building experience at the intersection of software, AI, and industry.
          </p>
          <a 
            href="mailto:ananyakannan1502@gmail.com" 
            className="group relative after:absolute after:inset-x-0 after:-inset-y-1 flex items-center gap-2 text-[var(--color-accent)] text-sm font-medium whitespace-nowrap bg-[var(--color-accent)]/10 px-4 py-2 rounded-full border border-[var(--color-accent)]/20 w-fit hover:bg-[var(--color-accent)]/20 active:scale-[0.97] transition-[background-color,transform] duration-150 ease-snap"
          >
            <span className="sm:hidden">Seeking SWE / ML internships</span>
            <span className="hidden sm:inline">Actively seeking software engineering / ML internships</span>
            <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 ease-snap">→</span>
          </a>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto">
      <div className="flex flex-col gap-12 border-l border-white/10 ml-[5px] pl-8 md:pl-12 relative">
        {internships.map((internship, index) => (
          <motion.div 
            key={internship.id}
            className="flex flex-col relative"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1], delay: index * 0.04 }}
          >
            {/* Timeline Node */}
            <div className="absolute -left-[38px] md:-left-[54px] top-1.5 w-3 h-3 bg-[#0A0A0A] border-2 border-[var(--color-accent)] rounded-full" />
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
              <h3 className="font-sans font-bold text-2xl md:text-3xl tracking-tight text-white">
                {internship.company}
              </h3>
              <span className="font-mono text-xs uppercase tracking-widest opacity-70 mt-1 md:mt-0">
                {internship.duration}
              </span>
            </div>
            
            <div className="flex flex-col gap-2 mb-4">
              <span className="text-sm opacity-70">
                {"status" in internship ? internship.status : "Completed · 2026"}
                {"client" in internship && <> · Client: {internship.client}</>}
              </span>
              <div className="inline-flex items-center justify-center text-sm font-medium bg-white/10 text-white px-3 py-1.5 rounded-sm w-fit">
                {internship.role}
              </div>
            </div>

            <ul className="flex flex-col gap-3">
              {internship.bullets.map((bullet, i) => (
                <li key={i} className="relative font-sans text-base opacity-70 leading-relaxed max-w-[620px]">
                  <span aria-hidden="true" className="absolute right-full mr-2 text-[var(--color-accent)]">▹</span>
                  {bullet}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
      </div>
    </section>
  );
}
