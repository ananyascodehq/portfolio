"use client";

import DotField from "./reactbits/DotField";
import HeroBadge from "./HeroBadge";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 pb-20 px-6 md:px-12 w-full flex items-center bg-[#0A0A0A] text-[#EDEDED] overflow-hidden min-h-[85svh]"
    >
      <div className="fade-bottom absolute inset-0 pointer-events-none">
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
        <h1
          className="rise font-sans font-bold leading-[0.85] tracking-tighter text-7xl md:text-9xl lg:text-[10rem]"
        >
          Ananya
          <br />
          <span className="font-serif italic font-normal text-[1.12em] text-[#FAFAFA] pr-4">Kannan.</span>
        </h1>

        <div
          className="rise [animation-delay:100ms] flex flex-col gap-10 max-w-2xl"
        >
          <p className="font-sans text-xl md:text-2xl leading-snug tracking-tight text-[#EDEDED]/80 text-pretty">
            Interned at HCLTech, building the RAG-based chatbot for a financial assistant with LangGraph. Presented a live stock anomaly detector at SVCE Research Day.
            Run the placement-prep operation for 900+ students.
          </p>

          <p className="flex items-center gap-3 text-sm md:text-base text-[#EDEDED]/70">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" aria-hidden="true" />
            Looking for software engineering and ML internships
          </p>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-sm md:text-base font-medium whitespace-nowrap">
            <a
              href="mailto:ananyakannan1502@gmail.com"
              className="group flex items-center gap-2 px-7 py-3.5 bg-[#FAFAFA] text-[#0A0A0A] rounded-full hover:bg-[#D4D4D4] active:scale-[0.97] transition-[background-color,transform] duration-150 ease-snap"
            >
              Get in touch
              <ArrowUpRight size={14} aria-hidden="true" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 ease-snap" />
            </a>
            <a href="#work" className="tap underline underline-offset-8 decoration-[#EDEDED]/40 hover:decoration-[var(--color-accent)] transition-colors duration-150 ease-snap">
              View work
            </a>
            <a href="/Ananya_Kannan_Resume.pdf" target="_blank" rel="noreferrer" className="tap underline underline-offset-8 decoration-[#EDEDED]/40 hover:decoration-[var(--color-accent)] transition-colors duration-150 ease-snap">
              Resume
            </a>
            <a href="https://linkedin.com/in/ananyakannan07" target="_blank" rel="noreferrer" className="tap underline underline-offset-8 decoration-[#EDEDED]/40 hover:decoration-[var(--color-accent)] transition-colors duration-150 ease-snap">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
