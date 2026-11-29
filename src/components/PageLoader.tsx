"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Show once per session, and never for reduced-motion users
    const seen = sessionStorage.getItem("loaded") === "1";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!seen && !reduced) sessionStorage.setItem("loaded", "1");
    const t = setTimeout(() => setLoading(false), seen || reduced ? 0 : 700);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0A0A0A] pointer-events-none select-none"
        >
          {/* Name reveal */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col items-center gap-3"
          >
            <span className="font-sans font-bold text-[#EDEDED] text-4xl md:text-5xl tracking-tighter leading-none">
              Ananya{" "}
              <span className="font-serif italic font-normal text-[#EDEDED]/60">
                Kannan.
              </span>
            </span>

            {/* Animated loading bar */}
            <div className="w-48 h-[1px] bg-white/10 overflow-hidden mt-4">
              <motion.div
                className="h-full bg-[var(--color-accent)]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.55, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
