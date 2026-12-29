"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const Lanyard = dynamic(() => import("./reactbits/Lanyard"), { ssr: false });

const QUERY = "(min-width: 1200px)";
const subscribe = (onChange: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

// Mounted only on wide screens, so phones never download three.js
export default function HeroBadge() {
  const wide = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
  if (!wide) return null;

  return (
    <div aria-hidden="true" className="absolute inset-0 z-10">
      <Lanyard
        frontImage="/badge-front.webp"
        backImage="/badge-back.webp"
        cardColor="#FFFFFF"
        strapColor="#1C1C1C"
        metal="graphite"
        finish="matte"
        size={0.52}
        anchor="right"
      />
    </div>
  );
}
