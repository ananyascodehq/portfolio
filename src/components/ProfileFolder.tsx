"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

// k: fan position from the centre; mx/my: 2-2-1 grid position on phones
const PLACES = [
  { k: -2, y: 36, r: -10, mx: -82, my: -354 },
  { k: -1, y: 9, r: -5, mx: 82, my: -354 },
  { k: 0, y: 0, r: 0, mx: -82, my: -177 },
  { k: 1, y: 9, r: 5, mx: 82, my: -177 },
  { k: 2, y: 36, r: 10, mx: 0, my: 0 },
];

export default function ProfileFolder({ repos }: { repos?: number }) {
  const [open, setOpen] = useState(false);
  const hovering = useRef(false);

  const cards = [
    {
      name: "Resume",
      note: "PDF, one page",
      href: "/Ananya_Kannan_Resume.pdf",
      tone: "bg-white text-[#0A0A0A]",
      art: <Image src="/resume-preview.webp" alt="" fill sizes="200px" className="object-cover object-top" />,
    },
    {
      name: "GitHub",
      note: "ananyascodehq",
      href: "https://github.com/ananyascodehq",
      tone: "bg-[#0A0A0A] text-[#FAFAFA]",
      art: (
        <span className="absolute inset-0 flex flex-col justify-center px-4 md:px-5">
          <span className="font-sans font-bold text-5xl md:text-8xl tracking-tighter leading-none">{repos ?? "{ }"}</span>
          <span className="font-sans text-sm md:text-base text-white/70 mt-1">{repos ? "public repos" : "all my code"}</span>
        </span>
      ),
    },
    {
      name: "LinkedIn",
      note: "ananyakannan07",
      href: "https://linkedin.com/in/ananyakannan07",
      tone: "bg-white text-[#0A0A0A]",
      art: <Image src="/ananya.webp" alt="" fill sizes="200px" className="object-cover object-[50%_35%] md:object-top" />,
    },
    {
      name: "FORESE",
      note: "Executive Director",
      href: "https://forese.co.in",
      tone: "bg-[#DEDEDB] text-[#0A0A0A]",
      art: (
        <span className="absolute inset-0 flex flex-col justify-center px-4 md:px-5">
          <span className="font-sans font-bold text-4xl md:text-6xl tracking-tighter leading-none">900+</span>
          <span className="font-sans text-xs md:text-base opacity-70 mt-1">students in mock placements</span>
        </span>
      ),
    },
    {
      name: "Email",
      note: "Write to me",
      href: "mailto:ananyakannan1502@gmail.com",
      tone: "bg-[#0A0A0A] text-[#FAFAFA]",
      art: (
        <span className="absolute inset-0 flex items-center px-4 md:px-5 font-serif italic text-4xl md:text-6xl leading-[0.9]">
          Say hello.
        </span>
      ),
    },
  ];

  return (
    <div
      data-open={open}
      className="group/folder relative mx-auto w-full max-w-5xl h-[755px] md:h-[545px]"
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = false;
        setOpen(false);
      }}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      {/* Folder back and tab */}
      <div aria-hidden="true" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[270px] md:w-[340px] h-[190px] md:h-[230px]">
        <div className="absolute -top-5 left-0 w-28 h-10 rounded-t-xl bg-[#0A0A0A]" />
        <div className="absolute inset-0 rounded-2xl rounded-tl-none bg-[#0A0A0A]" />
      </div>

      <button
        type="button"
        aria-expanded={open}
        aria-controls="profile-cards"
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          hovering.current = true;
          setOpen(true);
        }}
        // A mouse has already opened it by hovering, so its click must not close it again
        onClick={() => setOpen(hovering.current || !open)}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 w-[270px] md:w-[340px] h-[190px] md:h-[230px] [perspective:900px] rounded-2xl"
      >
        <span className="absolute inset-x-0 bottom-0 h-[84%] origin-bottom rounded-2xl bg-[#1F1F1F] text-[#FAFAFA] p-5 md:p-6 flex flex-col justify-between text-left transition-transform duration-300 ease-snap group-data-[open=true]/folder:[transform:rotateX(-28deg)]">
          <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
          <span>
            <span className="block font-serif italic text-3xl md:text-4xl leading-none">Ananya, on file</span>
            <span className="block font-sans text-sm text-white/70 mt-2">Resume, profiles, contact</span>
          </span>
        </span>
      </button>

      <ul id="profile-cards" inert={!open} className="group-data-[open=true]/folder:z-30 relative z-10 h-full pointer-events-none">
        {cards.map((card, i) => {
          const p = PLACES[i];
          return (
            <li
              key={card.name}
              className="folder-card hover:z-10 absolute left-1/2 bottom-6 w-[150px] h-[165px] md:w-[200px] md:h-[260px]"
              style={{ "--k": p.k, "--y": `${p.y}px`, "--r": `${p.r}deg`, "--mx": `${p.mx}px`, "--my": `${p.my}px`, "--i": i } as React.CSSProperties}
            >
              <a
                href={card.href}
                {...(card.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })}
                className={`group/card pointer-events-auto flex flex-col h-full rounded-xl overflow-hidden shadow-[0_12px_32px_rgba(10,10,10,0.18)] hover:-translate-y-2 active:scale-[0.98] transition-transform duration-200 ease-snap ${card.tone}`}
              >
                <span className="relative flex-1 overflow-hidden">{card.art}</span>
                <span className="flex items-end justify-between gap-2 p-3 md:p-4 border-t border-current/10">
                  <span className="min-w-0">
                    <span className="block font-sans font-bold text-base md:text-lg leading-tight">{card.name}</span>
                    <span className="block font-sans text-xs opacity-70 truncate">{card.note}</span>
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 mb-0.5 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 transition-transform duration-200 ease-snap" />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
