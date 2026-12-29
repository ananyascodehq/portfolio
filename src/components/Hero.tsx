"use client";

import { motion } from "framer-motion";
import DotField from "./reactbits/DotField";
import HeroBadge from "./HeroBadge";
import { ArrowUpRight } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 pb-20 px-6 md:px-12 w-full flex items-center bg-[#0A0A0A] text-[#EDEDED] overflow-hidden min-h-[85vh]"
    >
      <div className="absolute inset-0 pointer-events-none">
        <DotField
          dotSpacing={19}
          gradientFrom="#EDEDED"
          gradientTo="#EDEDED"
          glowColor="#FFFFFF"
          baseOpacity={0.28}
          holdToZoom={false}
        />
      </div>
      <HeroBadge />

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col items-start gap-10 pointer-events-none *:pointer-events-auto">
        {/* Name lockup: heavy sans against light italic serif */}
        <motion.h1
          className="font-sans font-bold leading-[0.85] tracking-tighter text-7xl md:text-9xl lg:text-[10rem]"
          initial={{ opacity: 0.001, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          Ananya
          <br />
          <span className="font-serif italic font-normal text-[1.12em] text-[#FAFAFA] pr-4">Kannan.</span>
        </motion.h1>

        <motion.div
          className="flex flex-col gap-10 max-w-2xl"
          initial={{ opacity: 0.001, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE, delay: 0.1 }}
        >
          <p className="font-sans text-xl md:text-2xl leading-snug tracking-tight text-[#EDEDED]/80 text-pretty">
            Interned at HCLTech, building the RAG-based chatbot for a financial assistant with LangGraph. Presented a live stock anomaly detector at SVCE Research Day.
            Run the placement-prep operation for 900+ students.
          </p>

          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#EDEDED]/70">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" aria-hidden="true" />
            Looking for software engineering and ML internships
          </p>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 font-mono text-xs font-bold tracking-widest uppercase">
            <a
              href="mailto:ananyakannan1502@gmail.com"
              className="group flex items-center gap-2 px-7 py-4 bg-[#FAFAFA] text-[#0A0A0A] rounded-full hover:bg-[#D4D4D4] active:scale-[0.97] transition-[background-color,transform] duration-150 ease-snap"
            >
              Get in touch
              <ArrowUpRight size={14} aria-hidden="true" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 ease-snap" />
            </a>
            <a href="#work" className="underline underline-offset-8 decoration-[#EDEDED]/40 hover:decoration-[var(--color-accent)] transition-colors duration-150 ease-snap">
              View work
            </a>
            <a href="https://github.com/ananyascodehq" target="_blank" rel="noreferrer" className="underline underline-offset-8 decoration-[#EDEDED]/40 hover:decoration-[var(--color-accent)] transition-colors duration-150 ease-snap">
              GitHub
            </a>
            <a href="https://linkedin.com/in/ananyakannan07" target="_blank" rel="noreferrer" className="underline underline-offset-8 decoration-[#EDEDED]/40 hover:decoration-[var(--color-accent)] transition-colors duration-150 ease-snap">
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
